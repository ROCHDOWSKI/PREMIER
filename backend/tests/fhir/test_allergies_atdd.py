import pytest
from django.urls import reverse
from rest_framework.test import APIClient
from rest_framework import status
from apps.fhir.models import FhirPatient, FhirAllergyIntolerance
from apps.audit.models import AuditLog

@pytest.fixture
def api_client():
    return APIClient()

@pytest.fixture
def patient():
    return FhirPatient.objects.create(data={
        "resourceType": "Patient",
        "name": [{"family": "Test", "given": ["Allergy"]}]
    })

@pytest.mark.django_db
class TestAllergyIntoleranceATDD:
    
    def test_ac1_list_allergies_by_patient(self, api_client, patient):
        """
        AC1: Given un patient, When je consulte son dossier, Then je vois ses allergies.
        """
        allergy_data = {
            "resourceType": "AllergyIntolerance",
            "clinicalStatus": {"coding": [{"code": "active"}]},
            "criticality": "high",
            "code": {"text": "Penicillin"},
            "patient": {"reference": f"Patient/{patient.id}"}
        }
        FhirAllergyIntolerance.objects.create(patient=patient, data=allergy_data)
        
        url = reverse('fhirallergyintolerance-list') + f'?patient={patient.id}'
        response = api_client.get(url)
        
        assert response.status_code == status.HTTP_200_OK
        assert len(response.data) == 1
        assert response.data[0]['data']['code']['text'] == "Penicillin"
        assert response.data[0]['data']['criticality'] == "high"

    def test_ac2_create_allergy(self, api_client, patient):
        """
        AC2: Given le panel ouvert, When je saisis une substance, Then elle est créée. (Payload encapsulé)
        """
        url = reverse('fhirallergyintolerance-list')
        payload = {
            "resourceType": "AllergyIntolerance",
            "clinicalStatus": {"coding": [{"code": "active"}]},
            "criticality": "low",
            "code": {"text": "Aspirin"},
            "patient": {"reference": f"Patient/{patient.id}"}
        }
        
        response = api_client.post(url, {"data": payload}, format='json')
        
        assert response.status_code == status.HTTP_201_CREATED
        assert FhirAllergyIntolerance.objects.count() == 1
        allergy = FhirAllergyIntolerance.objects.first()
        assert allergy.data['code']['text'] == "Aspirin"
        assert allergy.patient == patient

    def test_ac3_update_allergy_status(self, api_client, patient):
        """
        AC3: Given une allergie, When je la marque "résolue", Then le clinicalStatus est PATCHé.
        """
        allergy = FhirAllergyIntolerance.objects.create(patient=patient, data={
            "resourceType": "AllergyIntolerance",
            "clinicalStatus": {"coding": [{"code": "active"}]},
            "code": {"text": "Peanuts"}
        })
        
        url = reverse('fhirallergyintolerance-detail', args=[allergy.id])
        update_payload = {
            "clinicalStatus": {"coding": [{"code": "resolved"}]}
        }
        
        response = api_client.patch(url, {"data": update_payload}, format='json')
        
        assert response.status_code == status.HTTP_200_OK
        allergy.refresh_from_db()
        assert allergy.data['clinicalStatus']['coding'][0]['code'] == "resolved"
        # Ensure resourceType is preserved
        assert allergy.data['resourceType'] == "AllergyIntolerance"
        assert allergy.data['code']['text'] == "Peanuts"

    def test_ac4_audit_log_creation(self, api_client, patient):
        """
        AC4: Given création d'une allergie, Then une entrée AuditLog est créée avec metadata.
        """
        AuditLog.objects.all().delete()
        
        url = reverse('fhirallergyintolerance-list')
        payload = {
            "resourceType": "AllergyIntolerance",
            "clinicalStatus": {"coding": [{"code": "active"}]},
            "criticality": "high",
            "code": {"text": "Dust"},
            "patient": {"reference": f"Patient/{patient.id}"}
        }
        api_client.post(url, {"data": payload}, format='json')
        
        assert AuditLog.objects.count() == 1
        log = AuditLog.objects.first()
        assert log.resource_type == "FhirAllergyIntolerance"
        assert log.action_type == "create"
        # metadata should exactly equal the payload dictionary provided
        assert log.metadata['code']['text'] == "Dust"
        assert log.metadata['criticality'] == "high"

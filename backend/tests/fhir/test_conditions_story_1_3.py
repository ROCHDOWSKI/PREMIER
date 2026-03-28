import pytest
from django.urls import reverse
from rest_framework import status
from apps.fhir.models import FhirPatient, FhirCondition
from apps.audit.models import AuditLog

@pytest.mark.django_db
class TestConditionAPI:
    """
    Tests de l'API FHIR Condition (Story 1.3).
    Couverture : P0 (CRUD, Filtrage), P1 (Scrutin Patient), P2 (Relations)
    """

    def test_post_condition_with_auto_patient_linking(self, api_client, patient):
        """[P1] EXT-01: Extraction auto du patient depuis subject.reference"""
        url = reverse('fhircondition-list')
        payload = {
            "resourceType": "Condition",
            "clinicalStatus": {
                "coding": [{"code": "active", "display": "Active"}]
            },
            "code": {
                "text": "Diabète Type 2"
            },
            "subject": {
                "reference": f"Patient/{patient.id}"
            }
        }
        
        # Test de l'extraction automatisée dans le sérialiseur
        response = api_client.post(url, {"data": payload}, format='json')
        assert response.status_code == status.HTTP_201_CREATED
        
        condition = FhirCondition.objects.get(id=response.data['id'])
        assert condition.patient == patient
        assert condition.data['code']['text'] == "Diabète Type 2"

    def test_audit_log_creation_on_save(self, api_client, patient):
        """[P0] AC4: Vérification de la traçabilité ATNA"""
        url = reverse('fhircondition-list')
        payload = {
            "resourceType": "Condition",
            "subject": {"reference": f"Patient/{patient.id}"},
            "code": {"text": "Hypertension"}
        }
        
        api_client.post(url, {"data": payload}, format='json')
        
        # Vérification du log d'audit via signal
        audit = AuditLog.objects.filter(resource_type='FhirCondition', action_type='create').first()
        assert audit is not None
        assert audit.metadata['code']['text'] == "Hypertension"

    def test_condition_list_filtering(self, api_client, patient):
        """[P0] AC1: Filtrage par paramètre ?patient={uuid}"""
        # Créer une condition pour ce patient
        FhirCondition.objects.create(patient=patient, data={"resourceType": "Condition", "code": {"text": "C1"}})
        # Créer une condition pour un autre patient
        other_patient = FhirPatient.objects.create(data={"name": [{"family": "Other"}]})
        FhirCondition.objects.create(patient=other_patient, data={"resourceType": "Condition", "code": {"text": "C2"}})
        
        url = reverse('fhircondition-list')
        response = api_client.get(f"{url}?patient={patient.id}")
        
        assert response.status_code == status.HTTP_200_OK
        assert len(response.data) == 1
        assert response.data[0]['data']['code']['text'] == "C1"

    def test_invalid_resource_type_rejection(self, api_client, patient):
        """[P1] NEG-01: Rejet d'une ressource Patient envoyée sur l'endpoint Condition"""
        url = reverse('fhircondition-list')
        payload = {
            "resourceType": "Patient", # Erreur intentionnelle
            "name": [{"family": "Ghost"}]
        }
        
        response = api_client.post(url, {"data": payload}, format='json')
        assert response.status_code == status.HTTP_400_BAD_REQUEST
        assert "Invalid resourceType" in str(response.data)

    def test_patch_resolved_status(self, api_client, patient):
        """[P1] AC3: Mise à jour vers statut 'resolved'"""
        condition = FhirCondition.objects.create(patient=patient, data={
            "resourceType": "Condition",
            "clinicalStatus": {"coding": [{"code": "active"}]},
            "code": {"text": "Grippe"}
        })
        
        url = reverse('fhircondition-detail', args=[condition.id])
        update_payload = {
            "clinicalStatus": {"coding": [{"code": "resolved", "display": "Resolved"}]}
        }
        
        response = api_client.patch(url, {"data": update_payload}, format='json')
        assert response.status_code == status.HTTP_200_OK
        
        condition.refresh_from_db()
        assert condition.data['clinicalStatus']['coding'][0]['code'] == 'resolved'

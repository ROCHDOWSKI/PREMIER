import pytest
from django.urls import reverse
from rest_framework import status
from apps.fhir.models import FhirPatient, FhirCondition
from apps.audit.models import AuditLog
import uuid

@pytest.mark.django_db
class TestFhirConditionAPI:
    """
    ATDD API Tests for Story 1.3 (Antécédents Médicaux) - RED PHASE
    These tests are expected to fail or are intentionally skipped until implementation.
    """

    @pytest.fixture
    def patient(self):
        return FhirPatient.objects.create(data={
            "resourceType": "Patient",
            "name": [{"family": "Jean", "given": ["DUPONT"]}]
        })

    def test_get_conditions_filtered_by_patient(self, api_client, patient):
        """[P0] TC-1.3-01: Récupération des antécédents filtrés par patient"""
        FhirCondition.objects.create(patient=patient, data={"resourceType": "Condition", "code": {"text": "Hypertension"}})
        
        url = reverse('fhircondition-list')
        response = api_client.get(f"{url}?patient={patient.id}")
        
        assert response.status_code == status.HTTP_200_OK
        # Expected behavior: list only conditions for this patient
        assert len(response.data) == 1

    def test_create_condition_with_fhir_payload(self, api_client, patient):
        """[P0] TC-1.3-03: Création d'un antécédent avec validation JSON FHIR"""
        url = reverse('fhircondition-list')
        payload = {
            "resourceType": "Condition",
            "clinicalStatus": {
                "coding": [{
                    "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                    "code": "active"
                }]
            },
            "code": {
                "text": "Diabète de type 2"
            },
            "subject": {
                "reference": f"Patient/{patient.id}"
            }
        }
        
        response = api_client.post(url, {"data": payload}, format='json')
        
        assert response.status_code == status.HTTP_201_CREATED
        assert FhirCondition.objects.filter(patient=patient).count() == 1
        
        # TC-1.3-06: Verify AuditLog
        assert AuditLog.objects.filter(resource_type='FhirCondition', action_type='create').exists()

    def test_update_condition_status(self, api_client, patient):
        """[P1] TC-1.3-05: Mise à jour du statut clinique (Active -> Resolved)"""
        condition = FhirCondition.objects.create(patient=patient, data={
            "resourceType": "Condition", 
            "clinicalStatus": {"coding": [{"code": "active"}]}
        })
        
        url = reverse('fhircondition-detail', args=[condition.id])
        update_payload = {
            "clinicalStatus": {"coding": [{"code": "resolved"}]},
            "abatementDateTime": "2026-03-17T07:00:00Z"
        }
        
        response = api_client.patch(url, {"data": update_payload}, format='json')
        
        assert response.status_code == status.HTTP_200_OK
        condition.refresh_from_db()
        assert condition.data['clinicalStatus']['coding'][0]['code'] == 'resolved'
        assert 'abatementDateTime' in condition.data

    def test_create_condition_invalid_type(self, api_client, patient):
        """[P2] TC-1.3-07: Rejet d'une ressource avec resourceType erroné"""
        url = reverse('fhircondition-list')
        payload = {
            "resourceType": "WrongType",
            "subject": {"reference": f"Patient/{patient.id}"}
        }
        response = api_client.post(url, payload, format='json')
        assert response.status_code == status.HTTP_400_BAD_REQUEST

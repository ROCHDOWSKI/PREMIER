import pytest
from django.urls import reverse
from rest_framework import status
from apps.fhir.models import FhirPatient
from apps.audit.models import AuditLog

@pytest.mark.django_db
class TestPatientAPI:
    def test_create_patient_p0(self, api_client):
        """
        [P0] Test successful patient creation with valid FHIR R4 payload.
        Verified: JSONB storage and resource identification.
        """
        url = reverse('fhirpatient-list')
        payload = {
            "resourceType": "Patient",
            "active": True,
            "name": [{
                "family": "DUPONT",
                "given": ["Jean"]
            }],
            "gender": "male",
            "birthDate": "1980-01-01"
        }
        
        response = api_client.post(url, {"data": payload}, format='json')
        
        assert response.status_code == status.HTTP_201_CREATED
        data = response.json()
        assert data['resourceType'] == 'Patient'
        assert data['name'][0]['family'] == 'DUPONT'
        
        # Verify DB storage
        patient = FhirPatient.objects.get(id=data['id'])
        assert patient.data['gender'] == 'male'

    def test_audit_log_on_creation_p0(self, api_client):
        """
        [P0] Verify AuditLog entry is created on patient creation (Compliance NFR10).
        """
        url = reverse('fhirpatient-list')
        payload = {
            "resourceType": "Patient",
            "name": [{"family": "LOG", "given": ["Test"]}]
        }
        
        api_client.post(url, {"data": payload}, format='json')
        
        # Check for AuditLog
        assert AuditLog.objects.filter(action_type='CREATE').exists()

    def test_reject_invalid_payload_p1(self, api_client):
        """
        [P1] Reject invalid FHIR payload (missing resourceType).
        """
        url = reverse('fhirpatient-list')
        payload = {
            "active": True,
            "name": [{"family": "INVALID"}]
        }
        
        response = api_client.post(url, {"data": payload}, format='json')
        assert response.status_code == status.HTTP_400_BAD_REQUEST

    def test_search_patient_by_name_p1(self, api_client):
        """
        [P1] Search patient by family name (FR1).
        """
        FhirPatient.objects.create(data={"resourceType": "Patient", "name": [{"family": "MARTIN"}]})
        FhirPatient.objects.create(data={"resourceType": "Patient", "name": [{"family": "DURAND"}]})
        
        url = reverse('fhirpatient-list')
        # DRF SearchFilter typically uses ?search=
        response = api_client.get(url, {'search': 'MARTIN'})
        
        assert response.status_code == status.HTTP_200_OK
        data = response.json()
        # Verify at least one result contains MARTIN
        assert any("MARTIN" in str(p['name']) for p in data)

import pytest
from rest_framework.test import APIClient
from apps.fhir.models import FhirEncounter

@pytest.mark.django_db
class TestFhirEncounterAPIExtended:
    """[P1] Extended API tests for FHIR Encounter"""
    
    @pytest.fixture(autouse=True)
    def setup(self, patient):
        self.client = APIClient()
        self.patient = patient
        self.list_url = '/api/fhir/Encounter/'
        
    def test_post_invalid_status(self):
        """[P1] Should return 400 for invalid status"""
        payload = {
            "data": {
                "resourceType": "Encounter",
                "status": "invalid-status",
                "subject": {"reference": f"Patient/{self.patient.id}"}
            }
        }
        res = self.client.post(self.list_url, payload, format='json')
        assert res.status_code == 400
        assert "Invalid status" in str(res.data)

    def test_patch_invalid_status(self):
        """[P1] Should return 400 when patching to invalid status"""
        encounter = FhirEncounter.objects.create(
            patient=self.patient,
            resource_type='Encounter',
            data={'resourceType': 'Encounter', 'status': 'planned', 'subject': {'reference': f'Patient/{self.patient.id}'}}
        )
        url = f"{self.list_url}{encounter.id}/"
        res = self.client.patch(url, {"data": {"status": "unknown"}}, format='json')
        assert res.status_code == 400
        assert "Invalid status" in str(res.data)

    def test_get_filter_status(self):
        """[P1] Should filter encounters by status"""
        FhirEncounter.objects.create(patient=self.patient, resource_type='Encounter', data={'status': 'planned'})
        FhirEncounter.objects.create(patient=self.patient, resource_type='Encounter', data={'status': 'arrived'})
        
        res = self.client.get(f"{self.list_url}?status=planned")
        assert res.status_code == 200
        assert len(res.data) == 1
        assert res.data[0]['data']['status'] == 'planned'

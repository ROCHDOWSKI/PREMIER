import pytest
from django.urls import reverse
from rest_framework.test import APIClient
from apps.fhir.models import FhirPatient, FhirEncounter

@pytest.mark.django_db
class TestFhirEncounterATDD:
    def setup_method(self):
        self.client = APIClient()
        self.patient = FhirPatient.objects.create(
            data={
                "resourceType": "Patient",
                "name": [{"family": "Test", "given": ["Encounter"]}]
            }
        )
        self.list_url = reverse('fhirencounter-list')

    def test_ac3_create_encounter_fhir(self):
        """
        AC3: Modélisation FHIR (Encounter) - Creation and Listing
        """
        payload = {
            "resourceType": "Encounter",
            "status": "planned",
            "subject": {
                "reference": f"Patient/{self.patient.id}"
            }
        }
        
        # Test Create
        response = self.client.post(self.list_url, {"data": payload}, format='json')
        assert response.status_code == 201
        
        data = response.json()
        encounter_id = data['id']
        assert data['data']['status'] == 'planned'
        assert str(data['patient']) == str(self.patient.id)
        
        # Test List & Filter
        get_response = self.client.get(f"{self.list_url}?patient={self.patient.id}&status=planned")
        assert get_response.status_code == 200
        results = get_response.json()
        assert len(results) == 1
        assert results[0]['id'] == encounter_id

    def test_ac2_change_encounter_status(self):
        """
        AC2: Changement de Statut (planned -> in-progress -> finished)
        """
        encounter = FhirEncounter.objects.create(
            patient=self.patient,
            data={"resourceType": "Encounter", "status": "planned"}
        )
        
        detail_url = reverse('fhirencounter-detail', kwargs={'pk': encounter.id})
        
        # Update to in-progress
        response = self.client.patch(detail_url, {"data": {"status": "in-progress"}}, format='json')
        assert response.status_code == 200
        assert response.json()['data']['status'] == 'in-progress'
        
        # Update to finished
        response2 = self.client.patch(detail_url, {"data": {"status": "finished"}}, format='json')
        assert response2.status_code == 200
        assert response2.json()['data']['status'] == 'finished'

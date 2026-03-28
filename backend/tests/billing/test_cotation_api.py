import pytest
from rest_framework.test import APIClient
from rest_framework import status

@pytest.fixture
def api_client():
    return APIClient()

class TestBillingCotationAPI:
    def test_suggest_cotation_from_soap(self, api_client):
        """
        ATDD Test: Verify that posting a SOAP note returns a suggested cotation code.
        Currently fails because the endpoint does not exist yet.
        """
        payload = {
            "encounter_id": "test-encounter-uuid",
            "soap_note": {
                "subjective": "Patient presents with light fever.",
                "objective": "Temp 38.0. Normal breathing.",
                "assessment": "Mild viral infection.",
                "plan": "Rest and hydration."
            }
        }
        
        url = "/api/billing/suggest-cotation/"
        response = api_client.post(url, payload, format="json")
        
        assert response.status_code == status.HTTP_200_OK
        data = response.json()
        assert "suggestions" in data
        assert len(data["suggestions"]) > 0
        assert data["suggestions"][0]["code"] in ["C_GEN", "C_SPE", "C_PSY", "C_DEN", "C_DEN_SPE"]
        assert "justification" in data["suggestions"][0]

import pytest
from rest_framework.test import APIClient

@pytest.mark.django_db
def test_suggest_cotation_missing_fields():
    client = APIClient()
    response = client.post('/api/billing/suggest-cotation/', {})
    assert response.status_code == 400
    assert "error" in response.data

@pytest.mark.django_db
def test_suggest_cotation_empty_soap():
    client = APIClient()
    response = client.post('/api/billing/suggest-cotation/', {
        "encounter_id": "123",
        "soap_note": {}
    }, format='json')
    # Empty soap_note is treated as falsy → returns 400
    assert response.status_code == 400

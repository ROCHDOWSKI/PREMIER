import pytest


pytestmark = pytest.mark.django_db


def test_healthcheck_returns_200(api_client):
    """AC1/AC5: L'endpoint de healthcheck retourne HTTP 200 avec {"status": "ok"}."""
    response = api_client.get('/api/health/')
    assert response.status_code == 200
    data = response.json()
    assert data['status'] == 'ok'
    assert data['database'] == 'ok'


def test_healthcheck_returns_json_content_type(api_client):
    """AC1: La réponse du healthcheck est de type application/json."""
    response = api_client.get('/api/health/')
    assert 'application/json' in response['Content-Type']

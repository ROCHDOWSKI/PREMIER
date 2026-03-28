import pytest


@pytest.fixture
def fhir_patient_payload():
    """Payload FHIR R4 Patient minimaliste valide."""
    return {
        "resourceType": "Patient",
        "name": [{"family": "Dupont", "given": ["Jean"]}],
        "birthDate": "1985-04-12",
        "gender": "male",
        "active": True,
    }


@pytest.fixture
def api_client():
    """DRF APIClient pour les tests des endpoints REST."""
    from rest_framework.test import APIClient
    return APIClient()

@pytest.fixture
def patient(db, fhir_patient_payload):
    """Crée et retourne un patient réel en base de données."""
    from apps.fhir.models import FhirPatient
    return FhirPatient.objects.create(data=fhir_patient_payload)

import pytest
from rest_framework.test import APIClient
from apps.fhir.models import FhirPatient, FhirEncounter

@pytest.mark.django_db
def test_reproduce_400():
    client = APIClient()
    patient = FhirPatient.objects.create(data={"resourceType": "Patient"})
    encounter = FhirEncounter.objects.create(patient=patient, data={"resourceType": "Encounter", "status": "planned"})

    payload = {
        'patient': str(patient.id), 
        'encounter': str(encounter.id), 
        'data': {
            'resourceType': 'ChargeItem', 
            'status': 'billable', 
            'factorOverride': 45.0,
            'subject': {'reference': f'Patient/{patient.id}'}, 
            'context': {'reference': f'Encounter/{encounter.id}'}
        }
    }
    
    r = client.post('/api/fhir/ChargeItem/', payload, format='json')
    print("STATUS:", r.status_code)
    try:
        print("JSON RESPONSE:", r.json())
    except:
        pass
    assert r.status_code == 201, f"Failed with status {r.status_code}"

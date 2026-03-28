import os
import django
import sys

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings.development')
django.setup()

from django.test import Client

c = Client()
# We will create a fresh valid patient and encounter so it doesn't fail on "does not exist"
from apps.fhir.models import FhirPatient, FhirEncounter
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
r = c.post('/api/fhir/ChargeItem/', payload, content_type='application/json')
print("Status code:", r.status_code)
print("Response data:", r.content.decode())

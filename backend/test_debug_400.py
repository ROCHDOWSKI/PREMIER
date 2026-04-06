import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings.development')
django.setup()

from django.test import Client
from apps.fhir.models import FhirPatient, FhirEncounter

try:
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
    
    c = Client()
    r = c.post('/api/fhir/ChargeItem/', payload, content_type='application/json')
    
    if r.status_code == 500:
        import re
        content = r.content.decode('utf-8', errors='replace')
        m = re.search(r'<div class="exception_value">(.*?)</div>', content, re.DOTALL | re.IGNORECASE)
        print("STATUS 500. Exception Value extracted from HTML:")
        print(m.group(1).strip() if m else "Could not extract exception value.")
        m2 = re.search(r'<div class="exception_type">(.*?)</div>', content, re.DOTALL | re.IGNORECASE)
        print("Exception Type: " + (m2.group(1).strip() if m2 else "unknown"))
    else:
        print("Status code:", r.status_code)
        try:
            print("Response data:", r.json())
        except Exception:
            print("Response data:", r.content.decode()[:500])
            
except Exception as e:
    import traceback
    traceback.print_exc()

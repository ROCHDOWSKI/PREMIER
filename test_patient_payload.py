import os
import django
import sys

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
sys.path.append(os.path.join(os.path.dirname(__file__), 'backend'))
django.setup()

from apps.fhir.serializers import FhirPatientSerializer

# Flat payload
flat_payload = {
    "resourceType": "Patient",
    "name": [{"family": "DUPONT"}]
}
flat_serializer = FhirPatientSerializer(data=flat_payload)
print("Flat Payload is_valid:", flat_serializer.is_valid())
if not flat_serializer.is_valid():
    print("Flat Payload errors:", flat_serializer.errors)

# Nested payload
nested_payload = {
    "data": {
        "resourceType": "Patient",
        "name": [{"family": "DUPONT"}]
    }
}
nested_serializer = FhirPatientSerializer(data=nested_payload)
print("Nested Payload is_valid:", nested_serializer.is_valid())
if not nested_serializer.is_valid():
    print("Nested Payload errors:", nested_serializer.errors)

import pytest
from apps.fhir.serializers import FhirEncounterSerializer

@pytest.mark.django_db
class TestFhirEncounterSerializer:
    """[P1] Unit tests for FhirEncounterSerializer"""
    
    def test_serializer_validates_status(self, patient):
        """[P1] Serializer should raise validation error for bad status"""
        data = {
            "resourceType": "Encounter",
            "status": "wrong",
            "subject": {"reference": f"Patient/{patient.id}"}
        }
        serializer = FhirEncounterSerializer(data={'data': data})
        assert not serializer.is_valid()
        assert 'data' in serializer.errors
        
    def test_serializer_auto_links_patient(self, patient):
        """[P1] Serializer should correctly map subject reference to patient foreign key"""
        data = {
            "resourceType": "Encounter",
            "status": "planned",
            "subject": {"reference": f"Patient/{patient.id}"}
        }
        serializer = FhirEncounterSerializer(data={'data': data})
        assert serializer.is_valid(), serializer.errors
        instance = serializer.save()
        assert instance.patient.id == patient.id

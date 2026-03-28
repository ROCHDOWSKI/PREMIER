import pytest
from unittest.mock import MagicMock, patch
from apps.fhir.serializers import FhirConditionSerializer
from apps.fhir.models import FhirCondition, FhirPatient
from apps.audit.models import AuditLog

@pytest.mark.django_db
class TestConditionLogic:
    """
    [P0] Tests unitaires et d'intégration pour la logique métier des Conditions.
    """

    def test_serializer_validation_rejects_wrong_resourcetype(self):
        """[P1] Le sérialiseur doit rejeter un resourceType incorrect."""
        data = {
            "resourceType": "Observation", # Wrong type
            "code": {"text": "Test"}
        }
        serializer = FhirConditionSerializer(data={"data": data})
        assert not serializer.is_valid()
        assert "resourceType" in str(serializer.errors)

    def test_serializer_auto_links_patient_from_reference(self, patient):
        """[P0] Extraction automatique du patient_id depuis subject.reference."""
        data = {
            "resourceType": "Condition",
            "subject": {"reference": f"Patient/{patient.id}"},
            "code": {"text": "Diabète"}
        }
        serializer = FhirConditionSerializer(data={"data": data})
        assert serializer.is_valid(), serializer.errors
        condition = serializer.save()
        assert condition.patient == patient

    @patch('apps.fhir.signals._create_audit_log')
    def test_signal_triggers_audit_log_on_condition_save(self, mock_audit_log, patient):
        """[P0] Le signal post_save doit être déclenché lors de la création d'une condition."""
        FhirCondition.objects.create(
            patient=patient,
            data={"resourceType": "Condition", "code": {"text": "Test Signal"}}
        )
        assert mock_audit_log.called
        # Check first argument is the instance
        args, _ = mock_audit_log.call_args
        assert isinstance(args[0], FhirCondition)
        assert args[1] == 'create'

    def test_audit_log_snapshot_integrity(self, patient):
        """[P0] L'audit log doit contenir le snapshot exact des données FHIR."""
        condition_data = {"resourceType": "Condition", "code": {"text": "Snapshot Test"}}
        FhirCondition.objects.create(patient=patient, data=condition_data)
        
        log = AuditLog.objects.filter(resource_type='FhirCondition').latest('timestamp')
        assert log.metadata == condition_data

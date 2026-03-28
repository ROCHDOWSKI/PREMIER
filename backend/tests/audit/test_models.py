import pytest
from apps.audit.models import AuditLog


pytestmark = pytest.mark.django_db


def test_audit_log_append_only_save(fhir_patient_payload):
    """AC3: Un AuditLog existant ne peut pas être modifié (PermissionError)."""
    from apps.fhir.models import FhirPatient
    FhirPatient.objects.create(data=fhir_patient_payload)
    log = AuditLog.objects.latest('timestamp')
    with pytest.raises(PermissionError, match="append-only"):
        log.action_type = 'delete'
        log.save()


def test_audit_log_append_only_delete(fhir_patient_payload):
    """AC3: Un AuditLog existant ne peut pas être supprimé (PermissionError)."""
    from apps.fhir.models import FhirPatient
    FhirPatient.objects.create(data=fhir_patient_payload)
    log = AuditLog.objects.latest('timestamp')
    with pytest.raises(PermissionError, match="append-only"):
        log.delete()


def test_audit_log_has_required_fields(fhir_patient_payload):
    """AC3: Chaque AuditLog contient actor_id, action_type, resource_type, resource_id, timestamp."""
    from apps.fhir.models import FhirPatient
    patient = FhirPatient.objects.create(data=fhir_patient_payload)
    log = AuditLog.objects.latest('timestamp')
    assert log.action_type == 'create'
    assert log.resource_type == 'FhirPatient'
    assert log.resource_id == patient.id
    assert log.timestamp is not None

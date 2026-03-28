import pytest
from apps.fhir.models import FhirPatient
from apps.audit.models import AuditLog


@pytest.mark.django_db
def test_fhir_patient_model_creates_with_uuid(fhir_patient_payload):
    """TC1-11 / AC2: Le modèle FhirPatient crée une instance avec UUID (pas int)."""
    patient = FhirPatient.objects.create(data=fhir_patient_payload)
    assert patient.id is not None
    assert isinstance(str(patient.id), str)
    assert len(str(patient.id)) == 36  # UUID format: xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
    assert patient.resource_type == 'Patient'
    assert patient.data['resourceType'] == 'Patient'


@pytest.mark.django_db
def test_audit_log_created_on_patient_insert(fhir_patient_payload):
    """TC1-12 / AC3: Tout INSERT FHIR déclenche un AuditLog (NFR10 — IHE ATNA)."""
    initial_count = AuditLog.objects.count()
    patient = FhirPatient.objects.create(data=fhir_patient_payload)
    assert AuditLog.objects.count() == initial_count + 1
    log = AuditLog.objects.latest('timestamp')
    assert log.action_type == 'create'
    assert log.resource_type == 'FhirPatient'
    assert log.resource_id == patient.id


@pytest.mark.django_db
def test_audit_log_is_append_only(fhir_patient_payload):
    """AC3: L'AuditLog ne peut pas être modifié (append-only)."""
    FhirPatient.objects.create(data=fhir_patient_payload)
    log = AuditLog.objects.latest('timestamp')
    with pytest.raises(PermissionError):
        log.action_type = 'delete'
        log.save()


@pytest.mark.django_db
def test_audit_log_cannot_be_deleted(fhir_patient_payload):
    """AC3: L'AuditLog ne peut pas être supprimé (append-only)."""
    FhirPatient.objects.create(data=fhir_patient_payload)
    log = AuditLog.objects.latest('timestamp')
    with pytest.raises(PermissionError):
        log.delete()

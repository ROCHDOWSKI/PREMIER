import pytest
from apps.fhir.models import FhirPatient
from apps.audit.models import AuditLog


pytestmark = pytest.mark.django_db


def test_audit_log_created_on_patient_insert(fhir_patient_payload):
    """AC3: Tout INSERT FHIR déclenche un AuditLog via Django Signals."""
    initial_count = AuditLog.objects.count()
    patient = FhirPatient.objects.create(data=fhir_patient_payload)
    assert AuditLog.objects.count() == initial_count + 1
    log = AuditLog.objects.latest('timestamp')
    assert log.action_type == 'create'
    assert log.resource_type == 'FhirPatient'
    assert log.resource_id == patient.id


def test_audit_log_created_on_patient_update(fhir_patient_payload):
    """AC3: Un UPDATE FHIR déclenche un AuditLog avec action_type='update'."""
    patient = FhirPatient.objects.create(data=fhir_patient_payload)
    initial_count = AuditLog.objects.count()

    # Trigger an update
    patient.data['active'] = False
    patient.save()

    assert AuditLog.objects.count() == initial_count + 1
    log = AuditLog.objects.latest('timestamp')
    assert log.action_type == 'update'
    assert log.resource_type == 'FhirPatient'

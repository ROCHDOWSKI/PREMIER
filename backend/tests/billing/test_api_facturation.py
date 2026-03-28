import pytest
from rest_framework.test import APIClient
from apps.audit.models import AuditLog

@pytest.mark.django_db
def test_create_charge_item():
    from apps.fhir.models import FhirPatient, FhirEncounter
    client = APIClient()
    
    patient = FhirPatient.objects.create(data={"resourceType": "Patient"})
    encounter = FhirEncounter.objects.create(patient=patient, data={"resourceType": "Encounter", "status": "in-progress"})
    
    patient_id = str(patient.id)
    encounter_id = str(encounter.id)
    
    # P0: POST /api/fhir/ChargeItem/ successfully creates a resource
    payload = {
        "data": {
            "resourceType": "ChargeItem",
            "status": "billable",
            "code": {"coding": [{"code": "CS", "display": "Consultation Standard"}]},
            "subject": {"reference": f"Patient/{patient_id}"},
            "context": {"reference": f"Encounter/{encounter_id}"}
        }
    }
    response = client.post('/api/fhir/ChargeItem/', payload, format='json')
    assert response.status_code == 201
    assert response.data.get('data', {}).get('resourceType') == 'ChargeItem'

@pytest.mark.django_db
def test_charge_item_triggers_audit():
    client = APIClient()
    # P1: Validating ChargeItem creation triggers ATNA Audit log
    payload = {
        "data": {
            "resourceType": "ChargeItem",
            "status": "billable",
            "code": {"coding": [{"code": "APC"}]}
        }
    }
    response = client.post('/api/fhir/ChargeItem/', payload, format='json')
    assert response.status_code == 201
    
    # Verify audit log
    assert AuditLog.objects.filter(action_type="create", resource_type="FhirChargeItem").exists()

@pytest.mark.django_db
def test_charge_item_pdf_view_requires_auth():
    from apps.fhir.models import FhirChargeItem
    client = APIClient()
    charge_item = FhirChargeItem.objects.create(data={"resourceType": "ChargeItem", "status": "billable"})
    
    response = client.get(f'/api/billing/charge-item/{charge_item.id}/pdf/')
    assert response.status_code == 403

@pytest.mark.django_db
def test_charge_item_pdf_view_generates_pdf():
    from apps.fhir.models import FhirChargeItem
    from django.contrib.auth.models import User
    
    user = User.objects.create_user(username="drtest")
    client = APIClient()
    client.force_authenticate(user=user)
    
    charge_item = FhirChargeItem.objects.create(data={
        "resourceType": "ChargeItem", 
        "status": "billable",
        "factorOverride": 45.0,
        "code": {"coding": [{"code": "C_SPE", "display": "Consultation", "system": "CNAM-TN"}]}
    })
    
    # Verify the PDF endpoint returns success and correct content type
    response = client.get(f'/api/billing/charge-item/{charge_item.id}/pdf/')
    assert response.status_code == 200
    assert response['Content-Type'] == 'application/pdf'
    
    # Check that content is actually populated (PDF magic number)
    content = b"".join(response.streaming_content) if response.streaming else response.content
    assert content.startswith(b'%PDF-')
    
    # Check ATNA audit was triggered for READ
    log_exists = AuditLog.objects.filter(
        action_type="READ", 
        resource_id=str(charge_item.id)
    ).exists()
    assert log_exists

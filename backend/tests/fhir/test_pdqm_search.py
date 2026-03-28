import pytest
from django.urls import reverse
from rest_framework.test import APIClient

@pytest.mark.django_db
class TestPDQmSearchATDD:
    def setup_method(self):
        self.client = APIClient()

    def test_ac1_ac3_pdq_search_returns_bundle(self):
        """
        AC1 & AC3: Le système interroge le backend et retourne les résultats
        au format FHIR Bundle.
        """
        url = reverse('fhirpatient-pdqm-search') 
        response = self.client.get(url, {'name': 'Jean'})
        
        assert response.status_code == 200
        data = response.json()
        assert data.get('resourceType') == 'Bundle'
        assert data.get('type') == 'searchset'
        
        # We expect some mock results
        assert 'entry' in data
        assert len(data['entry']) > 0
        
        first_entry = data['entry'][0]
        assert first_entry['resource']['resourceType'] == 'Patient'
        
    def test_ac4_pdq_search_creates_audit_log(self):
        """
        AC4: Une recherche PDQ génère une entrée automatique dans fhir_audit_logs.
        """
        from apps.audit.models import AuditLog
        
        initial_log_count = AuditLog.objects.filter(resource_type='Patient', action_type='SEARCH').count()
        
        url = reverse('fhirpatient-pdqm-search')
        self.client.get(url, {'family': 'Dupont'})
        
        final_log_count = AuditLog.objects.filter(resource_type='Patient', action_type='SEARCH').count()
        assert final_log_count == initial_log_count + 1

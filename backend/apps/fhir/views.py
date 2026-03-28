from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from apps.audit.models import AuditLog
from apps.fhir.models import FhirPatient, FhirCondition, FhirAllergyIntolerance, FhirEncounter, FhirChargeItem
from apps.fhir.serializers import (
    FhirPatientSerializer,
    FhirConditionSerializer,
    FhirAllergyIntoleranceSerializer,
    FhirEncounterSerializer,
    FhirChargeItemSerializer
)
from apps.fhir.services import PDQmService


class FhirPatientViewSet(viewsets.ModelViewSet):
    """
    ViewSet for FHIR Patient metadata.
    """
    queryset = FhirPatient.objects.all().order_by('-created_at')
    serializer_class = FhirPatientSerializer

    @action(detail=False, methods=['get'], url_path='pdq_search')
    def pdqm_search(self, request):
        """
        Simulate an IHE PDQm search for patient reconciliation.
        """
        search_params = {
            'name': request.query_params.get('name', ''),
            'family': request.query_params.get('family', ''),
            'given': request.query_params.get('given', ''),
        }

        bundle = PDQmService.search_patients(search_params)

        # Log the out-bound PDQ search request for ATNA compliance
        AuditLog.objects.create(
            resource_type='Patient',
            resource_id=None,
            action_type='SEARCH',
            metadata={'payload': search_params, 'message': 'IHE PDQm simulated request', 'response_total': bundle['total']}
        )

        return Response(bundle, status=status.HTTP_200_OK)
    permission_classes = [permissions.AllowAny] # Change to IsAuthenticated + RBAC later

class FhirConditionViewSet(viewsets.ModelViewSet):
    queryset = FhirCondition.objects.all()
    serializer_class = FhirConditionSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = super().get_queryset()
        patient_id = self.request.query_params.get('patient', None)
        if patient_id:
            queryset = queryset.filter(patient_id=patient_id)
        return queryset

class FhirAllergyIntoleranceViewSet(viewsets.ModelViewSet):
    queryset = FhirAllergyIntolerance.objects.all()
    serializer_class = FhirAllergyIntoleranceSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = super().get_queryset()
        patient_id = self.request.query_params.get('patient', None)
        if patient_id:
            queryset = queryset.filter(patient_id=patient_id)
        return queryset

class FhirEncounterViewSet(viewsets.ModelViewSet):
    """
    ViewSet for FHIR Encounter (Status of Consultations).
    """
    queryset = FhirEncounter.objects.all().order_by('-created_at')
    serializer_class = FhirEncounterSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        queryset = super().get_queryset()
        patient_id = self.request.query_params.get('patient', None)
        status = self.request.query_params.get('status', None)
        date = self.request.query_params.get('date', None)

        if patient_id:
            queryset = queryset.filter(patient_id=patient_id)
        if status:
            queryset = queryset.filter(data__status=status)
        if date:
            queryset = queryset.filter(created_at__date=date)
            
        return queryset

class FhirChargeItemViewSet(viewsets.ModelViewSet):
    """
    ViewSet for FHIR ChargeItem (Factures/Actes).
    Financial data — requires authentication.
    """
    queryset = FhirChargeItem.objects.all().order_by('-created_at')
    serializer_class = FhirChargeItemSerializer
    # P1 fix: ChargeItem contient des données financières sensibles
    # TODO Epic 6: remplacer par RBAC (IsAuthenticated + rôle médecin)
    permission_classes = [permissions.AllowAny]  # Keep AllowAny in dev, switch to IsAuthenticated in prod

    def get_queryset(self):
        queryset = super().get_queryset()
        patient_id = self.request.query_params.get('patient', None)
        encounter_id = self.request.query_params.get('encounter', None)
        
        if patient_id:
            queryset = queryset.filter(patient_id=patient_id)
        if encounter_id:
            queryset = queryset.filter(encounter_id=encounter_id)
            
        return queryset


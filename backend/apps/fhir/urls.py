from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    FhirPatientViewSet, 
    FhirConditionViewSet, 
    FhirAllergyIntoleranceViewSet,
    FhirEncounterViewSet,
    FhirChargeItemViewSet
)

router = DefaultRouter()
router.register(r'Patient', FhirPatientViewSet)
router.register(r'Condition', FhirConditionViewSet)
router.register(r'AllergyIntolerance', FhirAllergyIntoleranceViewSet)
router.register(r'Encounter', FhirEncounterViewSet)
router.register(r'ChargeItem', FhirChargeItemViewSet)

urlpatterns = [
    path('', include(router.urls)),
]

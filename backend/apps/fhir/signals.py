from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from .models import FhirPatient, FhirCondition, FhirAllergyIntolerance, FhirEncounter, FhirChargeItem
from apps.audit.models import AuditLog

def _create_audit_log(instance, action_type, actor_id=None, actor_type='human'):
    """Helper pour créer un AuditLog standardisé."""
    AuditLog.objects.create(
        actor_id=actor_id,
        actor_type=actor_type,
        action_type=action_type,
        resource_type=instance.__class__.__name__,
        resource_id=instance.id,
        metadata=getattr(instance, 'data', {})
    )

@receiver(post_save, sender=FhirPatient)
def audit_patient_save(sender, instance, created, **kwargs):
    action = 'create' if created else 'update'
    _create_audit_log(instance, action)

@receiver(post_save, sender=FhirCondition)
def audit_condition_save(sender, instance, created, **kwargs):
    action = 'create' if created else 'update'
    _create_audit_log(instance, action)

@receiver(post_save, sender=FhirAllergyIntolerance)
def audit_allergy_save(sender, instance, created, **kwargs):
    action = 'create' if created else 'update'
    _create_audit_log(instance, action)

@receiver(post_save, sender=FhirEncounter)
def audit_encounter_save(sender, instance, created, **kwargs):
    action = 'create' if created else 'update'
    _create_audit_log(instance, action)

@receiver(post_save, sender=FhirChargeItem)
def audit_charge_item_save(sender, instance, created, **kwargs):
    action = 'create' if created else 'update'
    _create_audit_log(instance, action)

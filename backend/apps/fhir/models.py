import uuid
from django.db import models
from django.db.models.signals import post_save
from django.dispatch import receiver

class FhirResource(models.Model):
    """
    Modèle abstrait de base pour toutes les ressources FHIR.
    RÈGLE ARCHITECTURALE: Jamais d'AutoField entier. UUID FHIR uniquement.
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    resource_type = models.CharField(max_length=50, editable=False)
    data = models.JSONField()  # PostgreSQL JSONB — payload FHIR natif
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True

    def save(self, *args, **kwargs):
        # Garantit que resource_type est toujours synchronisé
        self.resource_type = self.__class__.__name__.replace('Fhir', '')
        super().save(*args, **kwargs)

class FhirPatient(FhirResource):
    """
    Ressource FHIR Patient.
    Table: fhir_patients
    """
    class Meta:
        db_table = 'fhir_patients'
        ordering = ['-created_at']

    def __str__(self):
        name = self.data.get('name', [{}])
        if name:
            family = name[0].get('family', 'Unknown')
            given = ' '.join(name[0].get('given', []))
            return f"Patient: {given} {family} ({self.id})"
        return f"Patient {self.id}"

class FhirCondition(FhirResource):
    """
    Ressource FHIR Condition (Antécédents médicaux).
    Table: fhir_conditions
    Lié logiquement (via JSONB) au Patient via subject.reference
    """
    patient = models.ForeignKey(
        FhirPatient,
        on_delete=models.CASCADE,
        related_name='conditions',
        null=True  # Permet création sans patient pour tests
    )

    class Meta:
        db_table = 'fhir_conditions'

class FhirAllergyIntolerance(FhirResource):
    """
    Ressource FHIR AllergyIntolerance.
    Table: fhir_allergy_intolerances
    """
    patient = models.ForeignKey(
        FhirPatient,
        on_delete=models.CASCADE,
        related_name='allergies'
    )

    class Meta:
        db_table = 'fhir_allergy_intolerances'

class FhirEncounter(FhirResource):
    """
    Ressource FHIR Encounter (Consultation/Visite).
    Table: fhir_encounters
    """
    patient = models.ForeignKey(
        FhirPatient,
        on_delete=models.CASCADE,
        related_name='encounters'
    )

    class Meta:
        db_table = 'fhir_encounters'
        ordering = ['-created_at']

class FhirChargeItem(FhirResource):
    """
    Ressource FHIR ChargeItem (Facturation/Actes).
    Table: fhir_charge_items
    """
    patient = models.ForeignKey(
        FhirPatient,
        on_delete=models.CASCADE,
        related_name='charge_items',
        null=True
    )
    encounter = models.ForeignKey(
        FhirEncounter,
        on_delete=models.CASCADE,
        related_name='charge_items',
        null=True
    )

    class Meta:
        db_table = 'fhir_charge_items'
        ordering = ['-created_at']


import uuid
from django.db import models

class AuditLog(models.Model):
    """
    Log d'audit IHE ATNA — Table append-only.
    RÈGLE: Jamais de DELETE ou UPDATE sur cette table.
    Toute modification est interdite via save() override.
    """
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    actor_id = models.UUIDField(null=True, blank=True)  # UUID de l'utilisateur ou de l'agent IA
    actor_type = models.CharField(max_length=20, choices=[
        ('human', 'Human User'),
        ('agent', 'AI Agent'),
        ('system', 'System'),
    ])
    action_type = models.CharField(max_length=20, choices=[
        ('create', 'Create'),
        ('read', 'Read'),
        ('update', 'Update'),
        ('delete', 'Delete'),
    ])
    resource_type = models.CharField(max_length=50)  # ex: 'FhirPatient'
    resource_id = models.UUIDField(null=True)
    timestamp = models.DateTimeField(auto_now_add=True)
    metadata = models.JSONField(default=dict)  # Données supplémentaires contextuelles

    class Meta:
        db_table = 'audit_logs'
        ordering = ['-timestamp']

    def save(self, *args, **kwargs):
        """APPEND-ONLY: Empêche toute modification d'un log existant."""
        if self.pk and AuditLog.objects.filter(pk=self.pk).exists():
            raise PermissionError("AuditLog is append-only. Modifications are forbidden.")
        super().save(*args, **kwargs)

    def delete(self, *args, **kwargs):
        raise PermissionError("AuditLog is append-only. Deletions are forbidden.")

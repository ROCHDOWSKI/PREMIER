import uuid
from django.db import migrations, models


class Migration(migrations.Migration):

    initial = True

    dependencies = []

    operations = [
        migrations.CreateModel(
            name='AuditLog',
            fields=[
                ('id', models.UUIDField(default=uuid.uuid4, editable=False, primary_key=True, serialize=False)),
                ('actor_id', models.UUIDField(blank=True, null=True)),
                ('actor_type', models.CharField(
                    choices=[('human', 'Human User'), ('agent', 'AI Agent'), ('system', 'System')],
                    max_length=20,
                )),
                ('action_type', models.CharField(
                    choices=[('create', 'Create'), ('read', 'Read'), ('update', 'Update'), ('delete', 'Delete')],
                    max_length=20,
                )),
                ('resource_type', models.CharField(max_length=50)),
                ('resource_id', models.UUIDField(null=True)),
                ('timestamp', models.DateTimeField(auto_now_add=True)),
                ('metadata', models.JSONField(default=dict)),
            ],
            options={
                'db_table': 'audit_logs',
                'ordering': ['-timestamp'],
            },
        ),
    ]

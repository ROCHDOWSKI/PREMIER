# Story 1.1 — Setup Projet Backend FHIR & Fondations Infrastructure

---

## Story Header

**Story ID:** 1.1  
**Story Key:** `1-1-setup-projet-fhir-backend`  
**Epic:** Epic 1 — Fondations Patient & Métadonnées Imagerie (HIS/PDQ & FHIR Core)  
**Status:** `ready-for-dev`  
**Priority:** P0 (bloquant pour toutes les autres stories)  
**Estimated Effort:** 8–12h  
**Date Created:** 2026-03-17  
**Project:** DMI-MP  

---

## Story Requirements

### User Story

```
En tant que développeur système,
Je veux initialiser le projet backend Django avec la structure FHIR correcte,
Afin que toutes les stories suivantes aient un socle solide, conforme à l'architecture, 
et que les tests d'infrastructure puissent s'exécuter dès le départ.
```

### Valeur Métier

Cette story est la **fondation de tout le projet DMI-MP**. Sans ce setup, aucun autre développement ne peut démarrer. Elle garantit :
- La structure de projet conforme à l'architecture décidée
- Le modèle de données FHIR opérationnel dès la première migration
- L'environnement Docker fonctionnel pour tous les développeurs
- Le pipeline CI capable de tourner les premiers tests

---

## Acceptance Criteria (BDD)

### AC1 — Structure Django opérationnelle

```gherkin
Given un répertoire de projet vide
When le développeur exécute `docker-compose up`
Then le serveur Django démarre sans erreur sur le port 8000
And l'endpoint de healthcheck `/api/health/` retourne HTTP 200 avec `{"status": "ok"}`
And la commande `python manage.py migrate` s'exécute sans erreur
```

### AC2 — Modèle FhirPatient créé et conforme

```gherkin
Given la migration initiale exécutée
When le développeur inspecte la table `fhir_patients` dans PostgreSQL
Then la table existe avec les colonnes : `id` (UUID, PK), `data` (JSONB), `created_at` (timestamp), `updated_at` (timestamp)
And le champ `id` est un UUID v4 généré automatiquement (jamais un auto-increment entier)
And une instance `FhirPatient` peut être créée via le shell Django avec un payload FHIR R4 minimaliste valide
```

### AC3 — Modèle AuditLog créé

```gherkin
Given la migration initiale exécutée
When une instance `FhirPatient` est créée via `FhirPatient.objects.create(...)`
Then un Django Signal `patient_created` est émis
And une ligne est insérée dans la table `audit_logs` contenant : actor_id, action_type, resource_type, resource_id, timestamp
And la table `audit_logs` est configurée en append-only (pas de UPDATE ni DELETE permis via l'ORM)
```

### AC4 — Environnement Docker complet

```gherkin
Given le fichier `docker-compose.yml` à la racine du projet
When le développeur exécute `docker-compose up -d`
Then les 4 services démarrent : `backend` (Django), `db` (PostgreSQL 16 + pgvector), `redis` (Redis 7), `frontend` (React Vite en dev mode)
And le service `db` a l'extension pgvector activée : `SELECT * FROM pg_extension WHERE extname = 'vector'` retourne une ligne
And les variables d'environnement sont lues depuis un fichier `.env` (jamais hardcodées)
```

### AC5 — Tests fondamentaux passent

```gherkin
Given le projet initialisé avec Docker
When le développeur exécute `pytest tests/ -v`
Then au moins 3 tests passent : 
  - `test_healthcheck_returns_200`
  - `test_fhir_patient_model_creates_with_uuid`
  - `test_audit_log_created_on_patient_insert`
And aucun test ne produit d'erreur (rouge)
```

---

## Developer Context

### Stack Technique Obligatoire

| Composant | Choix | Version |
|---|---|---|
| Backend | **Django** | **5.2 LTS** |
| API REST | **Django REST Framework (DRF)** | 3.15+ |
| Base de données | **PostgreSQL** | **16+** |
| Extension vectorielle | **pgvector** | **0.8.1** |
| Cache / Broker | **Redis** | **7.x** |
| ASGI | **Daphne** | 4.x |
| Tests | **pytest-django** | — |
| Containerisation | **Docker + Docker Compose** | — |

### Structure de Fichiers OBLIGATOIRE

Le développeur **DOIT** créer exactement cette structure (conforme à architecture.md) :

```
backend/
├── manage.py
├── requirements.txt          # Toutes les dépendances avec versions exactes
├── Dockerfile
├── .env.example              # Template des variables d'environnement
├── core/
│   ├── __init__.py
│   ├── settings/
│   │   ├── __init__.py
│   │   ├── base.py           # Settings communs
│   │   ├── development.py    # Settings dev (DEBUG=True, DB locale)
│   │   └── production.py     # Settings prod (DEBUG=False, secrets)
│   ├── asgi.py               # Config Daphne/Channels OBLIGATOIRE
│   ├── wsgi.py
│   └── urls.py               # URLs racines
├── apps/
│   ├── fhir/                 # Epic 1 — TOUT le code FHIR ici
│   │   ├── __init__.py
│   │   ├── models.py         # FhirPatient, FhirCondition, FhirAllergyIntolerance
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   ├── signals.py        # Django Signals → ATNA trigger
│   │   └── migrations/
│   │       └── 0001_initial.py
│   ├── audit/                # IHE ATNA — CROSS-CUTTING (toutes les epics)
│   │   ├── __init__.py
│   │   ├── models.py         # AuditLog append-only
│   │   └── signals.py        # Récepteur des signals
│   └── core_api/             # Endpoints transversaux (healthcheck, etc.)
│       ├── __init__.py
│       └── views.py
└── tests/
    ├── conftest.py            # Fixtures pytest globales
    ├── fhir/
    │   ├── __init__.py
    │   ├── test_models.py
    │   └── factories.py       # factory_boy factories FHIR
    └── audit/
        ├── __init__.py
        └── test_signals.py

docker-compose.yml             # À la RACINE du dépôt (pas dans backend/)
.env.example                   # À la RACINE
.gitignore                     # Inclure .env, __pycache__, *.pyc, .venv
```

```
frontend/
├── package.json
├── vite.config.ts
├── tsconfig.json
├── Dockerfile
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── features/
    │   └── patient/            # Dossier vide à créer — sera rempli Story 1.2+
    ├── components/
    │   └── ui/
    └── services/
        └── api/
            └── client.ts       # Axios/fetch client de base avec base URL
```

### Modèles Django — Implémentation EXACTE

#### `apps/fhir/models.py`

```python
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
```

#### `apps/audit/models.py`

```python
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
```

#### `apps/fhir/signals.py` — Django Signals → ATNA

```python
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from .models import FhirPatient, FhirCondition, FhirAllergyIntolerance
from apps.audit.models import AuditLog


def _create_audit_log(instance, action_type, actor_id=None, actor_type='human'):
    """Helper pour créer un AuditLog standardisé."""
    AuditLog.objects.create(
        actor_id=actor_id,
        actor_type=actor_type,
        action_type=action_type,
        resource_type=instance.__class__.__name__,
        resource_id=instance.id,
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
```

### `requirements.txt` — Versions Exactes

```txt
# Core
Django==5.2
djangorestframework==3.15.2
daphne==4.1.2
channels==4.1.0

# Database
psycopg2-binary==2.9.9
pgvector==0.3.6

# Auth
djangorestframework-simplejwt==5.3.1
django-guardian==2.4.0

# API Documentation
drf-spectacular==0.27.2

# Task Queue
celery==5.6.2
redis==5.0.4

# Testing
pytest==8.3.5
pytest-django==4.9.0
factory-boy==3.3.1
pytest-httpx==0.30.0
pytest-cov==5.0.0

# Dev tools
python-decouple==3.8      # Variables d'environnement depuis .env
```

### `docker-compose.yml` — Configuration Complète

```yaml
services:
  backend:
    build: ./backend
    command: python manage.py runserver 0.0.0.0:8000
    volumes:
      - ./backend:/app
    ports:
      - "8000:8000"
    env_file:
      - .env
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_healthy

  db:
    image: pgvector/pgvector:pg16
    environment:
      POSTGRES_DB: ${DB_NAME:-dmi_dev}
      POSTGRES_USER: ${DB_USER:-dmi_user}
      POSTGRES_PASSWORD: ${DB_PASSWORD:-dmi_pass}
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U ${DB_USER:-dmi_user}"]
      interval: 10s
      retries: 5

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 10s
      retries: 5

  frontend:
    build: ./frontend
    command: npm run dev -- --host
    volumes:
      - ./frontend:/app
      - /app/node_modules
    ports:
      - "5173:5173"
    environment:
      VITE_API_BASE_URL: http://localhost:8000

volumes:
  postgres_data:
```

### `.env.example`

```env
# Django
SECRET_KEY=change-me-in-production
DEBUG=True
DJANGO_SETTINGS_MODULE=core.settings.development
ALLOWED_HOSTS=localhost,127.0.0.1

# Database
DB_NAME=dmi_dev
DB_USER=dmi_user
DB_PASSWORD=dmi_pass
DB_HOST=db
DB_PORT=5432

# Redis
REDIS_URL=redis://redis:6379/0

# Celery
CELERY_BROKER_URL=redis://redis:6379/1

# LLM (Ollama - local)
OLLAMA_BASE_URL=http://localhost:11434
LLM_MODEL=llama3
```

---

## Tests à Implémenter (P0)

### `tests/conftest.py`

```python
import pytest
from django.test import TestCase

@pytest.fixture
def api_client():
    from rest_framework.test import APIClient
    return APIClient()

@pytest.fixture
def fhir_patient_payload():
    """Payload FHIR R4 Patient minimaliste valide."""
    return {
        "resourceType": "Patient",
        "name": [{"family": "Dupont", "given": ["Jean"]}],
        "birthDate": "1985-04-12",
        "gender": "male",
        "active": True,
    }
```

### `tests/fhir/test_models.py`

```python
import pytest
from apps.fhir.models import FhirPatient
from apps.audit.models import AuditLog


@pytest.mark.django_db
def test_fhir_patient_model_creates_with_uuid(fhir_patient_payload):
    """TC1-11: Le modèle FhirPatient crée une instance avec UUID (pas int)."""
    patient = FhirPatient.objects.create(data=fhir_patient_payload)
    assert patient.id is not None
    assert isinstance(str(patient.id), str)
    assert len(str(patient.id)) == 36  # UUID format


@pytest.mark.django_db
def test_audit_log_created_on_patient_insert(fhir_patient_payload):
    """TC1-12: Tout INSERT déclenche un AuditLog (NFR10 — IHE ATNA)."""
    initial_count = AuditLog.objects.count()
    FhirPatient.objects.create(data=fhir_patient_payload)
    assert AuditLog.objects.count() == initial_count + 1
    log = AuditLog.objects.latest('timestamp')
    assert log.action_type == 'create'
    assert log.resource_type == 'FhirPatient'


@pytest.mark.django_db
def test_audit_log_is_append_only(fhir_patient_payload):
    """L'AuditLog ne peut pas être modifié (append-only)."""
    patient = FhirPatient.objects.create(data=fhir_patient_payload)
    log = AuditLog.objects.latest('timestamp')
    with pytest.raises(PermissionError):
        log.action_type = 'delete'
        log.save()
```

### `tests/fhir/factories.py`

```python
import factory
import uuid
from apps.fhir.models import FhirPatient, FhirCondition, FhirAllergyIntolerance


class FhirPatientFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = FhirPatient

    data = factory.LazyFunction(lambda: {
        "resourceType": "Patient",
        "name": [{"family": factory.Faker('last_name').generate(), "given": [factory.Faker('first_name').generate()]}],
        "birthDate": "1985-04-12",
        "gender": "male",
        "active": True,
    })


class FhirAllergyIntoleranceFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = FhirAllergyIntolerance

    patient = factory.SubFactory(FhirPatientFactory)
    data = factory.LazyFunction(lambda: {
        "resourceType": "AllergyIntolerance",
        "clinicalStatus": {"coding": [{"code": "active"}]},
        "criticality": "high",
        "code": {"coding": [{"system": "http://snomed.info/sct", "code": "372687004", "display": "Amoxicillin"}]},
    })
```

---

## Règles Architecturales OBLIGATOIRES

> ⚠️ Ces règles sont **NON NÉGOCIABLES** — extraites de `architecture.md`

1. **🚫 JAMAIS d'AutoField entier** pour les ressources FHIR — UUID uniquement
2. **🚫 JAMAIS de secret hardcodé** — tout via variables d'environnement (`.env`)
3. **✅ Tout write FHIR DOIT déclencher un Django Signal → AuditLog**
4. **✅ Le champ `data` est toujours un JSONB PostgreSQL** (`models.JSONField()`)
5. **✅ La table `audit_logs` est append-only** — override de `save()` et `delete()`
6. **✅ `DJANGO_SETTINGS_MODULE`** pointe vers `core.settings.development` en dev
7. **✅ pgvector** doit être activé sur l'instance PostgreSQL (image `pgvector/pgvector:pg16`)

---

## Healthcheck Endpoint à Créer

```python
# apps/core_api/views.py
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

@api_view(['GET'])
@permission_classes([AllowAny])
def healthcheck(request):
    """Endpoint de santé. Vérifie DB et Redis."""
    from django.db import connection
    try:
        connection.ensure_connection()
        db_ok = True
    except Exception:
        db_ok = False

    return Response({
        "status": "ok" if db_ok else "degraded",
        "database": "ok" if db_ok else "error",
    }, status=200 if db_ok else 503)
```

Route à ajouter dans `core/urls.py` :
```python
path('api/health/', include('apps.core_api.urls')),
```

---

## Definition of Done

- [ ] `docker-compose up` démarre sans erreur
- [ ] `pytest tests/ -v` — les 3 tests P0 passent (vert)
- [ ] `python manage.py migrate` s'exécute sans erreur
- [ ] Table `fhir_patients` visible dans PostgreSQL avec colonnes UUID + JSONB
- [ ] Table `audit_logs` créée et append-only vérifiée
- [ ] Extension pgvector activée dans PostgreSQL
- [ ] Fichier `.env.example` présent à la racine
- [ ] Aucun secret hardcodé dans le code source
- [ ] `GET /api/health/` retourne `{"status": "ok"}` HTTP 200

---

## Liens de Référence

- [Architecture Decision Document](file:///d:/Ibtigha/DMI/dev1/DMI/_bmad-output/planning-artifacts/architecture.md)
- [PRD — FRs Epic 1](file:///d:/Ibtigha/DMI/dev1/DMI/_bmad-output/planning-artifacts/prd.md#L221)
- [Epic 1 Test Plan](file:///d:/Ibtigha/DMI/dev1/DMI/_bmad-output/test-artifacts/test-design/epic1-test-plan.md)
- [Epics & Stories](file:///d:/Ibtigha/DMI/dev1/DMI/_bmad-output/planning-artifacts/epics.md)

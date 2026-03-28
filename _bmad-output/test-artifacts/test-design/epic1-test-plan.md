---
title: 'Plan de Test — Epic 1 : Fondations Patient & FHIR Core'
version: '1.0'
epic: 'Epic 1'
mode: 'Epic-Level'
generatedBy: 'TEA Master Test Architect'
generatedAt: '2026-03-17'
projectName: 'DMI-MP'
inputDocuments:
  - '_bmad-output/planning-artifacts/epics.md'
  - '_bmad-output/planning-artifacts/prd.md'
  - '_bmad-output/planning-artifacts/architecture.md'
  - '_bmad-output/implementation-artifacts/test-design-progress.md'
stepsCompleted: ['step-01-detect-mode', 'step-02-load-context', 'step-03-risk-assessment', 'step-04-coverage-plan', 'step-05-output']
---

# 🧪 Plan de Test — Epic 1 : Fondations Patient & FHIR Core

> **Périmètre :** Epic 1 — Gestion du dossier patient de base, réconciliation IHE PDQ, FHIR CRUD  
> **Mode :** Epic-Level Test Design (Phase 4 — avant coder les stories)  
> **Stack :** Django 5.2 LTS + DRF + PostgreSQL/pgvector + React 19 + Vite

---

## 1. Contexte de l'Epic

**Epic Goal :** Le médecin et la secrétaire peuvent inscrire, réconcilier (IHE PDQ simulé) et gérer le profil médical d'un patient. La base de données est modélisée nativement FHIR dès le départ.

### Stories couvertes

| Story | Titre | FRs |
|---|---|---|
| 1.1 | (Implicite) Setup Projet Backend & FHIR Base | Architecture |
| 1.2 | Création/Recherche/Modification Dossier Patient | FR1 |
| 1.3 | Consultation & MAJ Antécédents Médicaux | FR2 |
| 1.4 | Enregistrement Allergies & Intolérances | FR3 |
| 1.5 | Réconciliation Démographique via IHE PDQ (simulé) | FR4 |
| 1.6 | Dashboard Secrétaire — Statut Consultation | FR5 |

### NFRs impactant Epic 1

| NFR | Description |
|---|---|
| NFR1 | Chargement UI < 2 secondes |
| NFR6 | Chiffrement au repos (AES-256) et transit (TLS 1.3) |
| NFR9 | Modèle DB fidèle à 100% aux entités HL7 FHIR |
| NFR10 | Tout CRUD génère un log IHE ATNA (audit trail) |

---

## 2. Mode Détecté & Prérequis

| Élément | Statut |
|---|---|
| **Mode** | ✅ Epic-Level (sprint-status.yaml trouvé) |
| **Epic 1 scope** | ✅ Défini dans epics.md |
| **Architecture** | ✅ architecture.md disponible |
| **Stack détectée** | ✅ Fullstack — Django + React |
| **System-level baseline** | ✅ test-design-progress.md (Steps 1-5 ✅) |

---

## 3. Analyse de Risque — Epic 1

### 3.1 Matrice de Risque Spécifique à Epic 1

| ID | Catégorie | Risque | Prob | Imp | Score | Mitigation |
|---|---|---|:---:|:---:|:---:|---|
| R1-01 | DATA | FHIR Resource `Patient` mal mappée sur JSONB PostgreSQL — incompatibilité de schéma avec standard HL7 R4 | 3 | 3 | **9 🔴** | Tests de payload API validant la structure FHIR exacte contre un validateur HL7 |
| R1-02 | DATA | Perte d'intégrité référentielle FHIR entre Patient / AllergyIntolerance / Condition | 2 | 3 | **6 🔴** | Tests d'intégration vérifiant les foreign keys logiques FHIR |
| R1-03 | SEC | Log ATNA manquant sur opérations CRUD (NFR10) — non-conformité IHE | 2 | 3 | **6 🔴** | Tests unitaires vérifiant création d'AuditEvent après chaque action |
| R1-04 | TECH | IHE PDQ simulé retournant des données démographiques incohérentes | 2 | 2 | **4 🟠** | Mock PDQ déterministe avec fixture patients test |
| R1-05 | PERF | Recherche patient lente si index JSONB absent sur champs fréquents | 2 | 2 | **4 🟠** | Test de performance sur requête avec dataset 1000+ patients |
| R1-06 | SEC | Secrétaire accédant à des données médicales réservées au médecin (RBAC) | 2 | 2 | **4 🟠** | Tests RBAC : 403 vérifié sur routes protégées |
| R1-07 | UX | Dashboard secrétaire (FR5) sans mise à jour en temps réel → confusion | 1 | 2 | **2 🟡** | Test component React simulant changement de statut |

> **⚠️ Risques P0 (Score ≥ 6) :** R1-01, R1-02, R1-03 — doivent être couverts avant tout déploiement.

---

## 4. Plan de Couverture Tests — Epic 1

### 4.1 Matrice de Couverture FR ↔ Tests

| ID | FR / Scenario | Niveau de Test | Priorité | Framework | Description du Test |
|---|---|---|:---:|---|---|
| TC1-01 | **FR1** — CRUD Patient | API (Django Test Client) | **P0** | pytest + DRF APIClient | `POST /api/fhir/Patient/` crée ressource valide FHIR R4 |
| TC1-02 | **FR1** — Recherche Patient | API | **P0** | pytest | `GET /api/fhir/Patient/?name=dupont` retourne liste paginée |
| TC1-03 | **FR1** — Modification Patient | API | **P0** | pytest | `PUT /api/fhir/Patient/{id}` met à jour et préserve l'immutabilité des champs FHIR |
| TC1-04 | **FR1** — Archivage Patient | API | **P1** | pytest | `DELETE` logique — patient marqué `inactive` (jamais supprimé physiquement) |
| TC1-05 | **FR2** — Antécédents médicaux | API | **P0** | pytest | `POST /api/fhir/Condition/` avec lien `subject.reference` vers Patient |
| TC1-06 | **FR2** — Historique antécédents | API | **P1** | pytest | `GET /api/fhir/Condition/?patient={id}` retourne l'historique ordonné |
| TC1-07 | **FR3** — Allergies | API | **P0** | pytest | `POST /api/fhir/AllergyIntolerance/` crée ressource avec `criticality` |
| TC1-08 | **FR3** — Correction Allergie | API | **P1** | pytest | `PATCH` modifie `clinicalStatus` sans écraser l'historique |
| TC1-09 | **FR4** — PDQ Réconciliation | API | **P0** | pytest + Mock server | Appel simulé PDQ retourne `Patient` FHIR fusionné |
| TC1-10 | **FR5** — Statut consultation | Component (React) | **P1** | Vitest + React Testing Library | Dashboard affiche `En attente`, `En cours`, `Clôturé` selon API |
| TC1-11 | **NFR9** — Structure FHIR | API | **P0** | pytest + fhir.resources | Validation payload contre schéma HL7 FHIR R4 (fhir.resources lib) |
| TC1-12 | **NFR10** — Audit ATNA | Unit | **P0** | pytest | Chaque CRUD déclenche création `AuditEvent` en base |
| TC1-13 | **NFR6** — RBAC Secrétaire | API | **P1** | pytest | `GET /api/fhir/Condition/` → 403 Forbidden pour rôle `secrétaire` |
| TC1-14 | **NFR1** — Performance Search | Performance | **P2** | locust / pytest-benchmark | Recherche patient avec 1000 fixtures < 500ms |
| TC1-15 | **FR1** — Création UI Patient | E2E (Playwright) | **P1** | Playwright | Flux complet : formulaire → submit → confirmation affichée |
| TC1-16 | **FR3** — Ajout Allergie UI | E2E (Playwright) | **P1** | Playwright | Ajout allergie via interface → badge allergie visible sur fiche |
| TC1-17 | **FR1** — Validation Formulaire | Component | **P2** | Vitest + RTL | Champs requis manquants → messages d'erreur i18n affichés |

### 4.2 `data-testid` Requis pour Testabilité

Pour que les tests Playwright soient stables, les composants React Epic 1 **DOIVENT** exposer ces attributs :

```html
<!-- Formulaire Patient -->
<input data-testid="patient-firstname" />
<input data-testid="patient-lastname" />
<input data-testid="patient-dob" />
<button data-testid="btn-create-patient" />
<button data-testid="btn-search-patient" />

<!-- Fiche Patient -->
<div data-testid="patient-card-{id}" />
<span data-testid="patient-status-badge" />
<button data-testid="btn-add-allergy" />
<div data-testid="allergy-list" />

<!-- Dashboard Secrétaire -->
<div data-testid="consultation-status-{patientId}" />
<span data-testid="status-label" />  <!-- 'En attente' | 'En cours' | 'Clôturé' -->
```

---

## 5. Stratégie d'Exécution

### 5.1 Niveaux de Test & Outils

| Niveau | Outil | Volume estimé | Trigger CI |
|---|---|---|---|
| **Unit (Django)** | pytest + pytest-django | ~30 tests | PR |
| **API (DRF)** | pytest + APIClient | ~25 tests | PR |
| **Component (React)** | Vitest + RTL | ~10 tests | PR |
| **E2E (Playwright)** | Playwright Chromium | ~5 tests (happy path) | PR |
| **Performance** | pytest-benchmark | ~3 benchmarks | Nightly |

### 5.2 Fixtures & Données de Test

```python
# backend/tests/factories/fhir_factories.py

import factory
from apps.fhir.models import FhirPatient, FhirAllergyIntolerance, FhirCondition

class FhirPatientFactory(factory.django.DjangoModelFactory):
    class Meta:
        model = FhirPatient

    data = factory.LazyFunction(lambda: {
        "resourceType": "Patient",
        "id": str(factory.Faker('uuid4')),
        "name": [{"family": factory.Faker('last_name'), "given": [factory.Faker('first_name')]}],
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
        "code": {"coding": [{"system": "http://www.nlm.nih.gov/research/umls", "code": "7980", "display": "Penicillin"}]},
    })
```

### 5.3 Mock PDQ (IHE PDQ Simulé)

```python
# backend/tests/mocks/pdq_mock.py
# Utiliser responses library ou pytest-httpx pour mocker les appels PDQ externes

@pytest.fixture
def mock_pdq_server(httpx_mock):
    """Mock du serveur IHE PDQ — retourne un Patient FHIR déterministe."""
    httpx_mock.add_response(
        url="http://pdq-mock/Patient?family=Dupont&given=Jean",
        json={
            "resourceType": "Bundle",
            "entry": [{
                "resource": {
                    "resourceType": "Patient",
                    "id": "pdq-patient-001",
                    "name": [{"family": "Dupont", "given": ["Jean"]}],
                    "birthDate": "1975-06-15",
                }
            }]
        }
    )
```

---

## 6. Quality Gates — Epic 1

| Gate | Critère | Seuil | Bloquant |
|---|---|---|---|
| **P0 Pass Rate** | TC1-01 à TC1-13 | 100% | ✅ OUI |
| **FHIR Validation** | TC1-11 (Schema HL7 R4) | Zéro violation | ✅ OUI |
| **Audit ATNA** | TC1-12 | 100% des CRUD loggés | ✅ OUI |
| **P1 Pass Rate** | TC1-04,06,08,10,13,15,16 | ≥ 95% | ✅ OUI |
| **Coverage Backend** | pytest-cov sur `apps/patients/` | ≥ 80% | ⚠️ Avertissement |
| **P2 Perf** | TC1-14 | < 500ms à 1000 patients | ⚠️ Non-bloquant MVP |

---

## 7. Exigences d'Implémentation pour la Testabilité

Les stories de l'Epic 1 **DOIVENT** inclure les exigences suivantes dans leurs AC :

### Pour chaque Story backend (1.2 → 1.5)

> **Ajout obligatoire à l'AC :**  
> `AND` un événement `AuditEvent` FHIR est créé en base à chaque opération (NFR10)

### Pour les Stories frontend (1.6 — Dashboard Secrétaire)

> **Ajout obligatoire :**  
> Les éléments visuels exposent des attributs `data-testid` conformes à la liste définie dans §4.2

### Dépendance d'initialisation

La **Story 1.1** (Setup projet Django / FHIR DB) doit créer :
- Le modèle `FhirPatient` avec champ `data JSONB`
- La table `AuditLog` (ou `AuditEvent` FHIR)
- Les migrations initiales
- Ces éléments sont des **prérequis bloquants** pour tous les tests P0

---

## 8. Handoff → Prochaines Étapes

```
Epic 1 Test Design ✅
        │
        ├─ /bmad-tea-atdd  → Générer tests d'acceptation failing (BDD) par story
        │
        ├─ /bmad-dev-story → Implémenter Story 1.1 (setup FHIR DB)
        │
        └─ /bmad-tea-automate → Automatiser suite complète Epic 1 après implémentation
```

### Risk-to-Story Mapping (pour BMAD)

| Risk ID | Score | Story recommandée | AC à ajouter |
|---|---|---|---|
| R1-01 | 🔴 9 | Story 1.2 | Valider payload FHIR contre schéma R4 dans l'AC |
| R1-02 | 🔴 6 | Stories 1.3, 1.4 | Tester l'intégrité référentielle FHIR (subject.reference) |
| R1-03 | 🔴 6 | Toutes stories 1.x | AC systématique : "AND un AuditEvent est généré" |
| R1-04 | 🟠 4 | Story 1.5 | Utiliser mock PDQ déterministe dans les tests |
| R1-06 | 🟠 4 | Story 1.6 | AC RBAC : secrétaire ne voit pas les données médicales |

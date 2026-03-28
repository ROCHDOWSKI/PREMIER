---
stepsCompleted: ['step-01-detect-mode', 'step-02-load-context', 'step-03-risk-and-testability', 'step-04-coverage-plan']
lastStep: 'step-04-coverage-plan'
lastSaved: '2026-03-17'
... (rest of frontmatter)
---

# Step 1: Detect Mode & Prerequisites
...

# Step 2: Load Context & Knowledge Base
...

# Step 3: Testability & Risk Assessment (Epic 1)
...

# Step 4: Coverage Plan & Execution Strategy (Epic 1)

## 1. Coverage Matrix

| Story | Test Scenario | Level | Priority | Risk Link |
|---|---|---|---|---|
| **S1.1 (Admission)** | Création Patient (Success) - UI Flow | E2E | **P0** | - |
| **S1.1 (Admission)** | Création Patient (Success) - FHIR API | API | **P0** | R3, R4 |
| **S1.1 (Admission)** | Détection Doublon (PDQ Matching) | API | **P0** | R1 |
| **S1.1 (Admission)** | Validation Schéma FHIR (Invalid Data) | API | P1 | R3 |
| **S1.2 (Antécédents)** | Ajout/Modif Antécédents Médicaux | API | P1 | R6 |
| **S1.3 (Allergies)** | Enregistrement Allergie (Crucial) | API | **P0** | R6 |
| **S1.4 (PDQ)** | Récupération Identité via HIS/PDQ | API | P1 | R5 |
| **S1.4 (PDQ)** | Fallback Manuel si HIS Down | E2E | P1 | R5 |
| **IA (Bot)** | Extraction Identité (Audio -> JSON) | API/IA | **P0** | R2 |
| **IA (Bot)** | Workflow de validation Humaine (Bot Edit) | E2E | **P0** | R2 |

## 2. Execution Strategy
- **Continuous Integration (PR)** : Exécution de tous les tests API (P0/P1) et des tests E2E P0 (Happy Path Admission). Cible : < 10 min.
- **Nightly Build** : Régression complète (P0-P2), tests de charge sur l'API FHIR, validation massive du Bot IA via Golden Sets.
- **Release Gate** : Validation manuelle de l'accessibilité et tests de pénétration sur les endpoints PII.

## 3. Resource Estimates
- **Scénarios P0** : ~20–30 heures (Boilerplate framework + Mocks IA/PDQ)
- **Scénarios P1/P2** : ~15–25 heures
- **Total Estimation** : ~35–55 heures pour une couverture complète de l'Epic 1.

## 4. Quality Gates
- **P0 Pass Rate** : 100% (Zéro tolérance sur la création patient et allergies).
- **P1 Pass Rate** : ≥ 95%.
- **AI Trust Score** : ≥ 98% de succès sur l'extraction d'identité (vrais positifs).
- **FHIR Compliance** : 100% de succès sur les validateurs de schéma pour les ressources produites.

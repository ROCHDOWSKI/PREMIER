# Story 1.4 — Allergies et Intolérances (FHIR AllergyIntolerance)

---

## Story Header

**Story ID:** 1.4  
**Story Key:** `1-4-allergies-intolérances`  
**Epic:** Epic 1 — Fondations Patient & Métadonnées Imagerie  
**Status:** `ready-for-dev`  
**Priority:** P1  
**Estimated Effort:** 4–6h  
**Project:** DMI-MP  

---

## Story Requirements

### User Story

```text
En tant que médecin,
Je veux pouvoir consulter, ajouter et corriger les allergies et intolérances de mes patients,
Afin d'éviter tout effet indésirable grave lors de la prescription médicamenteuse (FR3, FR14).
```

### Valeur Métier

La gestion des allergies est critique pour la boucle thérapeutique. L'Agent de Vigilance (Epic 3) s'appuiera sur ces données pour bloquer ou alerter le médecin en cas de prescription dangereuse.
- **Sécurité Patient** : Prévention primaire des erreurs médicales (chocs anaphylactiques).
- **Interopérabilité** : Utilisation du standard HL7 FHIR AllergyIntolerance R4.
- **Auditabilité** : Traçabilité ATNA obligatoire sur chaque ajout/modification.

---

## Acceptance Criteria (BDD)

### AC1 — Consultation des allergies
**Given** un patient sélectionné dans le DMI  
**When** je consulte son dossier (Dashboard)  
**Then** je vois la liste de ses allergies et intolérances  
**And** chaque ligne affiche : Substance/Code (CIM-11/RxNorm), Criticité (Low/High/Unable-to-assess), Type (Allergy/Intolerance)  

### AC2 — Ajout d'une nouvelle allergie
**Given** le panel des allergies ouvert  
**When** je saisis une nouvelle substance et son niveau de criticité  
**Then** une ressource `AllergyIntolerance` est créée via `POST /api/fhir/AllergyIntolerance/`  
**And** le payload encapsulé (`{"data": {...}}`) contient : `patient.reference: "Patient/{uuid}"`, `clinicalStatus`, `criticality`  

### AC3 — Mise à jour ou suppression logique
**Given** une allergie existante dans le dossier  
**When** je la marque comme "résolue" ou "erronée"  
**Then** le `clinicalStatus` ou `verificationStatus` est mis à jour via `PATCH`  
**And** la ressource n'est JAMAIS supprimée physiquement de la base (Soft delete / status logic).  

### AC4 — Traçabilité (ATNA)
**Given** la création ou modification d'une allergie  
**Then** une entrée est générée automatiquement dans `fhir_audit_logs` avec `action_type`, `timestamp` et le snapshot complet des données du FHIR dans le champ `metadata`.

---

## Developer Context

### Technical Guardrails (Architecture Compliance)
- **Backend API** : L'endpoint `FhirAllergyIntoleranceViewSet` existe déjà dans `views.py`.
- **Modèle** : `FhirAllergyIntolerance` hérite de `FhirResource` avec `data` (JSONB) et `patient` (ForeignKey).
- **Validation** : Le `FhirAllergyIntoleranceSerializer` est en place et gère déjà (depuis 1.3) les mises à jour partielles `PATCH`.

### UI/UX Implementation Details
- **Composants** : Reprendre les patterns (React Query + `shadcn/ui`) conçus pour le `ConditionsPanel`.
- **Formulaire** : Créer un composant `AddAllergyForm` avec un menu déroulant structuré pour `criticality` (low | high | inability-to-assess).

### Previous Story Intelligence (Learnings from 1.3)
- **🚨 CRITICAL (Payload FHIR)** : Le frontend (et par extension les tests ATDD Pytest) **DOIVENT** encapsuler le payload FHIR dans une clé `{"data": {...}}` lors des appels `POST` et `PATCH` ! Ne pas envoyer de JSON FHIR "plat" sous peine de recevoir une erreur HTTP 400 du validator DRF.
- **🚨 CRITICAL (AuditLog)** : L'enregistrement de l'AuditLog s'effectue dans le champ `metadata` (et non `payload`). Le nom du champ de date est `timestamp` (et non `created_at`). Attention lors de la rédaction de vos tests ATDD à ne pas reproduire ces erreurs.

---

## Tasks/Subtasks

### Task 1: Backend API & Tests
- [x] [P0] Vérifier le bon fonctionnement du signal AuditLog pour `FhirAllergyIntolerance`.
- [x] [P0] Créer les tests ATDD complets dans `tests/fhir/test_allergies_atdd.py`.

### Task 2: Frontend Data Layer
- [x] [P0] Créer `useAllergies`, `useCreateAllergy`, `useUpdateAllergy` dans `src/hooks/useAllergies.ts`.
- [x] [P0] Ajouter les appels API vers `/api/fhir/AllergyIntolerance/` dans `src/services/api/fhir.ts`.

### Task 3: Frontend UI Components
- [x] [P1] Créer `AllergiesPanel` avec l'affichage conditionnel des badges (Couleur ROUGE = High, JAUNE = Low).
- [x] [P1] Intégrer `AllergiesPanel` au Dashboard Patient.

---

## Dev Agent Record

### Implementation Plan
- Fixed ATDD failing tests by ensuring `FhirAllergyIntoleranceSerializer` correctly handles data unpacking, same as `FhirConditionSerializer`.
- Updated `FhirAllergyIntoleranceSerializer` explicitly to `extra_kwargs = {'patient': {'required': False}}` to override the underlying DRF validation checking for `null=False` on the Model FK.
- Implemented Frontend UI with `AllergiesPanel`, `AllergyList` conditionally styling High/Low criticalities, and the `AddAllergyModal` using React Query.

### Debug Log
- 400 Bad Request encoutered in `test_ac2_create_allergy`: Fixed via setting `patient` required: False in serializer.
- KeyError: `resourceType` encountered in `test_ac3_update_allergy_status`: Fixed by reimplementing partial override `update()` logic from Story 1.3 to merge the JSON `data` payload.

### Completion Notes
- The story is ready to be showcased and code reviewed. All ATDD tests passing successfully!

---

## Story Completion Status

**Status:** `ready-for-review`
**Note:** Story 1.4 implémentée avec succès (Backend API, Tests ATDD validés, Hooks React Query et UI ajoutée au panel). En attente de revue.

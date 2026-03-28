# Story 1.3 — Antécédents Médicaux (FHIR Condition)

---

## Story Header

**Story ID:** 1.3  
**Story Key:** `1-3-antecedents-medicaux`  
**Epic:** Epic 1 — Fondations Patient & Métadonnées Imagerie  
**Status:** `ready-for-dev`  
**Priority:** P1  
**Estimated Effort:** 6–8h  
**Date Created:** 2026-03-17  
**Project:** DMI-MP  

---

## Story Requirements

### User Story

```
En tant que médecin,
Je veux pouvoir consulter et enregistrer les antécédents médicaux (pathologies, chirurgies) de mes patients,
Afin d'avoir une vision globale de leur état de santé et d'éviter les contre-indications lors des prescriptions.
```

### Valeur Métier

La gestion des antécédents est la "colonne vertébrale" de la sécurité clinique. Sans elle, l'Agent Vigilance ne peut pas détecter les interactions complexes.
- **Sécurité** : Évite les prescriptions dangereuses.
- **Interopérabilité** : Utilisation du standard HL7 FHIR Condition R4.
- **Légalité** : Audit log ATNA sur chaque ajout/modification.

---

## Acceptance Criteria (BDD)

### AC1 — Consultation des antécédents
**Given** un patient sélectionné (UUID présent)  
**When** je consulte son dossier  
**Then** je vois la liste de ses antécédents  
**And** chaque ligne affiche : Libellé (CIM-11), Statut clinique (Actif/Résolu), Date de diagnostic  
**And** la liste est triée par date (plus récent en premier)  

### AC2 — Ajout d'un nouvel antécédent
**Given** un patient sélectionné  
**When** je clique sur "Ajouter un antécédent"  
**And** je saisis un libellé et un statut  
**Then** une ressource `Condition` est créée via `POST /api/fhir/Condition/`  
**And** le payload contient : `subject.reference: "Patient/{uuid}"`, `clinicalStatus`, `verificationStatus: "confirmed"`, `code`  

### AC3 — Mise à jour du statut (Clôture)
**Given** un antécédent marqué "active"  
**When** je clique sur "Marquer comme résolu"  
**Then** le `clinicalStatus` devient "resolved"  
**And** un champ `abatementDateTime` est renseigné avec la date du jour  

### AC4 — Traçabilité & Audit (ATNA)
**Given** toute modification de la table `fhir_conditions`  
**When** l'action `save()` est déclenchée (via Signal Django)  
**Then** une entrée est créée dans `fhir_audit_logs` avec l'UID de l'acteur et le snapshot des données  

---

## Developer Context

### Technical Guardrails (Architecture Compliance)
- **Modèle** : Utiliser `FhirCondition` dans `backend/apps/fhir/models.py`.
- **Database** : Le champ `data` (JSONB) doit stocker la ressource FHIR complète.
- **Backend API** : Utiliser `FhirConditionViewSet` (déjà existant). S'assurer que le filtrage par `?patient={uuid}` fonctionne.
- **Audit Logging** : Le mécanisme de signal `post_save` doit être vérifié pour `FhirCondition` (voir `backend/apps/audit/signals.py` si implémenté, sinon s'inspirer de `FhirPatient`).

### UI/UX Implementation Details
- **Emplacement** : Panel latéral gauche du dossier patient (Dossier Panel).
- **Style** : Utiliser `shadcn/ui` components (`Table`, `Badge`, `Button`).
- **Quick-Add** : Champ texte simple avec dropdown de sélection de statut. Pas besoin de recherche CIM-11 complexe en V1 (texte libre autorisé dans `code.text`).

### Bibliothèques & Patterns
- **React Query** : Utiliser un hook `useConditions(patientId)` pour le fetch.
- **Zustand** : Pas strictement nécessaire ici sauf si l'agent Scribe doit interagir avec ce panel.

---

## Previous Story Intelligence (Learnings from 1.2)
- **Tests** : Story 1.2 a montré l'importance de tester le contenu du champ JSONB après création (`test_api_patients.py`).
- **Patterns** : L'utilisation de `UUIDField` comme DP pour `FhirResource` est la norme. Ne pas essayer d'utiliser des IDs entiers.

---

## Latest Tech Information
- **FHIR R4 Condition** : Le `clinicalStatus` doit obligatoirement être un `CodeableConcept` pointant vers `http://terminology.hl7.org/CodeSystem/condition-clinical`.
- **Statuts valides** : `active`, `recurrence`, `relapse`, `inactive`, `remission`, `resolved`.

---

## Project Context Reference
- **Architecture** : `d:\Ibtigha\DMI\dev1\DMI\_bmad-output\planning-artifacts\architecture.md`
- **UX Specs** : `d:\Ibtigha\DMI\dev1\DMI\_bmad-output\planning-artifacts\ux-design-specification.md`

---

---

## Tasks/Subtasks

### Task 1: Backend Implementation & Verification
- [x] [P0] Verify `FhirCondition` model and `AuditLog` signal trigger
- [x] [P0] Test/Check `FhirConditionViewSet` filtering by `?patient={uuid}`
- [x] [P1] Implement `clinicalStatus` update logic if specific validation is needed

### Task 2: Frontend Data Layer
- [x] [P0] Create `useConditions` hook using React Query
- [x] [P1] Implement `useCreateCondition` and `useUpdateCondition` mutations

### Task 3: Frontend UI Components
- [x] [P0] Build `ConditionsPanel` (Container) and `ConditionList` (Table)
- [x] [P1] Build `AddConditionForm` using `shadcn/ui` (Dialog/Form)
- [x] [P1] Implement status badge color logic (`active`=blue, `resolved`=gray)

### Task 4: Integration & ATDD Validation
- [x] [P0] Integrate `ConditionsPanel` into the Patient Dashboard sidebar
- [ ] [P0] Run API ATDD tests and fix implementation until Green
- [ ] [P0] Run E2E ATDD tests and fix implementation until Green
- [ ] [P2] Verify audit logs are correctly populated for Condition actions

---

## Dev Agent Record

### Implementation Plan
- Implémentation du filtrage par patient dans `FhirConditionViewSet`.
- Sécurisation de la création de `Condition` via `FhirConditionSerializer` : extraction auto du patient depuis le payload FHIR (`subject.reference`).
- Création de la couche data frontend : hooks React Query (`useConditions`, `useCreateCondition`, `useUpdateCondition`).
- Intégration dans la barre latérale du Patient Dashboard pour une vue "Dossier 360".
- Design du `ConditionList` et `AddConditionModal` en accord avec l'esthétique premium (framer-motion, micro-interactions).

### Debug Log
- 

### Completion Notes
- 

---

## File List
- 

---

## Change Log
- 

---

## Story Completion Status

**Status:** `in-progress`
**Note:** Analyse complète effectuée. L'infrastructure backend est en place, focus sur l'intégration UI et la conformité du payload FHIR.

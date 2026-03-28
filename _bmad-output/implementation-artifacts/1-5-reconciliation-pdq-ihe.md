# Story 1.5 — Réconciliation d'Identité via IHE PDQ (Simulé)

---

## Story Header

**Story ID:** 1.5  
**Story Key:** `1-5-reconciliation-pdq-ihe`  
**Epic:** Epic 1 — Fondations Patient & Métadonnées Imagerie  
**Status:** `ready-for-dev`  
**Priority:** P1  
**Estimated Effort:** 4–6h  
**Project:** DMI-MP  

---

## Story Requirements

### User Story

```text
En tant que médecin ou secrétaire,
Je veux pouvoir vérifier l'identité démographique d'un patient via une recherche IHE PDQ (Patient Demographics Query),
Afin de réconcilier ou d'importer les données officielles du patient (FR4) avant de créer son dossier médical local.
```

### Valeur Métier

L'interopérabilité est au cœur du produit. Intégrer un flux IHE PDQ permet d'éviter les doublons de dossiers patients et de se brancher sur un serveur d'identité maître (Master Patient Index - MPI), garantissant l'identitovigilance (INS).

---

## Acceptance Criteria (BDD)

### AC1 — Recherche Démographique (PDQ)
**Given** que je suis sur l'interface d'ajout ou de recherche d'un patient  
**When** je saisis un nom, un prénom ou une date de naissance et que je lance la recherche "PDQ"  
**Then** le système interroge le backend (service PDQ simulé ou réel)  
**And** m'affiche la liste des patients correspondants provenant du référentiel externe.

### AC2 — Réconciliation et Import (Create from PDQ)
**Given** une liste de résultats provenant du serveur PDQ  
**When** je sélectionne un patient dans cette liste  
**Then** ses données démographiques (Nom, Prénom, Date de naissance, Sexe, Identifiant National) pré-remplissent le formulaire de création de dossier  
**And** si le patient existe déjà localement (basé sur l'identifiant), un avertissement de doublon est affiché.

### AC3 — Simulation du Serveur PDQ (Backend)
**Given** un appel à l'API de recherche PDQ  
**When** le backend traite la requête  
**Then** il interroge un mock local ou un service distant simulant un profil IHE ITI-78 (PDQm - Patient Demographics Query for Mobile basé sur FHIR)  
**And** retourne les résultats au format FHIR `Patient`.

### AC4 — Traçabilité (ATNA)
**Given** une requête PDQ sortante  
**Then** une entrée est générée automatiquement dans `fhir_audit_logs` précisant la nature de la requête d'identitovigilance.

---

## Developer Context

### Technical Guardrails (Architecture Compliance)
- **Backend API** : Créer un endpoint dédié ou une action (ex: `@action(detail=False)`) sur le `FhirPatientViewSet` pour gérer l'interrogation PDQm (ex: `/api/fhir/Patient/pdq_search/`).
- **Standard** : Utiliser le format FHIR pour la requête et la réponse (PDQm est le profil IHE moderne basé sur FHIR). La réponse doit être un `Bundle` de ressources `Patient`.
- **Mocking** : Pour le MVP, implémenter un service qui simule la réponse (un dictionnaire Python ou un fichier JSON statique contenant 3-4 patients fictifs).

### UI/UX Implementation Details
- **Composants** : Ajouter un onglet ou un bouton "Recherche Globale (PDQ)" à côté de la recherche locale actuelle.
- **Formulaire** : Le composant modal de création de patient (`CreatePatientModal.tsx`) doit pouvoir être initialisé avec les données importées depuis cette recherche.

---

## Tasks/Subtasks

### Task 1: Backend API & Service PDQm
- [x] [P0] Implémenter un service Python `pdqm_service.py` capable de simuler (mock) une recherche démographique et de renvoyer un `Bundle` FHIR.
- [x] [P0] Ajouter l'endpoint API `/api/fhir/Patient/pdq_search/` dans Django REST Framework appelant ce service.
- [x] [P1] S'assurer de la journalisation (AuditLog) de cette transaction entrante/sortante.
- [x] [P0] Écrire les tests ATDD validant la recherche mockée et la structure du Bundle.

### Task 2: Frontend Data Layer
- [x] [P0] Créer la fonction API `searchPatientPDQ` dans `frontend/src/services/api/fhir.ts`.
- [x] [P0] Créer le hook React Query `useSearchPDQ` dans `frontend/src/hooks/usePatients.ts`.

### Task 3: Frontend UI Components
- [x] [P1] Intégrer un module de recherche externe (PDQ) dans la vue de liste des patients (ex: `PDQSearchModal.tsx`).
- [x] [P1] Permettre le transfert des données sélectionnées vers `CreatePatientModal.tsx` pour ingestion dans la base locale.

---

## Dev Agent Record

### Implementation Plan
- Implemented `PDQmService` to mock IHE MPI responses with dummy data based on `name`, `family`, `given` parameters.
- Added `@action` `pdqm_search` on `FhirPatientViewSet` to expose the search and log the ATNA AuditLog.
- Created `searchPatientPDQ` inside `fhir.ts` and `useSearchPDQ` in `usePatients.ts`.
- Developed `PDQSearchModal.tsx` and wired it up via `App.tsx` and `PatientList.tsx` to pass the results to `CreatePatientModal.tsx`.

### Debug Log
- Corrected imports for `AuditLog` from `apps.fhir.models` to `apps.audit.models`.
- Corrected AuditLog properties (`action` to `action_type`, `payload` inside `metadata`).

### Completion Notes
- All acceptance criteria are met, and ATDD tests have passed.
- PDQ search integration is functional. Backend relies on mock for MVP.

---

## Story Completion Status

**Status:** `done`
**Note:** Développement et Code Review terminés.

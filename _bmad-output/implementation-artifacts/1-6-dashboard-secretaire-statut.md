# Story 1.6 — Dashboard Secrétaire & Statut de Consultation (File d'Attente)

---

## Story Header

**Story ID:** 1.6  
**Story Key:** `1-6-dashboard-secretaire-statut`  
**Epic:** Epic 1 — Fondations Patient & Métadonnées Imagerie  
**Status:** `ready-for-dev`  
**Priority:** P2  
**Estimated Effort:** 3-4h  
**Project:** DMI-MP  

---

## Story Requirements

### User Story

```text
En tant que personnel administratif (secrétaire),
Je veux visualiser l'état d'avancement de la consultation d'un patient (En attente, En cours, Clôturé) dans une file d'attente/dashboard,
Afin de gérer efficacement le flux des patients dans la clinique et d'informer les patients de leur temps d'attente.
```

### Valeur Métier (FR5)

La gestion du flux patient est cruciale. En permettant d'associer un statut de consultation (basé sur la ressource FHIR `Encounter`), le système devient l'outil central pour la secrétaire qui orchestre les entrées et sorties du cabinet médical.

---

## Acceptance Criteria (BDD)

### AC1 — Visibilité du Dashboard
**Given** un utilisateur avec un accès système (médecin ou secrétaire)
**When** je me rends sur le panneau de la file d'attente (Dashboard/Liste d'admissions)
**Then** je vois la liste des patients programmés ou arrivés aujourd'hui avec leur statut de rendez-vous.

### AC2 — Changement de Statut (Encounter Management)
**Given** un patient admis (En attente / `arrived`)
**When** la consultation démarre (action du médecin)
**Then** le statut passe à "En cours" (`in-progress`)
**And** au moment de finaliser le rapport, il passe à "Clôturé" (`finished`).

### AC3 — Modélisation FHIR (`Encounter`)
**Given** la sauvegarde de ces statuts
**Then** le backend utilise la ressource FHIR `Encounter` 
**And** expose des points de terminaison pour lister, créer et filtrer les consultations du jour.

---

## Developer Context

### Technical Guardrails (Architecture Compliance)
- **Backend API** : Créer le modèle `FhirEncounter` dérivé de la hiérarchie existante, ou un ViewSet dédié (ex: `/api/fhir/Encounter/`).
- **Standard** : Utiliser les statuts standards FHIR: `planned`, `arrived`, `in-progress`, `finished`, `cancelled`.
- **Frontend** : Créer un composant spécifique ou une vue `QueueDashboard.tsx` rafraîchie avec React Query. Le polling (intervalle régulier) ou le rafraîchissement manuel suffisent pour le MVP (pas besoin de websockets stricts pour cette première version).

---

## Tasks/Subtasks

### Task 1: Backend Model & API
- [x] [P0] Ajouter le modèle `FhirEncounter` et son serializer.
- [x] [P0] Créer le `FhirEncounterViewSet` avec les capacités de filtrage (par date, statut, patient).
- [x] [P1] Écrire les tests backend ATDD validant la création et la modification de statut de l'Encounter.

### Task 2: Frontend Data Layer
- [x] [P0] Ajouter le typage `FhirEncounter` côté TypeScript (`frontend/src/types/fhir.ts`).
- [x] [P0] Implémenter les méthodes correspondantes dans `services/api/fhir.ts` et les hooks React Query (`useEncounters`).

### Task 3: Frontend UI Components
- [x] [P0] Créer un Dashboard "File d'attente" ou onglet "Consultations" (ex: `QueueDashboard.tsx`).
- [x] [P0] Permettre l'ajout d'un patient existant dans la file (Création d'Encounter).
- [x] [P0] Ajouter des badges statut interactifs pour avancer l'état de la consultation.

---

## Dev Agent Record

### Implementation Plan
1. Backend: Créé FhirEncounter lié par référence Patient, ajouté le serializer validant FHIR Encounter, et ViewSet avec filtres data__status.
2. Backend Tests: Ajouté fichier `test_encounters.py` vérifiant AC2 et AC3 en ATDD (tests API).
3. Frontend Data: Ajouté Encounter types, et 3 requêtes FHIR API (Get, Create, Update status) combinés avec React Query.
4. Frontend UI: Remplacé la home view par `QueueDashboard.tsx` affichant cartes statistiques et liste de patients, avec un `AddEncounterModal.tsx` pour l'ajout.

### Debug Log
- Rencontré erreur 400 (Bad Request) lors du POST Encounter car le sérialiseur exigeait le champ `patient` (`ForeignKey`). Corrigé en ajoutant `extra_kwargs = {'patient': {'required': False}}` au Serializer.

### Completion Notes
Story 1.6 implémentée selon les specs. La File d'attente gère correctement les statuts FHIR (planned, arrived, in-progress, finished) et s'intègre au process existant.

### File List
- `backend/apps/fhir/models.py`
- `backend/apps/fhir/serializers.py`
- `backend/apps/fhir/views.py`
- `backend/apps/fhir/urls.py`
- `backend/tests/fhir/test_encounters.py`
- `frontend/src/types/fhir.ts`
- `frontend/src/services/api/fhir.ts`
- `frontend/src/hooks/useEncounters.ts`
- `frontend/src/features/encounter/components/AddEncounterModal.tsx`
- `frontend/src/features/encounter/components/QueueDashboard.tsx`
- `frontend/src/App.tsx`

---

## Story Completion Status

**Status:** `review`
**Note:** Développement terminé. En attente de revue BMAD.

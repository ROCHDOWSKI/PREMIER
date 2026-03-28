---
story_id: 4.2
title: Interface de Validation de Facturation
epic: Epic 4 - Facturation Automatisée et Agent Administratif
status: ready-for-dev
created_at: 2026-03-25
---

# Story 4.2: Interface de Validation de Facturation

Status: in-progress

## Story

As a médecin,
I want valider ou corriger la cotation proposée,
so that je garantisse la justesse comptable de mon acte (FR19).

## Acceptance Criteria

1. **Given** les propositions de cotation de l'Agent Administratif affichées dans l'onglet Facturation
2. **When** le médecin sélectionne, valide ou modifie manuellement le code d'acte et/ou le montant
3. **Then** une ressource FHIR `ChargeItem` (ou `Invoice`) est créée statuant le dû
4. **And** le statut de la facturation pour cette consultation passe à "Validé".

## Tasks / Subtasks

- [ ] Task 1: Implémentation Backend (API FHIR pour la Facturation)
  - [ ] Évaluer si on utilise l'application `apps/fhir/` ou `apps/billing/` (créée en 4.1) pour stocker le modèle `FhirChargeItem`/`FhirInvoice`.
  - [ ] Ajouter le modèle `FhirChargeItem` (JSONB) dans `models.py` si non existant.
  - [ ] Créer le serializer et la vue ViewSet associée (ex: `POST /api/fhir/ChargeItem/`).
  - [ ] S'assurer que les événements déclenchent l'Audit ATNA (Signals).

- [ ] Task 2: Implémentation Frontend (UI de Validation)
  - [ ] Dans l'onglet *Facturation* (créé lors de la story 4.1), ajouter des champs modifiables pour le code acte et le montant tarifaire.
  - [ ] Ajouter un bouton "Valider la Cotation"
  - [ ] Connecter le bouton à l'API via React Query pour créer la ressource FHIR.
  - [ ] Gérer les états de chargement (loading) et les erreurs potentielles.

- [ ] Task 3: Tests & Vérifications
  - [ ] Écrire un test unitaire (Pytest) pour le nouvel endpoint de création de facture.
  - [ ] Ajouter un test E2E (Playwright) vérifiant la sélection et la validation d'une cotation.

## Dev Notes

**Business Logic & FHIR Mapping:**
- Le but est de figer la suggestion de l'IA (Story 4.1) dans une ressource finale comptable.
- FHIR `ChargeItem` est approprié pour un service facturable (ex: CS, APC) avec une référence vers le `Patient` et l'`Encounter`.

**Technical Requirements:**
- **Backend (Django/DRF)**: Création d'un CRUD standard avec validation `resourceType` = 'ChargeItem'. Les id doivent être des UUID.
- **Frontend (React)**: Axios `apiClient` et hook Mutation avec `@tanstack/react-query`.

### Project Structure Notes

- Alignment with unified project structure:
  - Backend endpoints FHIR standard (`/api/fhir/...`).
  - Frontend components under `src/features/billing/` ou `src/features/admin/`.

### References

- Architecture DRF JSONB: [Source: _bmad-output/planning-artifacts/architecture.md#Data Architecture]
- Epic 4 Context: [Source: _bmad-output/planning-artifacts/epics.md#Epic 4: Facturation Automatisée et Agent Administratif]

## Dev Agent Record

### Agent Model Used

Antigravity

### Debug Log References

N/A

### Completion Notes List

N/A

### File List

N/A

---
story_id: 4.1
title: Déduction Intelligente de la Cotation
epic: Epic 4 - Facturation Automatisée et Agent Administratif
status: ready-for-dev
created_at: 2026-03-21
---

# Story 4.1: Déduction Intelligente de la Cotation

## 1. Story Foundation

**User Story Statement:**
> As a secrétaire ou médecin,
> I want que le système déduise les codes actes selon la complexité du SOAP,
> So that j'évite de chercher manuellement la cotation dans les grilles tarifaires de la CNAM (FR18).

**Acceptance Criteria (BDD):**
- **Given** un SOAP validé et signé (ex: objet `ClinicalImpression` complété)
- **When** je passe à l'onglet "Facturation"
- **Then** l'Agent Administratif (via le backend) propose des codes de cotation (ex: CS, APC) avec la justification textuelle de ces choix.

## 2. Developer Context & Guardrails

**Business Logic & FHIR Mapping:**
- Pour la facturation, FHIR propose les ressources `ChargeItem` ou `Invoice`. Dans cette étape de *proposition*, l'Agent IA doit renvoyer une structure transitoire (ex: liste de suggestions de cotation) ou créer des `ChargeItem` en statut `planned` ou `entered-in-error` jusqu'à validation.
- Le prompt LLM (Agent Administratif) doit analyser les requêtes FHIR liées à la rencontre (SOAP Note) pour déduire la cotation (ex: CS = Consultation Standard, APC = Avis Ponctuel Consultant, etc.).

**Technical Requirements:**
1. **Frontend (React/Vite):**
   - Création de l'onglet "Facturation" dans la vue de l'`Encounter` / Consultation.
   - Composant UI affichant les codes suggérés avec leurs justifications (ex: "Cotation CS proposée car aucun acte technique n'a été décrit").
2. **Backend (Django/DRF):**
   - Nouveau endpoint API (ex: `POST /api/billing/suggest-cotation/`) déclenchant de manière asynchrone (ou synchrone si très rapide) l'inférence LLM pour déduire les codes à partir du SOAP de l'Encounter.
3. **Integration IA (Celery/LLM):**
   - Le prompt de "l'Agent Administratif" (simulé ou réel) qui lit le compte rendu et renvoie le tableau JSON des actes tarifaires conseillés.

## 3. Architecture Compliance
- Utilisation de **React Query** côté FR pour fetched les suggestions de facturation.
- Endpoints protégés par le **RBAC** (is_doctor ou is_staff).
- Utilisation de la structure de base existante (Axios configuré).

## 4. Testing Requirements
- **API Tests (Pytest)** : Valider que l'appel de suggestion retourne un JSON valide avec codes et justifications.
- **Mocking UI** : Les requêtes vers l'IA doivent être simulées dans la suite UI pour l'instant (Playwright Mocking) jusqu'à dépendance réelle fixée.

## 5. Project Context Reference
- **Epic**: Epic 4
- **Dependencies**: Requiert que le SOAP (Epic 2) soit accessible dans le mock ou l'API pour extraire le texte clinique.

---
story_id: 5.1
story_key: 5-1-generation-du-resume-de-plan-daction-patient
epic_num: 5
epic_title: Suivi Patient et Communication Asynchrone
status: ready-for-dev
---

# Story 5.1: Génération du Résumé de Plan d'Action Patient

## 📖 Story Foundation

**User Story:**
As a patient,
I want recevoir une synthèse simple de ce que je dois faire,
So that je ne me base pas uniquement sur des notes médicales complexes (FR22).

**Acceptance Criteria:**
- [ ] **Given** un plan médical (SOAP) rédigé
- [ ] **When** la consultation est clôturée
- [ ] **Then** un résumé simple est généré automatiquement (simplifié par LLM pour vulgarisation).

**Business Context & Value:**
Le patient ne comprend pas toujours le jargon médical contenu dans le document SOAP. Fournir un "Action Plan" simplifié (ce qu'il doit faire, prendre, ou comment agir) améliore l'observance thérapeutique et la relation médecin-patient.

## Tasks/Subtasks

- [x] Task 1: Backend API for Summary Generation (Mocked LLM)
  - [x] Subtask 1.1: Add a custom action `generate-summary` to the `EncounterViewSet` (or create a specific view) that accepts a POST request.
  - [x] Subtask 1.2: Implement the mocked asynchronous summarization logic. Since Celery is not explicitly configured yet, implement a dummy summary payload attached as an extension to the Encounter or returned directly.
  - [x] Subtask 1.3: Update Encounter resource with the summary data and save it.
- [x] Task 2: Frontend Integration
  - [x] Subtask 2.1: Add an API method in `frontend/src/services/api/fhir.ts` to call `generate-summary`.
  - [x] Subtask 2.2: Add a button "Générer Résumé Patient" in the consultation view (or tie it automatically to consultation completion).
  - [x] Subtask 2.3: Display the generated summary in the UI (e.g. within an Alert or a specific modal).

## Dev Agent Record
**Debug Log:**
**Completion Notes:**

## File List

## Change Log

## 🧠 Developer Context & Guardrails

### Technical Requirements
- Construire un Endpoint API `/api/fhir/ClinicalImpression/{id}/generate-summary/` (ou l'intégrer automatiquement lors de la clôture `Encounter`/`ClinicalImpression`).
- Ce résumé doit être stocké, soit en tant que champ texte dans la note associée, soit dans une ressource dédiée (ex: `DocumentReference` ou `Communication`).
- L'appel au modèle LLM (Ollama/Mock) doit s'effectuer de manière asynchrone (tâche Celery) afin de ne pas bloquer la clôture du dossier.

### Architecture Compliance
**DOIT SUIVRE Strictement l'architecture :**
- **LLM asynchrone :** L'appel LLM doit s'exécuter via **Celery**. Ne pas instancier d'appel bloquant synchrone dans la vue DRF.
- **Mock MVP :** Si l'infrastructure Ollama/Celery n'est pas encore déployée, utiliser un délai `asyncio.sleep` (mock) + une réponse asynchrone pour simuler le comportement du worker.
- **Rôle RBAC :** L'action doit vérifier que l'utilisateur est `is_doctor`. L'accès patient s'effectuera dans une future story.
- **PII Scrubbing :** Aucune donnée patient (Nom, Prénom, Age) n'est nécessaire pour générer un résumé de traitement. Anonymiser.

### Library & Framework Requirements
- Backend: Django 5.2 LTS, DRF, Celery 5.6.2 (optionnel pour mock).
- Transport temps réel (Optionnel pour cette story, mais fortement conseillé si affichage avant envoi).

### File Structure Requirements
- `apps/agents/admin_agent/tasks.py` ou `apps/agents/scribe/tasks.py` pour la tâche Celery de résumé.
- `apps/fhir/views.py` pour le déclencheur (Clôture consultation).
- Frontend (si UI existante) : Notification ou badge que le résumé a été généré.

## 🔮 Previous Story Intelligence
*(Issues des epics précédents)*
- L'epic 2/3 a mis en place la structure du SOAP. Le bloc d'entrée (input du modèle) sera spécifiquement le "Plan" du SOAP et la liste des "MedicationRequest". L'Agent doit ignorer l'Analyse (A) et l'Objectif (O) afin de ne pas perturber le patient.

## 🛠️ Status Update
L'architecture de contexte est préparée. Le développeur (dev-story agent) peut désormais planifier puis implémenter le composant.

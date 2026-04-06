---
epic: 5
story: 2
title: Notification Multi-Canal Sécurisée
status: review
---

# Story 5.2: Notification Multi-Canal Sécurisée

## User Story
**As a** système,
**I want** envoyer via SMS ou email un lien d'accès sécurisé,
**So that** le patient puisse récupérer ses documents sans créer de compte complexe (FR23).

## Acceptance Criteria
- [x] **Given** la clôture et génération des PDF (ou la validation du résumé patient)
- [x] **When** les coordonnées patient sont enregistrées
- [x] **Then** un lien éphémère à usage unique (Magic Link ou token OTP) lui est transféré (mocké via console ou service d'email passif / mock notification API).

---

## 🛠️ Developer Context & Guardrails

### 1. Technical Requirements
- Créer un point de terminaison API (ex: `/api/fhir/Encounter/{id}/send-notification/`) pour déclencher l'envoi.
- Générer un jeton/token de sécurité aléatoire (mock) qui simule le "Magic Link".
- Ne pas envoyer de vrai SMS pour le moment (MVP). Logguer l'action dans la console Python / Django logs pour vérifier le bon comportement.
- Côté Frontend : Ajouter un bouton "Envoyer au patient (SMS/Email)" dans le composant `SuiviPatientTab` (apparu à la story 5.1).

### 2. Architecture Compliance
- Le backend doit utiliser Django REST Framework.
- Le mock de notification peut renvoyer un statut 200 HTTP_OK avec le contenu du message qui "aurait" été envoyé.
- **FHIR** : L'ID patient (`Patient`) ou sa ressource doit être utilisé pour récupérer le "Telecom" (téléphone). S'il n'existe pas, simuler l'envoi sur un numéro par défaut.

### 3. File Structure Requirements
- **Backend** : `backend/apps/fhir/views.py` (ajouter `@action(detail=True)` sur `FhirEncounterViewSet` ou `FhirPatientViewSet`).
- **Frontend** :
  - `frontend/src/services/api/fhir.ts` (ajouter `sendPatientNotification(encounterId)`)
  - `frontend/src/features/patient/components/SuiviPatientTab.tsx` (intégrer l'UI post-approbation)

### 4. Previous Story Intelligence (Story 5.1)
- L'onglet `SuiviPatientTab` possède déjà l'état "Approuvé et enregistré". Le bouton d'envoi de notification doit s'afficher dans cet état précis (ou à la suite).
- La Story 5.1 a mis en évidence l'importance de faire passer l'interface en mode "graceful fallback" avec des IDs de mock (`mock-encounter-id`). Veiller à ce que la notification supporte aussi le mock.

### 5. Testing Requirements
- Validation manuelle HTTP 200 via le Swagger ou UI.
- Le bouton doit fournir un feedback visuel immédiat (Toast ou alerte "Envoyé avec succès").

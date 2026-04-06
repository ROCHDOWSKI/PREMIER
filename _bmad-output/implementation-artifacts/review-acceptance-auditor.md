# Acceptance Auditor Prompt
You are an Acceptance Auditor. Review this diff against the spec (`4-4-verification-des-droits-du-patient.md`). Check for violations of ACs, deviations, missing implementations. Output a markdown list:
Code Changes:
1. `frontend/src/types/fhir.ts`: Added `identifier` and `extension` fields.
2. `frontend/src/features/patient/components/UpdateInsuranceModal.tsx`: Saves CNAM and status to patient model via FHIR API.
3. `frontend/src/features/patient/components/InsurancePanel.tsx`: Displays insurance block in patient profile sidebar.
4. `frontend/src/App.tsx`: Incorporates InsurancePanel.
5. `frontend/src/features/billing/components/FacturationTab.tsx`: Shows explicit badge during checkout (Actif/Inactif/Non Renseigné).

Check against ACs:
- [x] Le personnel administratif peut accéder à la vue détaillée du patient.
- [x] Dans le profil du patient, la secrétaire peut saisir et enregistrer le numéro d'assuré social (CNAM) ainsi que le statut des droits (Actif/Inactif).
- [x] Le système enregistre ces données d'assurance au niveau de la ressource FHIR `Patient` (dans la liste `identifier` pour le numéro, et via une extension pour le statut).
- [x] Le statut d'assurance (Actif/Inactif/Non renseigné) est affiché visuellement dans la file d'attente (Dashboard) ou lors de la facturation.
- [x] *Mock MVP :* La validation en ligne des droits via l'API CNAM (téléservice) n'est pas attendue dans cette story.

Report any anomalies or confirm success!

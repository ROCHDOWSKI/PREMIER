# Story 4.4: Vérification des Droits du Patient

## 📖 Story Foundation
**Epic:** 4 - Facturation Automatisée et Agent Administratif
**Story ID:** 4.4
**Status:** review
**Story Key:** 4-4-verification-des-droits-du-patient

### User Story
As a secrétaire,
I want renseigner un statut de couverture d'assurance (numéro d'assuré CNAM),
So that la pré-qualification du remboursement soit correcte (FR21).

### Acceptance Criteria
- [x] Le personnel administratif peut accéder à la vue détaillée du patient.
- [x] Dans le profil du patient, la secrétaire peut saisir et enregistrer le numéro d'assuré social (CNAM) ainsi que le statut des droits (Actif/Inactif).
- [x] Le système enregistre ces données d'assurance au niveau de la ressource FHIR `Patient` (dans la liste `identifier` pour le numéro, et via une extension pour le statut).
- [x] Le statut d'assurance (Actif/Inactif/Non renseigné) est affiché visuellement dans la file d'attente (Dashboard) ou lors de la facturation.
- [x] *Mock MVP :* La validation en ligne des droits via l'API CNAM (téléservice) n'est pas attendue dans cette story. Une simple déclaration manuelle (statut stocké) suffit pour notre V1 FR21.

---

## 🏗️ Developer Master Guide

### Technical Requirements
1. **Implémentation Backend (Modèle Patient FHIR) :** 
   - Exploiter la ressource `FhirPatient`.
   - Le numéro CNAM devra être ajouté dans le tableau `identifier` du JSON, par exemple avec la structure FHIR : `{"system": "urn:oid:cnam-tunisie", "value": "123456789"}`.
   - Le statut d'assurance (vérité manuelle) pourra être stocké via une extension (ex. `extension: [{"url": "http://dmi.tn/insurance-status", "valueBoolean": true}]`).
   - L'API PATCH/PUT existante de `FhirPatientViewSet` doit déjà supporter la mise à jour complète de ce document JSON. Il n'est en principe pas utile de créer une nouvelle table/modèle relationnel pour l'instant afin de respecter le pattern "FHIR natif" (NFR9).

2. **Interface Frontend (Vue Secrétaire) :**
   - Créer un composant ou ajouter une section d'éligibilité / Assurance dans la page de profil patient (`PatientDetail.tsx` ou similaire).
   - Une modale `UpdateInsuranceModal.tsx` structurée à l'image des modales d'ajouts (ex: `AddAllergyModal`).
   - Permettre la liaison API pour envoyer le PUT/PATCH du patient complet ou partiel.

3. **Intégration Dashboard & Facturation :**
   - Transmettre ou lire cet état actif/inactif pour le rendre visible, facilitant le travail de la facturation. Afficher par exemple un "Badge Vert : Droits Actifs" dans le `FacturationTab` s'il détecte le bon booléen d'assurance sur l'objet Patient.

### Architecture Compliance
- Suivre les conventions existantes du projet (React TypeScript pour le front, Tailwind pour le style).
- Le backend Django n'a normalement besoin d'aucun changement si l'update JSONB est correctement agnostique et que le serializer DRF du patient est permissif pour les nested fields (il faut s'en assurer ou le patcher le cas échéant).

### File Structure Requirements
- `frontend/src/features/patient/components/UpdateInsuranceModal.tsx` *(Nouveau)*
- `frontend/src/features/patient/components/PatientProfile.tsx` (ou composant d'affichage similaire) *(Modification)*
- `frontend/src/features/billing/components/FacturationTab.tsx` *(Modification pour intégrer l'affichage de l'assurance)*
- `backend/apps/fhir/tests/test_patient.py` *(S'assurer que l'update de champs personnalisés ou modifiers JSON persistés fonctionnent)*

### Previous Story Intelligence
- Lors des implémentations précédentes de l'Epic 4 (Cotation, Feuille de soins PDF), nous avons interagi avec un Mock `encounterId = "mock-encounter-id"` qui causait des erreurs d'API (`ProgrammingError` / 400 Bad Request) si le contexte parent n'était pas bien attaché. ASSUREZ-VOUS de bien transmettre le vrai patient (avec l'ID UUID réel de PostgreSQL) lors des updates via l'API, ne pas envoyer de mocks constants !
- L'API frontend utilise Axios avec des services dédiés dans `frontend/src/services/api/`. Mettre à jour `fhirApi` si de nouvelles requêtes spécifiques sont nécessaires (ex. `updatePatientCoverage`).

---

## 📝 Project Context Reference
Cette story permet d'achever l'Epic 4. La préparation des données d'assurance au niveau profil patient est un prérequis structurel.
Elle est issue des requirements FR21 du PRD initial.

---

## ✅ Story Completion Status
La story a été implémentée avec succès.
- L'interface \`UpdateInsuranceModal\` permet d'éditer le numéro CNAM et de basculer l'activation des droits.
- Le \`InsurancePanel\` est ajouté au Dashboard (côté patient) pour une vue claire de la couverture.
- L'onglet \`FacturationTab\` affiche explicitement un badge Actif/Inactif/Non renseigné en haut avant de procéder à la validation comptable.
- Le modèle Json de type Patient est mis à jour (\`identifier\` pour le numéro CNAM, \`extension\` pour le statut d'assurance).

# Code Review — Story 4.2: Facturation CNAM

**Date :** 2026-03-27 | **Reviewer :** Antigravity (BMAD Code Review)
**Mode :** full (avec spec)
**Fichiers revus :** 9 fichiers | **Layers :** Blind Hunter ✅ / Edge Case Hunter ✅ / Acceptance Auditor ✅

---

## 🔧 Patch (5 findings)

Issues corrigeables directement dans le code.

### P1 — `permission_classes` ouvert sur `FhirChargeItemViewSet`
- **Source :** blind+edge
- **Fichier :** `backend/apps/fhir/views.py` L100
- **Détail :** `permissions.AllowAny` permet à n'importe quel client non-authentifié de créer/modifier/supprimer des ChargeItems. Un acte de facturation est une donnée financière sensible.
- **Recommandation :** Ajouter `permissions.IsAuthenticated` (et RBAC selon Epic 6).

### P2 — `updateEncounterStatus` appelé dans le frontend mais non vérifié côté backend
- **Source :** edge+auditor
- **Fichier :** `FacturationTab.tsx` L65
- **Détail :** Le frontend appelle `fhirApi.updateEncounterStatus(encounterId, 'finished')` après validation. Si cette requête échoue (réseau, 404), la cotation est créée mais l'encounter n'est pas mis à jour → état incohérent. Pas de `try/catch` séparé.
- **Recommandation :** Envelopper dans un `try/catch` ou rendre l'opération atomique côté backend.

### P3 — `suggest_from_soap` ne normalise pas les accents
- **Source :** edge
- **Fichier :** `backend/apps/billing/cnam_data.py` L120-122
- **Détail :** Les mots-clés contiennent des accents (« césarienne », « hémorroïde ») mais le texte SOAP pourrait être saisi sans accents (« cesarienne »). La comparaison `.lower()` ne suffit pas.
- **Recommandation :** Utiliser `unicodedata.normalize('NFD', text)` + strip diacritiques pour la comparaison.

### P4 — Plusieurs suggestions identiques possibles
- **Source :** edge
- **Fichier :** `backend/apps/billing/cnam_data.py` L143-154
- **Détail :** Si le SOAP contient « fracture du col du fémur après césarienne », deux codes sont ajoutés. C'est le comportement attendu, mais le frontend ne gère pas le cas d'un code sélectionné par l'IA qui apparaît deux fois dans la liste de suggestions.
- **Recommandation :** Dédupliquer les suggestions par `code` avant de retourner.

### P5 — Lettres clés non exposées dans le picker frontend
- **Source :** auditor
- **Fichier :** `FacturationTab.tsx` L82-88
- **Détail :** Le picker filtre uniquement `consultations` et `actes_hospitalisation`. Les `lettres_cles` (KE, KC, D, Z, etc.) sont chargées mais ignorées dans le dropdown.
- **Recommandation :** Ajouter un troisième groupe « Lettres Clés » dans le picker si pertinent pour le workflow.

---

## ⏳ Defer (2 findings)

Problèmes préexistants non causés par ce changement.

### D1 — Pas de validation FHIR stricte sur le payload ChargeItem
- **Source :** blind
- **Détail :** Le `FhirChargeItemSerializer` accepte n'importe quel JSON dans `data`. Il n'y a pas de validation de la structure FHIR (champs obligatoires selon la spec R4).
- **Note :** Ce pattern est cohérent avec les autres serializers FHIR du projet (Patient, Encounter, etc.). À traiter dans un refactoring global.

### D2 — Pas de `post_delete` signal pour l'audit ChargeItem
- **Source :** blind
- **Détail :** `signals.py` ne gère que `post_save`. La suppression d'un ChargeItem ne génère pas de log d'audit.
- **Note :** Même problème sur toutes les autres ressources FHIR. Préexistant.

---

## Résumé

| Catégorie | Count |
|---|---|
| Patch | **5** |
| Defer | **2** |
| Rejected (bruit) | **3** |

## Prochaines étapes

- **Patch P1-P5** peuvent être traitées dans une passe d'implémentation de suivi.
- **P1 (permissions)** est la plus critique — à corriger avant toute mise en production.
- **P3 (accents)** est important pour l'UX francophone/arabophone tunisienne.
- **Defer D1-D2** sont notées pour une attention future (Epic 6 — RBAC & Audit).

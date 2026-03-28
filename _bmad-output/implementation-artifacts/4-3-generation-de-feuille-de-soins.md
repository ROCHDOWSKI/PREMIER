# Story 4.3: Génération de Feuille de Soins

## 📖 Story Foundation
**Epic:** 4 - Validation et Facturation
**Story ID:** 4.3
**Status:** done

### User Story
En tant que médecin ou secrétaire médicale,
Je veux pouvoir générer une feuille de soins au format PDF à partir d'une cotation validée,
Afin de la remettre au patient pour son remboursement par la CNAM ou son assurance.

### Acceptance Criteria
- [x] L'utilisateur peut générer et télécharger un fichier PDF pour un acte facturé.
- [x] Le PDF contient les informations du patient, de l'acte (selon la nomenclature CNAM), et le tarif payé.
- [x] L'accès au document PDF est sécurisé (authentification requise).
- [x] La génération du PDF déclenche un log d'audit ATNA (type "READ") pour assurer la traçabilité de cette donnée de santé (PHI) et financière.
- [x] Aucune dépendance système complexe (comme cairo/pango) ne doit casser le déploiement Docker.

---

## 🏗️ Developer Master Guide

### Technical Requirements
1. **Bibliothèque de génération PDF :** Utiliser `reportlab`. Ne pas utiliser WeasyPrint pour éviter les conflits liés aux dépendances C (pango/cairo) sur les images Docker minimalistes.
2. **Backend API :** Créer une nouvelle vue Django REST `ChargeItemPDFView` accessible via `/api/billing/charge-item/<uuid:pk>/pdf/`.
3. **Sécurité & Audit :** Protéger la vue avec `IsAuthenticated`. Enregistrer l'opération en tant que log d'audit ATNA (`AuditLog`) puisque la feuille de soin expose l'identité du patient et les détails de facturation. **Attention :** Ne pas utiliser `actor_id` directement comme entier car c'est un UUIDField dans `AuditLog`, utiliser plutôt les `metadata` pour stocker le `user_id` entier.
4. **Frontend :** Intégrer la méthode d'export dans `fhirApi` (fichier `fhir.ts`) avec le `responseType: 'blob'`. Mettre à jour `FacturationTab.tsx` pour inclure un bouton de téléchargement qui gère le Blob.

### Architecture Compliance
- **Modèle de données :** Utiliser `FhirChargeItem`.
- **Routage :** L'endpoint doit être géré dans `backend/apps/billing/urls.py`.
- **Tests :** Les tests doivent être ajoutés à `backend/tests/billing/test_api_facturation.py`. Ils doivent vérifier le code 403 (Unauthorized), le code 200 (Success, PDF Content-Type), la vérification du format (`%PDF-`), et l'enregistrement de l'audit.

### File Structure Requirements
- `backend/requirements.txt` (Ajout de reportlab)
- `backend/apps/billing/views.py` (Ajout de ChargeItemPDFView)
- `backend/apps/billing/urls.py` (Route de téléchargement)
- `frontend/src/services/api/fhir.ts` (API frontend Blob)
- `frontend/src/features/billing/components/FacturationTab.tsx` (UI de téléchargement)
- `backend/tests/billing/test_api_facturation.py` (Tests automatisés)

---

## 📝 Project Context Reference
Cette story s'inscrit dans la continuité de la Story 4.2 (Interface de validation de facturation avec nomenclature CNAM). Elle utilise le modèle `ChargeItem` créé précédemment et son contexte.

---

## ✅ Story Completion Status
La story a été implémentée avec succès. L'ensemble des tests Pytest passent à 100%. L'interface permet le téléchargement transparent du PDF en générant un Blob localement et ouvre la boîte de dialogue de téléchargement du navigateur.

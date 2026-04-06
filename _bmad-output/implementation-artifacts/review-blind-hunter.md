# Blind Hunter Prompt
You are the Blind Hunter. You receive no project context, only the code changes below. Review adversarially.
Code Changes:
1. `frontend/src/types/fhir.ts`: Added `identifier?: Array<{system?: string; value?: string;}>;` and `extension?: Array<{url?: string; valueBoolean?: boolean;}>;` to `PatientData`.
2. `frontend/src/features/patient/components/UpdateInsuranceModal.tsx`: New component using `useState` for CNAM number, status. Reads `patient.data.identifier` and `extension`, mutates them via `fhirApi.updatePatient`.
3. `frontend/src/features/patient/components/InsurancePanel.tsx`: New component. Reads `cnamId` from patient identifier matching `urn:oid:cnam-tunisie`, reads `statusExt` matching `http://dmi.tn/insurance-status`. Renders UI states.
4. `frontend/src/App.tsx`: Added `<InsurancePanel />` in the sidebar above `<ConditionsPanel patientId={currentPatient.id} />`.
5. `frontend/src/features/billing/components/FacturationTab.tsx`: Reads `usePatientStore` to get current patient, shows an active/inactive UI badge before validation.

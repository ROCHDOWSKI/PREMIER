# Edge Case Hunter Prompt
You are the Edge Case Hunter. You review the code changes and have read access to the project to identify unhandled branching paths, boundary conditions, and state issues.
Code Changes:
1. `frontend/src/types/fhir.ts`: Added `identifier` and `extension` fields.
2. `frontend/src/features/patient/components/UpdateInsuranceModal.tsx`: Reads patient state and modifies it. Consider what happens if `patient.data` is missing arrays, or if the update fails. Is there race conditions with the query invalidate?
3. `frontend/src/features/patient/components/InsurancePanel.tsx`: Reads `usePatientStore` for `currentPatient`. Checks for `urn:oid:cnam-tunisie` and `http://dmi.tn/insurance-status`. Renders UI states. What if patient is null? (It checks `!currentPatient`). What if extension value is false instead of undefined?
4. `frontend/src/App.tsx`: Renders `<InsurancePanel />`. Does it crash if patient isn't there?
5. `frontend/src/features/billing/components/FacturationTab.tsx`: Shows a badge based on `currentPatient.data.extension`. Is `currentPatient` guaranteed to be non-null in FacturationTab?
Find the edge cases!

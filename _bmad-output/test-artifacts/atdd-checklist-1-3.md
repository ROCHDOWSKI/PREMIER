---
stepsCompleted: ['step-01-preflight-and-context', 'step-02-generation-mode', 'step-03-test-strategy', 'step-04c-aggregate']
lastStep: 'step-04c-aggregate'
lastSaved: '2026-03-17'
inputDocuments:
  - d:\Ibtigha\DMI\dev1\DMI\_bmad-output\implementation-artifacts\1-3-antecedents-medicaux.md
  - d:\Ibtigha\DMI\dev1\DMI\_bmad-output\planning-artifacts\architecture.md
---

# ATDD Checklist: Story 1.3 — Antécédents Médicaux

## TDD Red Phase (Current)

🔴 **Failing tests generated**

- **API Tests**: 4 tests (All skipped) in `backend/tests/fhir/test_conditions_atdd.py`
- **E2E Tests**: 3 tests (All skipped) in `frontend/tests/e2e/conditions.spec.ts`

## Acceptance Criteria Coverage

| Criterion | Level | Test Case | Status |
|---|---|---|---|
| AC1 — Consultation | API | TC-1.3-01: Filtrage patient | 🔴 RED (Skipped) |
| AC1 — Consultation | E2E | TC-1.3-02: Vue UI Liste | 🔴 RED (Skipped) |
| AC2 — Ajout | API | TC-1.3-03: POST Condition | 🔴 RED (Skipped) |
| AC2 — Ajout | E2E | TC-1.3-04: Formulaire Ajout | 🔴 RED (Skipped) |
| AC3 — Mise à jour | API | TC-1.3-05: PATCH resolved | 🔴 RED (Skipped) |
| AC3 — Mise à jour | E2E | TC-1.3-08: Action Clôture | 🔴 RED (Skipped) |
| AC4 — Audit | API | TC-1.3-06: AuditLog check | 🔴 RED (Skipped) |
| NFR — Erreur | API | TC-1.3-07: ResourceType erroné | 🔴 RED (Skipped) |

## Next Steps (TDD Green Phase)

Après l'implémentation de la story :

1.  **Supprimer `test.skip()`** des fichiers de tests.
2.  **Lancer les tests** : `pytest` et `npx playwright test`.
3.  **Vérifier le passage au VERT**.
4.  **Si échec** : Corriger l'implémentation ou ajuster le test.

## Implementation Guidance

### Validation Status (Step 5)

✅ **Prerequisites**: Satisfied.
✅ **Test Files**: Generated and verified on disk.
✅ **TDD Compliance**: All tests use `test.skip()` (RED PHASE).
✅ **Consistency**: Terminology aligned with FHIR R4 and PRD.

---

**ATDD Completion Summary**
- **Created**: 7 tests across API and E2E levels.
- **Goal**: Define expected behavior before implementation.
- **Workflow status**: Complete.

*Ready for implementation.*

---
stepsCompleted:
  - step-01-preflight-and-context
  - step-02-generation-mode
  - step-03-test-strategy
  - step-04-generate-tests
  - step-04c-aggregate
lastStep: step-04c-aggregate
lastSaved: '2026-03-17'
inputDocuments:
  - _bmad-output/implementation-artifacts/1-1-setup-projet-fhir-backend.md
---

# ATDD Checklist — Story 1.1 (Setup Projet Backend FHIR)

## 📋 Context & Preflight
- **Stack Detected:** `fullstack` (Backend Python/Django focalized for this story)
- **Story ID:** 1.1
- **Focus:** Backend infrastructure, FHIR models, AuditLog (ATNA), Healthcheck.
- **Generation Mode:** AI Generation (Backend only)

## 🎯 Test Strategy (TDD RED Phase)
| Scenario / AC | Test Level | Priority | Test File |
|---|---|---|---|
| AC1: Healthcheck API returns 200 OK | API | P0 | `tests/core_api/test_healthcheck.py` |
| AC2: FhirPatient creates with UUID | Unit | P0 | `tests/fhir/test_models.py` |
| AC3: Patient creation triggers AuditLog | Integration | P0 | `tests/audit/test_signals.py` |
| AC3: AuditLog is append-only | Unit | P1 | `tests/audit/test_models.py` |

## 🔴 Failing Tests Generated (RED PHASE)

The following tests have been generated but marked to automatically fail or skip to simulate the initial TDD RED phase before the implementation starts.

1. `backend/tests/conftest.py` (Fixtures empty structure)
2. `backend/tests/core_api/test_healthcheck.py`
3. `backend/tests/fhir/test_models.py`
4. `backend/tests/audit/test_signals.py`
5. `backend/tests/audit/test_models.py`

*Note: E2E tests were skipped as this story deals exclusively with backend setup.*

## ✅ Definition of Done for ATDD
- [x] Test strategy mapped to all ACs
- [x] Failing Unit/Integration tests scaffolded
- [x] TDD Red phase confirmed (Tests fail or skip deliberately)

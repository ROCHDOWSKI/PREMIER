---
lastSaved: '2026-03-25'
lastStep: step-01-preflight-and-context
stepsCompleted:
- step-01-preflight-and-context
---

# ATDD Checklist: Story 4.2

## Stack Detection
- Detected Stack: fullstack
- Config: test_stack_type = fullstack

## Prerequisites
- Story context loaded: `4.2 Interface de Validation de Facturation`
- Test framework: Playwright (Frontend) and Pytest (Backend)
- Development environment available

## Inputs Loaded
- `4-2-interface-de-validation-de-facturation.md`
- Playwright configs, Backend configs

## Generation Mode
- Mode Chosen: AI Generation
- Justification: Story is standard API/UI feature (CRUD/form) and no complex external browser recording is required yet.

## Test Strategy
**API Tests (Pytest)**
- P0: `POST /api/fhir/ChargeItem/` successfully creates a resource validating billing amount and codes.
- P1: Validating `ChargeItem` creation triggers ATNA Audit log.

**E2E Tests (Playwright)**
- P0: User navigates to Facturation tab, modifies a suggested code/amount, clicks Valider, and sees the status update.
- [x] Write missing feature code to make API tests pass
  - [x] Backend: Create `ChargeItem` model, `ChargeItemSerializer`, and integrate into views/urls.
  - [x] Backend: Add AuditLog signal for `ChargeItem`.
- [x] Implement frontend code to make UI tests pass
  - [x] Frontend: Build `FacturationTab` component using UI tokens.
  - [x] Frontend: Wire up `useMutation` to hit ChargeItem creation endpoint.
- [x] Run full test suite to ensure tests pass
- [x] Update checklist to Refactor phaser TDD Red Phase.

## Completion Summary
- **Test files created:**
  - `backend/tests/billing/test_api_facturation.py`
  - `frontend/tests/e2e/billing_validation.spec.ts`
- **Output Path:** `_bmad-output/test-artifacts/atdd-checklist-4.2.md`
- **Risks/Assumptions:** Audit logs (ATNA) may require specific mocked data structures depending on how it's implemented.
- **Next Recommended Workflow:** Proceed to implementation phase using `bmad-dev-story` or manual development.

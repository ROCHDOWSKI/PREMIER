---
stepsCompleted: ['step-01-preflight-and-context', 'step-02-generation-mode', 'step-03-test-strategy', 'step-04-generate-tests', 'step-05-validate-and-complete']
lastStep: 'step-05-validate-and-complete'
lastSaved: '2026-03-21T06:05:00Z'
---

# ATDD Summary: Story 4.1

## Failing Acceptance Tests Generated
ATDD tests have been successfully written to drive the implementation of Epic 4, Story 4.1 (Déduction Intelligente de la Cotation).

### 1. Backend (API) Failing Test
- **File**: `backend/tests/billing/test_cotation_api.py`
- **Purpose**: Asserts that `POST /api/billing/suggest-cotation/` exists, accepts a JSON payload representing a SOAP note, and returns a suggested cotation code like "CS" or "APC" with a justification.
- **Current State**: 🔴 FAILING (404 Not Found - endpoint uncreated).

### 2. Frontend (E2E Playwright) Failing Test
- **File**: `frontend/tests/e2e/billing_cotation.spec.ts`
- **Purpose**: Asserts that visiting `/encounter/{id}/billing` displays a Facturation UI, allows clicking "Suggérer une cotation", and renders the suggested code (e.g. CS) on screen.
- **Current State**: 🔴 FAILING (Timeout/NotFound - UI component uncreated).

## Next Steps
The RED phase of TDD is complete. The developer agent should now proceed with the actual implementation (`/bmad-dev-story` ou `/bmad-quick-dev`) to make these tests turn GREEN ✅.

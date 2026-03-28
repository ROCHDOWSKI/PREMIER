---
stepsCompleted: ['step-01-detect-mode', 'step-02-load-context', 'step-03-risk-and-testability', 'step-04-coverage-plan', 'step-05-generate-output']
lastStep: 'step-05-generate-output'
lastSaved: '2026-03-14'
mode: 'System-Level'
---

# Test Design Progress
Mode: System-Level
Reasons: User explicitly selected (A) System-Level test design based on PRD and Architecture documents.
Prerequisites: PRD and Architecture documents are available and validated.

## Context Loaded (Step 2)
### Configuration
- `tea_use_playwright_utils`: true
- `tea_use_pactjs_utils`: true
- `tea_pact_mcp`: mcp
- `tea_browser_automation`: auto
- detected stack: fullstack (Django backend + React frontend)

### Documents Extracted
- PRD & Product Brief (FRs, NFRs)
- Architecture Overview & architecture.md

### Knowledge Base Fragments (Planned/Loaded)
- Core/System Level: `adr-quality-readiness-checklist.md`, `test-levels-framework.md`, `risk-governance.md`, `test-quality.md`
- Playwright Utils: Full UI+API profile
- Pact.js Utils: `pactjs-utils-overview.md`, `pactjs-utils-consumer-helpers.md`, `pactjs-utils-provider-verifier.md`, `pactjs-utils-request-filter.md`
- Pact MCP: `pact-mcp.md`
- CLI Automation: `playwright-cli.md`

## Testability Review & Risk Assessment (Step 3)

### 🚨 Testability Concerns (Actionable)
1. **LLM Non-Determinism (Agent Scribe):** Testing speech-to-text generating SOAP notes relies on asynchronous orchestration and a local LLM. Testing conversational variance requires a robust mocking strategy for the LLM API to return deterministic responses. **(ASR: ACTIONABLE)**
2. **WebSocket Asynchrony (Channels):** The UI streams real-time text without blocking the main thread. E2E tests using Playwright will need deterministic wait patterns (e.g., polling until a specific section appears) to avoid race conditions. **(ASR: ACTIONABLE)**
3. **FHIR Interoperability (IHE Profiles PIX/PDQ):** Relying on external APIs for the MVP could cause flaky tests. We must ensure we have a simulated PIX/PDQ mock server or contract testing. **(ASR: ACTIONABLE)**

### ✅ Testability Assessment Summary
1. **Isolated Backend:** Django exposes explicit endpoints and Channel Websockets, meaning we can test backend logic purely via API tests.
2. **PostgreSQL JSONB:** Using JSONB for native FHIR provides clear schema validations that can be tested reliably using data factories.
3. **Dockerized Environment:** The architecture runs via Docker Compose, ensuring high reproducibility across environments.

### Risk Assessment Matrix
| Category | Risk Description | Prob. | Imp. | Score | Mitigation | Owner |
|---|---|:---:|:---:|:---:|---|---|
| TECH | Flaky LLM integration tests due to prompt variability | 3 | 2 | **6 (HIGH)** | Mock LLM responses or use strict contract testing | QA / Backend |
| PERF | Scribe LLM response time exceeds NFR (5s) | 2 | 3 | **6 (HIGH)** | Performance stress tests / Load testing | Infra / Backend |
| OPS | WebSocket disconnect causes data loss during consultation | 2 | 3 | **6 (HIGH)** | E2E tests simulating network drops (Graceful Deg.) | Frontend |
| DATA | FHIR dict mapping to PostgreSQL JSONB fails standard | 2 | 2 | 4 | API payload validation tests | Backend |
| SEC | Agent Vigilance misses a critical drug interaction | 1 | 3 | 3 | Robust unit tests covering specific RAG guardrails | Backend |

*Risk Summary:* We face three primary high-risk areas (Score = 6) primarily focused around the performance of the LLM responses, the variability of the LLM tests, and the stability of the WebSocket connection.

## Coverage Plan & Execution Strategy (Step 4)

### Coverage Matrix
| ID | Requirement / Scenario | Test Level | Priority | Description |
|---|---|---|---|---|
| C1 | WebSocket Connection & Fallback | E2E (UI) | P0 | Simulate network drop, verify graceful degradation (circuit breaker) |
| C2 | Audio Capture & Scribe Form Submission | E2E (UI) | P0 | Full flow: Start, Dictate (Mocked), Validate SOAP generation |
| C3 | FHIR Payload to PostgreSQL JSONB | API | P0 | Direct API test validating structure against FHIR standard |
| C4 | Medication Alert (Agent Vigilance) | API / Contract | P1 | Contract test verifying interaction trigger sends correct alert |
| C5 | Asynchronous Task Orchestration (Celery) | Integration | P1 | Queue message validation, worker consumption |
| C6 | Real-time Streaming Display | Component (React) | P2 | Mock WS, verify text chunk appending in UI |
| C7 | Performance: <5s Response | Performance | P2 | Benchmark LLM processing delay |
| C8 | IHE PIX/PDQ Mock reconciliation | API | P3 | Verifying demographic simulation accuracy |

### Execution Strategy
- **PR (Pull Request):** All API, Component, and E2E Tests. Must execute in under 15 minutes.
- **Nightly Suite:** Contract tests (Pact.js), load and performance tests (C7), and simulated network disruption flows (C1).

### Resource Estimates
- P0 Scenarios (Core Flows & FHIR): ~25–40 hours
- P1 Scenarios (Agent Orchestration & Alerts): ~20–35 hours
- P2 Scenarios (UI Streaming & Perf): ~10–25 hours
- P3 Scenarios (Mock Validations): ~5-10 hours
- **Total Estimated Effort:** ~60–110 hours

### Quality Gates
- **P0 Pass Rate:** 100% (Blocks release).
- **P1 Pass Rate:** ≥ 95%.
- **High-Risk Mitigations:** WebSocket and LLM Flakiness mitigations fully proven in E2E before prod deployment.
- **Coverage Target:** ≥ 80% line coverage for Backend (Django), Component coverage for Frontend.

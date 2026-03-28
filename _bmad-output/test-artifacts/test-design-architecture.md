# Test Design Architecture (System-Level)
## Testability Review

### 🚨 Testability Concerns (Actionable)
1. **LLM Non-Determinism (Agent Scribe):** Testing speech-to-text generating SOAP notes relies on asynchronous orchestration and a local LLM. Testing conversational variance requires a robust mocking strategy for the LLM API to return deterministic responses. **(ASR: ACTIONABLE)**
2. **WebSocket Asynchrony (Channels):** The UI streams real-time text without blocking the main thread. E2E tests using Playwright will need deterministic wait patterns (e.g., polling until a specific section appears) to avoid race conditions. **(ASR: ACTIONABLE)**
3. **FHIR Interoperability (IHE Profiles PIX/PDQ):** Relying on external APIs for the MVP could cause flaky tests. We must ensure we have a simulated PIX/PDQ mock server or contract testing. **(ASR: ACTIONABLE)**

### ✅ Testability Assessment Summary
1. **Isolated Backend:** Django exposes explicit endpoints and Channel Websockets, meaning we can test backend logic purely via API tests.
2. **PostgreSQL JSONB:** Using JSONB for native FHIR provides clear schema validations that can be tested reliably using data factories.
3. **Dockerized Environment:** The architecture runs via Docker Compose, ensuring high reproducibility across environments.

## Risk Assessment Matrix
| Category | Risk Description | Prob. | Imp. | Score | Mitigation | Owner |
|---|---|:---:|:---:|:---:|---|---|
| TECH | Flaky LLM integration tests due to prompt variability | 3 | 2 | **6 (HIGH)** | Mock LLM responses or use strict contract testing | QA / Backend |
| PERF | Scribe LLM response time exceeds NFR (5s) | 2 | 3 | **6 (HIGH)** | Performance stress tests / Load testing | Infra / Backend |
| OPS | WebSocket disconnect causes data loss during consultation | 2 | 3 | **6 (HIGH)** | E2E tests simulating network drops (Graceful Deg.) | Frontend |
| DATA | FHIR dict mapping to PostgreSQL JSONB fails standard | 2 | 2 | 4 | API payload validation tests | Backend |
| SEC | Agent Vigilance misses a critical drug interaction | 1 | 3 | 3 | Robust unit tests covering specific RAG guardrails | Backend |

*Risk Summary:* We face three primary high-risk areas (Score = 6) primarily focused around the performance of the LLM responses, the variability of the LLM tests, and the stability of the WebSocket connection.

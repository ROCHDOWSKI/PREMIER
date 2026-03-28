---
title: 'TEA Test Design → BMAD Handoff Document'
version: '1.0'
workflowType: 'testarch-test-design-handoff'
inputDocuments: []
sourceWorkflow: 'testarch-test-design'
generatedBy: 'TEA Master Test Architect'
generatedAt: '2026-03-14'
projectName: 'DMI-MP'
---

# TEA → BMAD Integration Handoff

## Purpose
This document bridges TEA's test design outputs with BMAD's epic/story decomposition workflow (`create-epics-and-stories`). It provides structured integration guidance so that quality requirements, risk assessments, and test strategies flow into implementation planning.

## TEA Artifacts Inventory

| Artifact             | Path                      | BMAD Integration Point                               |
| -------------------- | ------------------------- | ---------------------------------------------------- |
| Test Design Document | `_bmad-output/test-artifacts/test-design-architecture.md` | Epic quality requirements, story acceptance criteria |
| Risk Assessment      | (embedded in test design) | Epic risk classification, story priority             |
| Coverage Strategy    | `_bmad-output/test-artifacts/test-design-qa.md` | Story test requirements                              |

## Epic-Level Integration Guidance

### Risk References
- **TECH (P0/P1):** LLM prompt variability breaking integration tests. Epic requirement: Design a rigid API Contract Mock Server.
- **PERF (P0/P1):** LLM Response time exceeding 5 seconds. Epic requirement: Add stress testing and load limits to deployment criteria.
- **OPS (P0/P1):** WebSocket drop recovery algorithms. Epic requirement: Ensure fallback manual SOAP fields are always auto-saved.

### Quality Gates
- 100% pass on P0 paths prior to merging to `main`.
- Network fallbacks MUST be proven via E2E.

## Story-Level Integration Guidance

### P0/P1 Test Scenarios → Story Acceptance Criteria
1. When dictation is finished, the backend MUST respond with a formatted SOAP within 5s (C7).
2. Given a network disconnection, the UI MUST retain dictated states and revert to text-input mode without losing data (C1).
3. The save payload MUST strictly conform to FHIR R4 standard structures before PostgreSQL JSONB insertion (C3).
4. If a drug from the prescribed list conflicts with known allergies, the Vigilance agent MUST return a high-priority flag via Async queue (C4).

### Data-TestId Requirements
- `<form data-testid="scribe-input-form">`
- `<div data-testid="soap-structured-output">`
- `<button data-testid="validate-consultation-btn">`
- `<div data-testid="websocket-status-indicator">`

## Risk-to-Story Mapping

| Risk ID | Category | P×I | Recommended Story | Test Level |
| ------- | -------- | --- | ---------------------- | ---------- |
| RISK-1  | TECH | 6 | Mock LLM Service for QA Environment | API / Contract |
| RISK-2  | PERF | 6 | Implement Celery Timeout and Load Balancer Rules | Performance |
| RISK-3  | OPS | 6 | Circuit-Breaker UI Component for WebSockets | Component/E2E |

## Phase Transition Quality Gates

| From Phase          | To Phase            | Gate Criteria                                          |
| ------------------- | ------------------- | ------------------------------------------------------ |
| Test Design         | Epic/Story Creation | All P0 risks have mitigation strategy                  |
| Epic/Story Creation | ATDD                | Stories have acceptance criteria from test design      |
| ATDD                | Implementation      | Failing acceptance tests exist for all P0/P1 scenarios |
| Implementation      | Test Automation     | All acceptance tests pass                              |
| Test Automation     | Release             | Trace matrix shows ≥80% coverage of P0/P1 requirements |

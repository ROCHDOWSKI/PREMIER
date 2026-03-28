# Story: usecaseDiagram
actor Clinicien
actor HIS
actor SystèmeExterne
rectangle DMI {
  Clinicien -- (Créer patient)
  Clinicien -- (Mettre à jour identité)
  Clinicien -- (Consulter patient)
  Clinicien -- (Gérer mouvements)
  (Créer patient) -- HIS
  (Mettre à jour identité) -- HIS
  (Consulter patient) -- SystèmeExterne
  (Gérer mouvements) -- HIS
}

---
## Story Key
1-1-register-patient-online

## Epic
Epic 1: Patient Admission & Registration

## User Story
As a clinician, I want to register a new patient online so that their information is available for imaging and consultation.

## Acceptance Criteria
- The system provides a secure online registration form for clinicians
- Each patient receives a unique ID upon registration
- Patient data is validated and stored in the DMI system
- Registration triggers FHIR Patient resource creation
- Audit log entry is created for each registration

## Implementation Context
- FHIR Patient resource API: POST /fhir/Patient
- Data privacy and security must comply with GDPR/HIPAA
- User interface should be accessible and user-friendly
- Integration with Admission Bot agent
- Error handling for duplicate or invalid entries

## Related Artifacts
- PRD: Patient registration requirements
- Architecture: Agent roles, data flow
- Test Design: Registration workflow, FHIR resource validation
- Framework: Microservices, RESTful API, security

## Notes
- Consider localization and multi-language support
- Ensure interoperability for future system integrations

---
Sources: PRD, architecture, epics & user stories, test design, framework overview.

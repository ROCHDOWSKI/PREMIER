# Product Requirements Document (PRD)
Système de Téléradiologie et Dossier Médical Informatisé Agentique

---
## 1. Functional Requirements
- Virtual patient registration and ID creation
- Teleconsultation workflow: remote consult, exam prescription
- Imaging request entry and automated scheduling (Worklist)
- DICOM image acquisition, visualization, and analysis
- Structured report generation via Scribe Agent
- Secure PACS storage and sharing
- RESTful API endpoints for FHIR resources (Patient, Encounter, ServiceRequest, ImagingStudy, DiagnosticReport, DocumentReference)
- Agent roles: Admission Bot, Teleconsultation Assistant, RIS Coordinator, Worklist Manager, Radiology Viewer, Scribe Agent, PACS Manager

## 2. Non-Functional Requirements
- High system availability and reliability
- Scalable architecture for multi-site deployment
- Fast response times for clinical workflows
- User-friendly interfaces for clinicians and staff
- Robust data privacy and security controls
- Audit logging and traceability

## 3. Integration Requirements
- DICOM interoperability for image exchange and storage
- HL7/FHIR messaging for clinical data
- IHE profile compliance (Scheduled Workflow, Patient Information Reconciliation)
- Mapping and transformation between DICOM and FHIR resources
- Seamless integration with existing RIS, PACS, and DMI systems

## 4. Compliance Requirements
- Adherence to international standards: DICOM, HL7, FHIR, IHE, CIM-11, LOINC
- Compliance with healthcare data privacy regulations (GDPR, HIPAA, local laws)
- Support for semantic coding and classification (ICD-11, LOINC)
- End-to-end workflow automation and validation

---
Sources: Product brief, market analysis, competitor review, standards documentation, automation & AI research.

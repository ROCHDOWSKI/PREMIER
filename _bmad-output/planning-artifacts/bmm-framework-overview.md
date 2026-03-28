# Framework Overview
Système de Téléradiologie et Dossier Médical Informatisé Agentique

---
## 1. Core Technology Stack
- Microservices architecture (containerized, cloud-native)
- RESTful APIs for FHIR, HL7, and DICOM integration
- Web/mobile frontends (React, Angular, or similar)
- Agent-based automation (Python, Node.js, or Java)
- PACS and DMI data storage (cloud or on-premise)

## 2. Architectural Patterns
- Modular services for agent roles and workflow orchestration
- Event-driven communication between agents and core services
- API gateway for unified access and security
- Scalable data storage and retrieval for images and clinical records

## 3. Standards & Protocols
- DICOM for medical image exchange and storage
- HL7/FHIR for clinical data interoperability
- IHE profiles for system integration
- CIM-11, LOINC for semantic coding and classification

## 4. Integration & Extensibility
- Plug-in architecture for adding new agents and workflows
- Standardized APIs for third-party system integration
- Support for cloud, hybrid, and on-premise deployments
- Automated testing and CI/CD pipelines for rapid iteration

## 5. Security & Compliance
- Role-based access control and authentication
- Data encryption in transit and at rest
- Compliance with GDPR, HIPAA, and local regulations

---
Sources: PRD, architecture, product brief, research outputs.

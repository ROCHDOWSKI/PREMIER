---
stepsCompleted: ['step-01-init', 'step-02-discovery', 'step-02b-vision', 'step-02c-executive-summary', 'step-03-success', 'step-04-journeys', 'step-05-domain', 'step-06-innovation', 'step-07-project-type', 'step-08-scoping', 'step-09-functional', 'step-10-nonfunctional', 'step-11-polish', 'step-12-complete']
classification:
  projectType: 'Web App'
  domain: 'Healthcare'
  complexity: 'High'
  projectContext: 'brownfield'
inputDocuments:
  - "c:\Users\chihe\Documents\Cursor\DMI-MP\_bmad-output\planning-artifacts\product-brief-DMI-MP-2026-03-11.md"
  - "c:\Users\chihe\Documents\Cursor\DMI-MP\_bmad-output\planning-artifacts\bmm-research-plan.md"
  - "c:\Users\chihe\Documents\Cursor\DMI-MP\_bmad-output\planning-artifacts\bmm-market-analysis.md"
  - "c:\Users\chihe\Documents\Cursor\DMI-MP\_bmad-output\planning-artifacts\bmm-competitor-review.md"
  - "c:\Users\chihe\Documents\Cursor\DMI-MP\_bmad-output\planning-artifacts\bmm-architecture-overview.md"
  - "c:\Users\chihe\Documents\Cursor\DMI-MP\_bmad-output\planning-artifacts\bmm-automation-ai.md"
  - "c:\Users\chihe\Documents\Cursor\DMI-MP\_bmad-output\planning-artifacts\bmm-ci-overview.md"
  - "c:\Users\chihe\Documents\Cursor\DMI-MP\docs\Architecture SI Santé Première Ligne (1).mht"
  - "c:\Users\chihe\Documents\Cursor\DMI-MP\docs\CDC DMI.htm"
  - "c:\Users\chihe\Documents\Cursor\DMI-MP\docs\Conception et réalisation d.htm"
briefCount: 1
researchCount: 2
brainstormingCount: 0
projectDocsCount: 7
workflowType: 'prd'
---

# Product Requirements Document - DMI-MP

**Author:** Pr Chihebeddine ROMDHANI
**Date:** 2026-03-11


## Executive Summary

Le DMI-MP est un Dossier Médical Informatisé (DMI) web de nouvelle génération destiné à la médecine de première ligne, avec l'ambition de transformer les outils documentaires passifs actuels en assistants proactifs. En remplaçant les silos de données par une architecture native HL7 FHIR (R4/R5) et une conception orientée Intelligence Artificielle Agentique (LangChain/LLMs, "Function Calling"), le DMI-MP supprime la dictature de la saisie manuelle. Il fluidifie la consultation grâce à des Agents dédiés (Scribe, Vigilance, Administratif) qui opèrent asynchronement sans perturber l'expérience praticien. 

### What Makes This Special

La rupture paradigmatique du DMI-MP repose sur :
1. **L'Interface "Zéro-Clic" et l'Agent Scribe** : Le praticien ne renseigne plus les champs. Il échange avec son patient pendant que le système génère en temps réel la note clinique (SOAP) et les propositions de prescriptions, limitant l'action médicale à un simple acte de "Validation en un clic" (Human-in-the-Loop).
2. **Architecture FHIR Native** : Contrairement aux logiciels propriétaires ajoutant un module d'export, toute l'architecture de données de DMI-MP repose intrinsèquement sur la nomenclature FHIR pure, offrant une interopérabilité instantanée et structurelle (IHE, HL7).
3. **Sécurité et Éthique by Design** : Prudence clinique maximale grâce à l'Agent Vigilance (interactions médicamenteuses, gardes-fous stricts) et un traitement asynchrone des flux LLM pour garantir une confidentialité souveraine (INPDP).

## Project Classification

- **Type de Projet :** Application Web (DMI avec orchestration AI/Agents)
- **Domaine :** Santé (Diagnostic, dossier patient, interopérabilité, facturation)
- **Niveau de Complexité :** Haute (Normes strictes, souveraineté algorithmique, sécurité IHE/FHIR, conformité aux exigences de télémédecine et de soins primaires)
- **Contexte du Projet :** Brownfield (Un corpus architectural important préexiste pour la réingénierie et l'intégration des fonctionnalités V1/V2).


## Success Criteria

### User Success

- **Éradication du "Pajama Time"** : Les praticiens ne passent plus leurs soirées à documenter. L'objectif utilisateur est de clôturer les dossiers cliniques de la journée *pendant* les heures de consultation.
- **Rapport Temps Patient/Écran** : L'adoption et le succès de l'interface reposent sur le fait que le médecin regarde son patient et non son écran, reléguant les validations informatiques à la fin du flux. 
- **Zéro Friction (Aha! Moment)** : La génération réussie et automatique d'une note clinique SOAP ou d'une ordonnance, codée et structurée sans frappe clavier de la part du médecin.

### Business Success

- **Conformité & Réductions des Rejets** : Taux proche de zéro pour les rejets CNAM dus à des erreurs de cotations, grâce à l'automatisation de l'Agent Administratif et le respect exhaustif des exigences documentaires.
- **Délai d'Enregistrement** : Réduction du temps passé au secrétariat médical lors de l'accueil.
- **Stickiness (Adhésion)** : Usage continu des agents avancés aux jalon des J+30, J+90 et J+180 par les cohortes de médecins pionniers, indiquant un réel bénéfice de productivité.

### Technical Success

- Temps de chargement ou restitution de l'interface clinique < 2 secondes.
- Traitement complet asynchrone (Agent Scribe vers données codées SOAP/CIM/LOINC) < 5 secondes.
- Disponibilité générale de 99.5%, avec résilience du DMI même en cas de latence temporaire du LLM.
- Conformité architecturale native sans couture aux profils HL7 FHIR (R4/R5) et IHE (PDQ, PIX).

### Measurable Outcomes

1. **Taux d'acceptation de l'IA (Zéro-Retouche)** : > 80% des propositions générées par l'IA acceptées sans altération manuelle.
2. **Temps administratif par patient** : Réduit de 50% à 70% comparé aux DMIs classiques.
3. **Réduction des erreurs de facturation** : Maintenu inférieur à 2% auprès de la CNAM.
4. **Customer Effort Score (CES)** : Score excellent mesurant un très faible effort technologique à fournir par le médecin dans sa journée.

## Product Scope

### MVP - Minimum Viable Product (V1)

- **Socle Technique FHIR & PostgreSQL** : Architecture solide prête à l'échelle (CRUD patient, constantes vitales, allergies).
- **Consultation en Présentiel** : Accent mis à 100% sur le flux en cabinet (plus haut volume clinique).
- **Agent Scribe (Must-Have)** : Écoute via micro ambiant, génération de la note structurée (SOAP) et préparation d'un brouillon d'ordonnance.
- **Agent Vigilance (Niveau 1)** : Vérification silencieuse contre les allergies et interactions médicamenteuses lors de la phase de validation.

*(Exclu de la V1 pour éviter le "feature creep" : La téléconsultation vidéo, l'intégration des APIs d'État CNAM (limité ici à la génération du code de l'acte sans télétransmission en direct) et le portail interactif patient).*

### Growth Features (Post-MVP / V2 Écosystème)

- **Module Jitsi WebRTC Intégré** : L'Agent Scribe écoute désormais efficacement les téléconsultations distantes.
- **Agent Administratif (Connecté API CNAM)** : Vérification des droits en temps réel et télétransmission directe.
- **Espace Patient Complet** : Prise de rendez-vous intelligente et dépôt/récupération fluide de documents ou ordonnances structurées.

### Vision (Future / V3 et au-delà)

- **Connexion Hospitalière Complète** : Interfaçage natif avec les SIH (RIS/PACS/XDS.b) permettant d'afficher directement les images DICOM depuis le cabinet du généraliste.
- **Santé Populationnelle & IA Prédictive** : Veille épidémique agrégée, suivi massif des trajectoires de maladies chroniques (clusters locaux, efficacité des soins à l'échelle de la région).

## User Journeys

### 1. Le Dr. Amine (Médecin de Première Ligne) - La Consultation Zéro-Clic
**Opening Scene** : Le Dr. Amine enchaîne son 25ème patient de la journée. Habituellement, à cette heure, sa charge mentale est d'autant plus accablante qu'il a déjà du retard sur la saisie de ses notes cliniques.
**Rising Action** : Le patient, présentant une toux persistante et des antécédents d'allergie, entre dans le cabinet. Le Dr. Amine n'ouvre pas d'onglet de formulaire ; il lance simplement la consultation vocale sur le DMI-MP. Il discute, examine et dicte oralement ses observations ( Patient décrit une toux depuis 5 jours, avec dyspnée. L'auscultation révèle des crépitants à la base droite. Allergie notable à la Pénicilline ).
**Climax** : En fin de consultation, le Dr. Amine regarde son écran. L'Agent Scribe a déjà organisé son discours en une note SOAP parfaitement structurée (Subjectif, Objectif, Analyse, Plan), codée selon les standards CIM-11/LOINC. De plus, une ordonnance d'antibiotique (Macrolides, pour contourner l'allergie à la Pénicilline via l'Agent Vigilance) est pré-remplie.
**Resolution** : Le Dr. Amine clique synthétiquement sur "Valider". Les documents partent dans l'infrastructure FHIR et l'ordonnance est prête. Il n'a rien eu à taper et n'a aucun retard administratif post-consultation ("Pajama Time" éliminé).

### 2. Leila (La Patiente Connectée) - L'Engagement et le Continuum de Soin
**Opening Scene** : Leila est stressée à l'idée d'oublier des informations importantes. Elle a souvent du mal à lire les directives ou à se souvenir de ses historiques.
**Rising Action** : Lors de la consultation, le médecin a pu la regarder dans les yeux pendant toute la durée du rendez-vous, ne fixant pas d'écran. 
**Climax** : À peine sortie du cabinet, elle reçoit une notification de l'espace Patient (prévu en V2 mais amorcé via simple SMS pour ce MVP V1) lui transmettant le récapitulatif clair de ses directives et de son ordonnance sans avoir à transporter de la paperasse.
**Resolution** : Leila se sent rassurée par ce suivi continu et asynchrone ; 48h plus tard, le système lui envoie même un message automatisé demandant si sa fièvre a baissé, complétant ainsi son expérience de soin au-delà des murs du cabinet.

### 3. Sana (Secrétaire Médicale) - L'Accueil Transparent
**Opening Scene** : La salle d'attente est pleine. Le téléphone sonne. Sana est surchargée entre le fait de valider les cartes d'assurance (CNAM) et de gérer le flux d'accueil.
**Rising Action** : Un patient se présente. Plutôt que de lui faire remplir de nouveaux formulaires papier, Sana le recherche sur le système.
**Climax** : Grâce à l'architecture interopérable de DMI-MP (qui intègre le standard IHE PDQ simulé pour ce MVP), le dossier patient est instantanément réconcilié, ses données démographiques sont fiables et les éventuelles vérifications de droits sont mises en attente.
**Resolution** : Sana peut se concentrer sur l'humain et l'accueil, car le DMI anticipe l'administratif lié au patient au lieu d'exiger une saisie bloquante. Son tableau de bord lui indique en temps réel l'avancement silencieux de la consultation avec le médecin, lui permettant de fluidifier la salle d'attente.

### 4. Adel (Administrateur du Système / Maintenance) - Le Déploiement Souverain
**Opening Scene** : Adel est en charge de l'infrastructure informatique d'un pool de cliniques de soins de santé primaire.
**Rising Action** : Adel doit s'assurer que le système est sécurisé et maintient l'intégrité de bout en bout des requêtes d'intelligence artificielle locale.
**Climax** : Depuis son tableau de bord technique, Adel peut réviser les "flux d'Agents" asynchrones, s'assurant que les logs (Audit IHE ATNA) sont conformes et que les appels de Function Calling vers les bases de terminologies se font sans accrocs.
**Resolution** : La maintenance et la mise à l'échelle se font de manière naturelle et transparente grâce au socle orienté PostgreSQL/Django et à la nomenclature FHIR unifiée, assurant aucun goulot d'étranglement même lorsque tous les médecins dictent en simultané.

### Journey Requirements Summary

1. **Agent Scribe Vocal & Textuel** : Mécanisme robuste de "Voice to Text" avec traitement NLP contextuel générant le format SOAP en moins de 5 secondes.
2. **Interface d'Approbation Zéro-Friction ("One Click")** : UI/UX permettant de valider et de modifier instantanément un document généré sans navigation complexe de menus.
3. **Agent Vigilance en Background** : Sous-système intelligent vérifiant les contres-indications (données patient) avant toute validation d'ordonnance.
4. **Architecture Backend FHIR & IHE** : Capacités d'enregistrement/validation CRUD mappées directement aux ressources FHIR.
5. **Portail Administratif asynchrone** : Réception des cotations prêtes à être envoyées à la sécurité sociale (CNAM) sans bloquer le médecin.


## Domain-Specific Requirements

### Compliance & Regulatory Requirements
- **INPDP (Instance Nationale de Protection des Données Personnelles)** : Stockage souverain obligatoire des données de santé. Traitement "Air-gapped" ou anonymisation de bout-en-bout exigé si l'on utilise un LLM distant pour l'Agent Scribe (ou hébergement d'un LLM on-premise recommandé).
- **HDS (Hébergement de Données de Santé) / Certification Locale** : Soumission à des normes de sécurité cryptographique pour l'hébergement cloud.

### Technical & Interoperability Constraints
- **HL7 FHIR (R4/R5)** : Standard fondamental. L'architecture backend ne doit pas traduire les données en FHIR mais utiliser la ressource FHIR comme modèle de données racine (Patient, Observation, MedicationRequest).
- **IHE (Integrating the Healthcare Enterprise)** : 
    - **PIX/PDQ** pour la gestion de l'identité des patients de bout en bout et la réconciliation en salle d'attente.
    - **ATNA** pour la traçabilité inaltérable des actions de chaque Agent IA ou médecin (Auditing).
    - **XDS.b** pour le futur pont (V3) vers l'imagerie hospitalière.
- **Sécurité et Authentification** : Authentification forte (MFA requise pour l'accès aux Dossiers Médicaux), avec un profil strict de contrôle de rôle (RBAC) différenciant le médecin, la secrétaire et l'IA.

### Risks and Mitigations
- **Risque d'Hallucination de l'IA (Scribe/Vigilance)** : 
    - *Mitigation* : Le fonctionnement "Human-in-the-Loop". Le médecin reste le signataire final et légal des documents. De plus, un RAG (Retrieval-Augmented Generation) sur des référentiels médicaux validés (CIM-11, LOINC, Vidal/Thériaque) doit circonscrire strictement les capacités de "Function Calling".
- **Latence réseau bloquante** : 
    - *Mitigation* : Architecture Asynchrone (Kafka/Celery). Les appels vers les LLM doivent se faire en arrière-plan sans bloquer l'UI de l'application Django/React, permettant de saisir l'examen même si le réseau ralentit.

## Innovation Focus

### Paradigm Shift
- **Le DMI Invisible** : Contrairement aux approches classiques (Entrepôt de Données) qui forcent le médecin à agir comme un agent de saisie, le DMI-MP agit comme un "cerveau périphérique". L'interaction avec le SI se fait essentiellement de manière invisible au moyen de l'analyse vocale contextuelle (NLP).

### Novel Approaches & Orchestration
- **Système Multi-Agents Dédié (SMA)** : L'innovation technique réside dans le découplage des responsabilités. L'Application n'appelle pas un seul LLM générique. Elle orchestre :
   - Un *Agent Scribe* pour la prise de note et le raisonnement SOAP.
   - Un *Agent Vigilance* spécialisé uniquement dans le chaînage d'interactions médicamenteuses.
   - Un *Agent Administratif* traduisant la clinique en données financières.
- **Interopérabilité Native par Design ("FHIR First")** : Ne pas avoir de base de données propriétaire avec un module "d'export vers FHIR", mais utiliser PostgreSQL via Django avec des structures tabulaires modélisant très exactement la norme HL7 FHIR.


## Application deep dive

### Web Application Architecture
- **Architecture de l'Application** : Single Page Application (SPA) développée en React.js, communiquant en REST/GraphQL avec un backend Django.
- **Temps Réel & Asynchronisme** : Utilisation de WebSockets (via Django Channels) permettant d'afficher en temps réel ( streaming ) le texte généré par le LLM (Agent Scribe) auprès de l'utilisateur.

### Technical & Browser Support
- **Support des Navigateurs** : Cible prioritairement les navigateurs modernes Chromium-based (Chrome, Edge) et Firefox pour un accès webcam/micro optimal.
- **Stratégie SEO** : Aucune (Application métier interne).
- **Accessibilité** : Respect des recommandations WCAG 2.1 (contraste visuel fort, tailles de police adaptables) pour réduire la fatigue oculaire des praticiens en fin de journée.


## Project Scoping & Phased Development

### MVP Strategy & Philosophy

**MVP Approach:** "Problem-solving MVP" centré sur l'élimination de la charge mentale documentaire ("Pajama Time") via une interface asynchrone "Zéro-Clic".
**Resource Requirements:** Une équipe full-stack (React/Django), un spécialiste interopérabilité HL7 FHIR clinique, un expert LLM/LangChain.

### MVP Feature Set (Phase 1)

**Core User Journeys Supported:**
- La Consultation Zéro-Clic du Médecin (Dr. Amine).
- L'Accueil Transparent par la Secrétaire (Sana).

**Must-Have Capabilities:**
- Architecture racine Backend conforme HL7 FHIR (Base de données PostgreSQL structurée via Django).
- Capture audio de la consultation présentielle.
- Agent Scribe traduisant le discours en note SOAP (format CIM-11/LOINC).
- Interface de validation asynchrone pour le médecin ("Human-in-the-Loop").
- Agent Vigilance niveau 1 (alertes textuelles basiques sur allergies identifiées).

### Post-MVP Features

**Phase 2 (Growth / Écosystème Connecté):**
- Intégration du module Jitsi WebRTC pour l'Agent Scribe (Téléconsultation).
- Agent Administratif pleinement connecté aux APIs CNAM pour la télétransmission temps-réel.
- Espace Patient complet (Leila) pour la récupération de documents automatisée et la prise de RDV.

**Phase 3 (Expansion / Santé Publique):**
- Intégration IHE XDS.b / RIS / PACS pour récupération d'imagerie diagnostique hospitalière depuis le DMI-MP.
- IA Prédictive sur données populationnelles anonymisées (Veille).

### Risk Mitigation Strategy

**Technical Risks:** La latence d'inférence LLM dégradant l'UX du DMI. *Mitigation :* Architecture asynchrone et utilisation de WebSockets. L'UI n'est jamais bloquée ; le médecin peut poursuivre son examen physique pendant que la note se génère.
**Market Risks:** Réticence des médecins face à l'IA ou syndrome de l'imposteur lié aux "hallucinations". *Mitigation :* Approche RAG stricte avec bases terminologiques et principe d'approbation obligatoire du médecin sur chaque codage.
**Resource Risks:** L'intégration CNAM prend du retard via la bureaucratie. *Mitigation :* Reléguée consciemment à la V2 pour ne pas bloquer les tests d'adoption (MVP MVP "Zéro-Clic").


## Functional Requirements

### Gestion des Patients et Dossiers Médicaux (CRUD)
- **FR1** : Le médecin et le personnel administratif peuvent créer, rechercher, modifier et archiver un dossier patient.
- **FR2** : Le médecin peut consulter et mettre à jour les antécédents médicaux, chirurgicaux et familiaux d'un patient.
- **FR3** : Le médecin peut enregistrer et corriger les allergies et les intolérances médicamenteuses d'un patient.
- **FR4** : Le système peut récupérer de manière asynchrone l'identité démographique d'un patient via une interface standardisée (IHE PDQ simulé/réel).
- **FR5** : Le personnel administratif peut visualiser l'état d'avancement de la consultation d'un patient (En attente, En cours, Clôturé).

### Acquisition Clinique Assistée par Intelligence Artificielle
- **FR6** : Le médecin peut démarrer, mettre en pause et arrêter l'enregistrement audio ambiant de la consultation médicale.
- **FR7** : Le système peut transcrire le flux audio capturé en texte brut en temps réel.
- **FR8** : Le médecin peut visualiser la transcription textuelle de la consultation s'afficher progressivement sur son interface.
- **FR9** : L'Agent Scribe (intelligence artificielle) peut structurer le texte brut transcrit en une note clinique formatée selon le modèle SOAP (Subjectif, Objectif, Analyse, Plan).
- **FR10** : Le système peut extraire et catégoriser les concepts médicaux pertinents depuis la note SOAP en codes standardisés (CIM-11, LOINC).
- **FR11** : Le médecin peut examiner, modifier manuellement et valider la note clinique SOAP générée par l'Agent Scribe.

### Gestion des Prescriptions et Vigilance
- **FR12** : L'Agent Scribe peut extraire les intentions thérapeutiques du flux audio/texte et générer un brouillon d'ordonnance médicamenteuse.
- **FR13** : Le médecin peut ajouter, modifier, ou supprimer les lignes de prescription médicamenteuse (posologie, durée, voie d'administration).
- **FR14** : L'Agent Vigilance peut analyser de manière asynchrone le brouillon d'ordonnance et alerter le médecin en cas de conflit identifié avec les allergies connues du patient.
- **FR15** : L'Agent Vigilance peut alerter le médecin des interactions médicamenteuses critiques potentielles identifiées dans la liste des traitements prescrits.
- **FR16** : Le médecin doit pouvoir approuver (passer outre) ou modifier une prescription suite à une alerte émise par l'Agent de Vigilance avant la signature finale.
- **FR17** : Le médecin peut signer numériquement l'ordonnance validée pour en garantir l'authenticité.

### Facturation et Gestion Administrative (Agent Administratif)
- **FR18** : L'Agent Administratif peut analyser la note clinique SOAP finalisée pour proposer automatiquement une cotation/codification financière de l'acte médical (ex: codes d'actes).
- **FR19** : Le médecin peut valider ou ajuster les propositions de cotation de l'Agent Administratif.
- **FR20** : Le système peut générer les documents de facturation prêts pour l'export ou l'impression en fin de consultation.
- **FR21** : Le personnel administratif peut initier une vérification de la validité de la couverture d'assurance d'un patient (hors intégration directe API de l'Etat pour la V1).

### Communication Patient post-Consultation
- **FR22** : Le système peut générer un condensé simplifié des directives et du plan d'action (résumé patient) à partir de la note clinique finalisée.
- **FR23** : Le système peut envoyer de manière automatisée ce résumé et une copie de l'ordonnance au patient via SMS et/ou e-mail sécurisé.
- **FR24** : Le système peut envoyer un questionnaire ou message automatisé de suivi (ex : évaluation des symptômes, tolérance au traitement) au patient 48h après la consultation.

### Administration et Paramétrages
- **FR25** : L'administrateur peut gérer les rôles et permissions d'accès au système (RBAC - médecin, secrétaire, admin).
- **FR26** : Le médecin peut personnaliser ses listes de médicaments fréquents ou ses modèles/phrases types qu'il peut rajouter à sa guise.
- **FR27** : L'administrateur peut accéder à un journal d'audit (Audit Trail / log) complet reprenant l'historique de chaque action ou accès au dossier, que ce soit par l'humain ou l'Agent IA.


## Non-Functional Requirements

### Performance & Latency
- **NFR1 - Temps de Réponse UI** : Le chargement initial (First Contentful Paint) de l'interface du DMI pour le médecin doit être < 2 secondes.
- **NFR2 - Inférence Asynchrone** : Le temps total d'ingestion audio, analyse LLM et restitution de la note SOAP par l'Agent Scribe doit s'opérer en < 5 secondes, sans jamais bloquer ("freezer") l'interface utilisateur.
- **NFR3 - Scalabilité Concurrentielle** : Le système doit pouvoir supporter au minimum 500 médecins d'une même région dictant simultanément leurs consultations sans dégradation de la latence de traitement vocal.

### Security, Privacy & Sovreignety
- **NFR4 - Hébergement "Air-Gapped" / Local** : Les données ingérées par l'Agent Scribe (voix/texte) ne doivent jamais être envoyées vers des LLMs publics non-souverains (type OpenAI cloud). L'inférence doit être effectuée sur une infrastructure certifiée INPDP/HDS.
- **NFR5 - Authentification Renforcée** : L'accès au réseau DMI nécessite une authentification multi-facteurs (MFA) pour tous les professionnels de santé.
- **NFR6 - Chiffrement** : Les données médicales stockées dans la base PostgreSQL doivent être chiffrées au repos (AES-256) et en transit (TLS 1.3).

### Reliability & Availability
- **NFR7 - Disponibilité Générale** : Le système de dossier médical et l'API principale doivent garantir une disponibilité (uptime) de 99.9%.
- **NFR8 - Dégradation Gracieuse (Graceful Degradation)** : En cas d'échec ou d'indisponibilité momentanée du sous-système IA (LLM Scribe), le DMI doit rester 100% utilisable en mode "saisie manuelle classique" sans bloquer le médecin.

### Interoperability & Standards
- **NFR9 - Modèle de Données** : La modélisation de la base de données doit refléter fidèlement à 100% l'architecture des entités HL7 FHIR (Patient, Observation, Condition, Encounter, MedicationRequest).
- **NFR10 - Auditabilité (IHE ATNA)** : Toute insertion, modification, ou suppression, qu'elle soit faite par un humain ou par un Agent IA, doit générer un log inaltérable conforme au profil d'intégration IHE ATNA.




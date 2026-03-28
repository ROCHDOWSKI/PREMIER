---
stepsCompleted: ['step-01-validate-prerequisites']
inputDocuments: ['d:\Ibtigha\DMI\dev1\DMI\_bmad-output\planning-artifacts\prd.md', 'd:\Ibtigha\DMI\dev1\DMI\_bmad-output\planning-artifacts\architecture.md']
---

# DMI-MP - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for DMI-MP, decomposing the requirements from the PRD, UX Design if it exists, and Architecture requirements into implementable stories.

## Requirements Inventory

### Functional Requirements

FR1: Le médecin et le personnel administratif peuvent créer, rechercher, modifier et archiver un dossier patient.
FR2: Le médecin peut consulter et mettre à jour les antécédents médicaux, chirurgicaux et familiaux d'un patient.
FR3: Le médecin peut enregistrer et corriger les allergies et les intolérances médicamenteuses d'un patient.
FR4: Le système peut récupérer de manière asynchrone l'identité démographique d'un patient via une interface standardisée (IHE PDQ simulé/réel).
FR5: Le personnel administratif peut visualiser l'état d'avancement de la consultation d'un patient (En attente, En cours, Clôturé).
FR6: Le médecin peut démarrer, mettre en pause et arrêter l'enregistrement audio ambiant de la consultation médicale.
FR7: Le système peut transcrire le flux audio capturé en texte brut en temps réel.
FR8: Le médecin peut visualiser la transcription textuelle de la consultation s'afficher progressivement sur son interface.
FR9: L'Agent Scribe (intelligence artificielle) peut structurer le texte brut transcrit en une note clinique formatée selon le modèle SOAP (Subjectif, Objectif, Analyse, Plan).
FR10: Le système peut extraire et catégoriser les concepts médicaux pertinents depuis la note SOAP en codes standardisés (CIM-11, LOINC).
FR11: Le médecin peut examiner, modifier manuellement et valider la note clinique SOAP générée par l'Agent Scribe.
FR12: L'Agent Scribe peut extraire les intentions thérapeutiques du flux audio/texte et générer un brouillon d'ordonnance médicamenteuse.
FR13: Le médecin peut ajouter, modifier, ou supprimer les lignes de prescription médicamenteuse (posologie, durée, voie d'administration).
FR14: L'Agent Vigilance peut analyser de manière asynchrone le brouillon d'ordonnance et alerter le médecin en cas de conflit identifié avec les allergies connues du patient.
FR15: L'Agent Vigilance peut alerter le médecin des interactions médicamenteuses critiques potentielles identifiées dans la liste des traitements prescrits.
FR16: Le médecin doit pouvoir approuver (passer outre) ou modifier une prescription suite à une alerte émise par l'Agent de Vigilance avant la signature finale.
FR17: Le médecin peut signer numériquement l'ordonnance validée pour en garantir l'authenticité.
FR18: L'Agent Administratif peut analyser la note clinique SOAP finalisée pour proposer automatiquement une cotation/codification financière de l'acte médical (ex: codes d'actes).
FR19: Le médecin peut valider ou ajuster les propositions de cotation de l'Agent Administratif.
FR20: Le système peut générer les documents de facturation prêts pour l'export ou l'impression en fin de consultation.
FR21: Le personnel administratif peut initier une vérification de la validité de la couverture d'assurance d'un patient (hors intégration directe API de l'Etat pour la V1).
FR22: Le système peut générer un condensé simplifié des directives et du plan d'action (résumé patient) à partir de la note clinique finalisée.
FR23: Le système peut envoyer de manière automatisée ce résumé et une copie de l'ordonnance au patient via SMS et/ou e-mail sécurisé.
FR24: Le système peut envoyer un questionnaire ou message automatisé de suivi (ex : évaluation des symptômes, tolérance au traitement) au patient 48h après la consultation.
FR25: L'administrateur peut gérer les rôles et permissions d'accès au système (RBAC - médecin, secrétaire, admin).
FR26: Le médecin peut personnaliser ses listes de médicaments fréquents ou ses modèles/phrases types qu'il peut rajouter à sa guise.
FR27: L'administrateur peut accéder à un journal d'audit (Audit Trail / log) complet reprenant l'historique de chaque action ou accès au dossier, que ce soit par l'humain ou l'Agent IA.

### NonFunctional Requirements

NFR1: Le chargement initial (First Contentful Paint) de l'interface du DMI pour le médecin doit être < 2 secondes.
NFR2: Le temps total d'ingestion audio, analyse LLM et restitution de la note SOAP par l'Agent Scribe doit s'opérer en < 5 secondes, sans jamais bloquer ("freezer") l'interface utilisateur.
NFR3: Le système doit pouvoir supporter au minimum 500 médecins d'une même région dictant simultanément leurs consultations sans dégradation de la latence de traitement vocal.
NFR4: Hébergement "Air-Gapped" / Local, les données ingérées par l'Agent Scribe (voix/texte) ne doivent jamais être envoyées vers des LLMs publics non-souverains, l'inférence doit être effectuée sur une infrastructure certifiée INPDP/HDS.
NFR5: L'accès au réseau DMI nécessite une authentification multi-facteurs (MFA) pour tous les professionnels de santé.
NFR6: Les données médicales stockées dans la base PostgreSQL doivent être chiffrées au repos (AES-256) et en transit (TLS 1.3).
NFR7: Le système de dossier médical et l'API principale doivent garantir une disponibilité (uptime) de 99.9%.
NFR8: Dégradation Gracieuse: En cas d'échec ou d'indisponibilité momentanée du sous-système IA (LLM Scribe), le DMI doit rester 100% utilisable en mode "saisie manuelle classique" sans bloquer le médecin.
NFR9: La modélisation de la base de données doit refléter fidèlement à 100% l'architecture des entités HL7 FHIR (Patient, Observation, Condition, Encounter, MedicationRequest).
NFR10: Toute insertion, modification, ou suppression, qu'elle soit faite par un humain ou par un Agent IA, doit générer un log inaltérable conforme au profil d'intégration IHE ATNA.

### Additional Requirements

- L'architecture de données repose sur PostgreSQL avec JSONB pour stocker nativement les ressources FHIR.
- Communication en temps réel via WebSockets (Django Channels) pour streamer les réponses IA (Scribe/Vigilance).
- Traitement asynchrone des tâches lourdes via Celery (agent orchestrator).
- Utilisation de React.js pour l'application frontend SPA avec focus sur le Zéro-Clic.
- Docker & Docker Compose pour un déploiement sécurisé, prérequis HDS/INPDP.
- Intégration simulée des profils IHE PIX/PDQ pour la gestion démographique en MVP.
- Implémentation stricte d'un mécanisme de RAG ou base de règles déterministes.

### UX Design Requirements

N/A

### FR Coverage Map

FR1: Epic 1 - Dossier Patient CRUD
FR2: Epic 1 - Antécédents Patient
FR3: Epic 1 - Allergies Patient
FR4: Epic 1 - Interop PDQ
FR5: Epic 1 - Statut Consultation (File d'Attente)
FR6: Epic 2 - Capture Audio
FR7: Epic 2 - Transcription Texte
FR8: Epic 2 - UI Streaming Texte
FR9: Epic 2 - Génération SOAP

FR10: Epic 2 - Extraction Concept (CIM11/LOINC)
FR11: Epic 2 - Validation SOAP Médecin
FR12: Epic 3 - Brouillon Ordonnance LLM
FR13: Epic 3 - Modification Ordonnance
FR14: Epic 3 - Alerte Allergies (Vigilance)
FR15: Epic 3 - Alerte Interactions Médicamenteuses
FR16: Epic 3 - Override Alerte
FR17: Epic 3 - Signature Numérique
FR18: Epic 4 - Suggestion Cotation
FR19: Epic 4 - Validation Cotation
FR20: Epic 4 - Génération Document Facturation
FR21: Epic 4 - Vérification Droits Patient
FR22: Epic 5 - Synthèse Patient simplifiée
FR23: Epic 5 - Envoi SMS/Email
FR24: Epic 5 - Questionnaire de suivi J+2
FR25: Epic 6 - Gestion RBAC
FR26: Epic 6 - Modèles et Favoris
FR27: Epic 6 - Journal d'Audit ATNA

## Epic List

### Epic 1: Fondations Patient et Métadonnées Imagerie (HIS/PDQ & FHIR Core)
Le médecin et la secrétaire peuvent inscrire, réconcilier (via IHE PDQ simulé/réel) et gérer le profil médical d'un patient. La base de données FHIR est conçue dès le départ pour supporter les ressources d'imagerie (DiagnosticReport, ImagingStudy) afin de ne pas bloquer les futures intégrations PACS.
**FRs couverts:** FR1, FR2, FR3, FR4, FR5

### Epic 2: Consultation "Zéro-Clic" : Ingestion et Note Clinique (Agent Scribe) 
Le médecin réalise son examen physique pendant que le système génère en temps réel, de manière asynchrone, une note SOAP structurée (CIM-11/LOINC). Ce périmètre s'arrête strictement à la documentation clinique (le diagnostic).
**FRs couverts:** FR6, FR7, FR8, FR9, FR10, FR11

### Epic 3: Boucle Thérapeutique : Prescription Intelligente & Agent de Vigilance
Le système IA suggère un brouillon d'ordonnance basé sur le SOAP (Epic 2 ou via données mockées). L'Agent Vigilance analyse ces intentions thérapeutiques silencieusement contre les allergies/interactions. Le médecin valide de manière sécurisée et signe numériquement l'ordonnance.
**FRs couverts:** FR12, FR13, FR14, FR15, FR16, FR17

### Epic 4: Facturation Automatisée et Agent Administratif
L'acte clinique (issu de l'Epic 2 ou mocké) est automatiquement transformé en codes financiers pour générer une facturation sans effort pour la secrétaire.
**FRs couverts:** FR18, FR19, FR20, FR21

### Epic 5: Suivi Patient et Communication Asynchrone
Le système génère des résumés vulgarisés et transmet de manière automatisée et sécurisée les documents (ordonnances, etc.) au patient par SMS/E-mail, avec un suivi à J+2.
**FRs couverts:** FR22, FR23, FR24

### Epic 6: Sécurité, Auditabilité (ATNA) et Personnalisation
Mise en place de la traçabilité inaltérable des logs (humains et agents IA - IHE ATNA) et de la gestion fine des droits d'accès (RBAC) pour garantir que l'application est prête pour un déploiement HDS/INPDP.
**FRs couverts:** FR25, FR26, FR27

### Epic 7: Intégration Hospitalière Imagerie (IHE RIS/PACS & Orthanc)
Le médecin interroge un serveur PACS (Orthanc, via DICOM/WADO ou IHE XDS-I.b) pour visualiser instantanément les examens radiologiques dans sa station, clôturant la boucle Order Entry -> Review Workstation.
**FRs couverts:** Architecture Additionnelle, IHE/PACS Vision

## Epic 2: Consultation "Zéro-Clic" : Ingestion et Note Clinique (Agent Scribe)

Le médecin réalise son examen physique pendant que le système génère en temps réel, de manière asynchrone, une note SOAP structurée (CIM-11/LOINC). Ce périmètre s'arrête strictement à la documentation clinique (le diagnostic).

### Story 2.1: Enregistrement Audio Web (Dictaphone)

As a médecin,
I want pouvoir dicter la consultation via le navigateur (démarrer/pause/arrêt),
So that je puisse garder les mains libres et regarder le patient tout en numérisant les échanges (FR6).

**Acceptance Criteria:**

**Given** un microphone autorisé par le navigateur sur la vue Consultation
**When** je clique sur "Démarrer"
**Then** l'audio est capturé en segments via Web Audio API
**And** un indicateur visuel confirme que l'écoute est en cours
**And** si je clique sur pause, l'enregistrement s'arrête temporairement sans perdre l'historique de la session.

### Story 2.2: Transcription Temps-Réel (Speech-to-Text)

As a médecin,
I want voir la transcription de mes paroles apparaître à l'écran,
So that je puisse m'assurer que l'Agent entend correctement le contexte de ma dictée (FR7, FR8).

**Acceptance Criteria:**

**Given** un enregistrement audio en cours
**When** je parle
**Then** des chunks de texte transcrit (brut) s'affichent sur l'écran en continu
**And** la latence d'affichage ne dépasse pas 2 secondes (NFR1).

### Story 2.3: Orchestration Asynchrone de l'Agent Scribe (Celery & WebSockets)

As a développeur système,
I want implémenter une communication WebSockets (Django Channels) couplée à Celery,
So that les appels au modèle LLM local pour structurer le texte ne bloquent pas l'UI du navigateur (NFR2).

**Acceptance Criteria:**

**Given** un bloc de texte transcrit envoyé au backend
**When** la tâche Celery demande au LLM de formater le texte en SOAP
**Then** le frontend ne gèle pas pendant le traitement LLM (pouvant prendre jusqu'à 5s)
**And** le résultat est "poussé" (streamé) vers le client React via WebSocket dès qu'il est prêt.

### Story 2.4: Génération et Visualisation du SOAP Structuré

As a médecin,
I want que le flot de texte brut soit automatiquement traduit en rubriques Subjectif, Objectif, Analyse, Plan,
So that je n'aie pas à organiser mes pensées après coup : le système pense pour moi (FR9, FR10).

**Acceptance Criteria:**

**Given** la fin d'une captation audio (ou l'envoi manuel d'un texte brut)
**When** l'Agent Scribe a fini de consommer la donnée
**Then** des sections éditables (S, O, A, P) apparaissent pré-remplies
**And** les termes médicaux majeurs (ex: Bronchite) sont pré-codés (tags CIM-11 ou LOINC suggérés visuellement).

### Story 2.5: La Dégradation Gracieuse de l'Editeur Clinique (Graceful Degradation)

As a médecin,
I want pouvoir continuer à saisir ma consultation via clavier si l'IA ou le réseau vient à échouer,
So that la technique ne bloque jamais mon acte médical (NFR8).

**Acceptance Criteria:**

**Given** la vue Consultation
**When** la WebSocket se déconnecte OU le service LLM renvoie une erreur (timeout > 5s)
**Then** l'interface affiche les blocs SOAP standards comme de simples champs textes modifiables
**And** le système propose la sauvegarde de ces champs via un appel API REST standard (fallback).

### Story 2.6: Validation M-o-T-L ("Medicine in the Loop") de la note SOAP

As a médecin,
I want pouvoir éditer et approuver formellement le résultat généré par l'Agent Scribe,
So that j'assume la responsabilité médico-légale du contenu enregistré au dossier (FR11).

**Acceptance Criteria:**

**Given** une note SOAP générée par IA
**When** je corrige manuellement un champ et clique sur "Valider la note" (One-click)
**Then** les données modifiées sont sauvegardées définitivement (FHIR `ClinicalImpression` / `Observation`)
**And** l'enregistrement devient en lecture seule pour la session de consultation en cours.

## Epic 3: Boucle Thérapeutique : Prescription Intelligente & Agent de Vigilance

Le système IA suggère un brouillon d'ordonnance basé sur le SOAP. L'Agent Vigilance analyse ces intentions thérapeutiques silencieusement contre les allergies/interactions. Le médecin valide de manière sécurisée et signe numériquement l'ordonnance.

### Story 3.1: Génération du Brouillon d'Ordonnance (LLM)

As a médecin,
I want que l'Agent extraie le plan thérapeutique pour proposer une ordonnance,
So that je n'aie pas à ressaisir les médicaments listés dans ma discussion (FR12).

**Acceptance Criteria:**

**Given** un bloc "Plan" défini dans la note SOAP
**When** le SOAP est complété
**Then** l'Agent génère une liste de médicaments structurée (Nom, Posologie, Durée)
**And** l'IU affiche cette liste comme un brouillon éditable.

### Story 3.2: Édition et Ajustement de l'Ordonnance

As a médecin,
I want pouvoir modifier manuellement le brouillon (ajouter, supprimer, ajuster posologie),
So that la prescription corresponde exactement à ma décision finale (FR13).

**Acceptance Criteria:**

**Given** le brouillon d'ordonnance ouvert
**When** je clique sur "Ajouter Médicament" ou modifie un champ existant
**Then** les changements s'appliquent immédiatement
**And** la ressource `MedicationRequest` (mock) est mise à jour localement.

### Story 3.3: Analyse Concurrentielle de Vigilance (Allergies)

As a médecin,
I want qu'un processus d'arrière-plan vérifie la toxicité de l'ordonnance,
So that je sois averti de toute contre-indication avec les allergies connues du patient (FR14).

**Acceptance Criteria:**

**Given** un nouveau médicament ajouté au brouillon
**When** je modifie la prescription
**Then** l'Agent Vigilance (via l'API) compare asynchronement la liste avec les `AllergyIntolerance`
**And** si conflit, une UI d'alerte rouge/visible apparaît sous le médicament concerné.

### Story 3.4: Analyse des Interactions Médicamenteuses

As a médecin,
I want que l'Agent Vigilance analyse les molécules entre elles,
So that je sois notifié d'interactions critiques potentielles (FR15).

**Acceptance Criteria:**

**Given** deux médicaments ou plus sur l'ordonnance
**When** une combinaison dangereuse est identifiée (via base de données/RAG simulé)
**Then** une alerte jaune/orange avertit d'une interaction (ex: Macrolides + Statines).

### Story 3.5: Validation et Contournement de l'Alerte (Override)

As a médecin,
I want pouvoir justifier et forcer la prescription malgré une alerte de Vigilance,
So that je garde mon autorité médicale sur des faux-positifs ou bénéfices/risques justifiés (FR16).

**Acceptance Criteria:**

**Given** une alerte de Vigilance active
**When** je clique sur "Ignorer l'alerte"
**Then** une modale me demande une courte raison (optionnelle/obligatoire)
**And** la prescription redevient valide (le log ATNA capte le bypass).

### Story 3.6: Signature Numérique et Validation Finale

As a médecin,
I want signer électroniquement mon ordonnance,
So that le document soit scellé, infalsifiable et prêt à l'emploi (FR17).

**Acceptance Criteria:**

**Given** une ordonnance finalisée sans alerte bloquante
**When** je saisis mon PIN ou clique sur "Signer" (Authentification contextuelle)
**Then** la ressource FHIR est marquée "completée"
**And** un PDF/document est généré avec QR code ou signature visuelle.

## Epic 4: Facturation Automatisée et Agent Administratif

L'acte clinique (issu de l'Epic 2 ou mocké) est automatiquement transformé en codes financiers pour générer une facturation sans effort pour la secrétaire.

### Story 4.1: Déduction Intelligente de la Cotation

As a secrétaire ou médecin,
I want que le système déduise les codes actes selon la complexité du SOAP,
So that j'évite de chercher manuellement la cotation dans les grilles tarifaires de la CNAM (FR18).

**Acceptance Criteria:**

**Given** un SOAP validé et signé
**When** je passe à l'onglet "Facturation"
**Then** l'Agent Administratif propose des codes de cotation (ex: CS, APC) avec la justification.

### Story 4.2: Interface de Validation de Facturation

As a médecin,
I want valider ou corriger la cotation proposée,
So that je garantisse la justesse comptable de mon acte (FR19).

**Acceptance Criteria:**

**Given** les propositions de l'Agent
**When** je valide ou modifie le montant/code
**Then** une ressource de facture interne est créée statuant le dû.

### Story 4.3: Génération de Feuille de Soins (ou équivalent numérisé)

As a secrétaire,
I want générer un document propre (PDF) reprenant l'acte et le paiement,
So that le patient l'utilise pour son remboursement (FR20).

**Acceptance Criteria:**

**Given** une facture validée
**When** je clique sur "Imprimer/Exporter"
**Then** le PDF formaté est généré et disponible en téléchargement.

### Story 4.4: Vérification des Droits du Patient

As a secrétaire,
I want renseigner un statut de couverture d'assurance,
So that la pré-qualification du remboursement soit correcte (FR21).

**Acceptance Criteria:**

**Given** la fiche du patient
**When** je renseigne le numéro d'assuré
**Then** le système enregistre les métadonnées (statut actif/inactif) pour la facturation.

## Epic 5: Suivi Patient et Communication Asynchrone

Le système génère des résumés vulgarisés et transmet de manière automatisée et sécurisée les documents au patient par SMS/E-mail, avec un suivi à J+2.

### Story 5.1: Génération du Résumé de Plan d'Action Patient

As a patient,
I want recevoir une synthèse simple de ce que je dois faire,
So that je ne me base pas uniquement sur des notes médicales complexes (FR22).

**Acceptance Criteria:**

**Given** un plan médical (SOAP) rédigé
**When** la consultation est clôturée
**Then** un résumé simple est généré automatiquement (simplifié par LLM).

### Story 5.2: Notification Multi-Canal Sécurisée

As a système,
I want envoyer via SMS ou email un lien d'accès sécurisé,
So that le patient puisse récupérer ses documents sans créer de compte complexe (FR23).

**Acceptance Criteria:**

**Given** la clôture et génération des PDF
**When** les coordonnées patient sont enregistrées
**Then** un lien éphémère à usage unique (Magic Link ou token OTP) lui est transféré (mocké via console ou service d'email passif).

### Story 5.3: Orchestration du Suivi J+2 (Questionnaire)

As a médecin,
I want que le système envoie seul un Check-up à J+2,
So that j'aie une visibilité asynchrone sur l'efficacité de mon traitement (FR24).

**Acceptance Criteria:**

**Given** une tâche Celery Batch
**When** 48h s'écoulent après la consultation
**Then** si l'option était cochée, le système trigger un envoi de SMS demandant au patient (1-5) comment il se sent.
**And** les réponses s'afficheront dans le dashboard DMI.

## Epic 6: Sécurité, Auditabilité (ATNA) et Personnalisation

Mise en place de la traçabilité inaltérable des logs (humains et agents IA - IHE ATNA) et de la gestion fine des droits d'accès (RBAC).

### Story 6.1: Role-Based Access Control (RBAC) Implémentation

As a développeur système,
I want sécuriser les routes API et UI via JWT selon les rôles (Médecin, Secrétaire, Admin),
So that une secrétaire ne puisse pas signer d'ordonnance (FR25).

**Acceptance Criteria:**

**Given** un token d'authentification valide
**When** un utilisateur accède à un Endpoint protégé
**Then** le système vérifie le rôle (is_doctor, is_staff)
**And** refuse l'accès avec une 403 Forbidden le cas échéant.

### Story 6.2: Personnalisation des Préférences Thérapeutiques

As a médecin,
I want créer des favoris pour mes prescriptions récurrentes,
So that je sauve du temps sur les modifications de brouillon (FR26).

**Acceptance Criteria:**

**Given** un profil Médecin connecté
**When** je sauvegarde une prescription "Maison"
**Then** elle est disponible dans mon auto-complétion au moment d'éditer le brouillon LLM.

### Story 6.3: Infrastructure d'Audit (IHE ATNA Mock)

As a système ou administrateur,
I want tracer chaque interaction DB dans une table d'audit immuable,
So that l'entreprise de santé puisse enquêter en cas d'effraction ou de biais IA (FR27).

**Acceptance Criteria:**

**Given** toute modification d'une entité FHIR
**When** l'action se produit (par utilisateur REST ou Celery Worker)
**Then** une ligne `AuditLog` est créée (UUID, ActorID, ActionType, Timestamp, DataAvant/Après).

## Epic 7: Intégration Hospitalière Imagerie (IHE RIS/PACS & Orthanc)

Le médecin interroge un serveur PACS (Orthanc) pour visualiser instantanément les examens radiologiques dans sa station.

### Story 7.1: Interrogation du Registre d'Imagerie (IHE XDS-I.b)

As a médecin,
I want vérifier si un patient possède des radiographies antérieures à l'hôpital,
So that je puisse les commander sans quitter mon interface (Epic 7 Vision).

**Acceptance Criteria:**

**Given** un identifiant patient
**When** je clique sur "Consulter Imagerie"
**Then** le backend envoie une requête DICOM Q/R à un serveur de test (ex: Orthanc simulé)
**And** la liste des listes d'études (`ImagingStudy` FHIR) est affichée.

### Story 7.2: Visualisation Web DICOM basique

As a médecin,
I want afficher une miniature ou accéder au viewer WADO du PACS,
So that je puisse constater moi-même la radio du patient.

**Acceptance Criteria:**

**Given** un `StudyInstanceUID` retourné par la recherche
**When** je clique sur l'examen
**Then** une URL construite selon le standard WADO s'ouvre via l'intégration React, permettant le rendu DICOM.


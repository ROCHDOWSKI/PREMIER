---
stepsCompleted: [1, 2, 3, 4, 5]
inputDocuments:
  - "c:\\Users\\chihe\\Documents\\Cursor\\DMI-MP\\_bmad-output\\planning-artifacts\\bmm-research-plan.md"
  - "c:\\Users\\chihe\\Documents\\Cursor\\DMI-MP\\docs\\Architecture SI Santé Première Ligne (1).mht"
  - "c:\\Users\\chihe\\Documents\\Cursor\\DMI-MP\\docs\\CDC DMI.htm"
  - "c:\\Users\\chihe\\Documents\\Cursor\\DMI-MP\\docs\\Conception et réalisation d.htm"
  - "c:\\Users\\chihe\\Documents\\Cursor\\DMI-MP\\_bmad-output\\planning-artifacts\\bmm-market-analysis.md"
  - "c:\\Users\\chihe\\Documents\\Cursor\\DMI-MP\\_bmad-output\\planning-artifacts\\bmm-competitor-review.md"
date: 2026-03-11
author: Pr Chihebeddine ROMDHANI
---

# Product Brief: DMI-MP

<!-- Content will be appended sequentially through collaborative workflow steps -->

## Résumé Exécutif

DMI-MP est un Dossier Médical Informatisé (DMI) web de nouvelle génération destiné à la médecine de première ligne. Son objectif est de transformer les logiciels médicaux passifs en assistants proactifs grâce à l'intégration native d'une architecture HL7 FHIR (R4/R5) et d'un système multi-agents d'Intelligence Artificielle (IA Agentique). Le système automatise les tâches cliniques et administratives (structuration des notes, surveillance des prescriptions, génération de documents) permettant au médecin généraliste de se recentrer sur la relation avec son patient, tout en assurant une interopérabilité totale avec l'écosystème de santé.

---

## Vision Centrale

### Problème à résoudre
Historiquement, on attend du médecin de première ligne qu'il soit le "traducteur" ou le "secrétaire" entre la réalité clinique du patient et la base de données informatique. Cette contrainte fondamentale  le fait de devoir "remplir" un logiciel  détruit au quotidien l'essence même de l'acte médical (l'écoute et la décision). Parallèlement, l'industrie a construit ces outils comme des silos imperméables, ignorant la fluidité fondamentale du parcours de soin du patient au sein de l'écosystème médical global (manque d'interopérabilité sémantique native absolue).

### Impact du problème
Le médecin généraliste passe une part démesurée de son temps à la documentation clinique ou administrative au détriment du soin médical. Par ailleurs, le manque d'interopérabilité entraîne des ressaisies manuelles coûteuses et génératrices d'erreurs, entravant la continuité des soins et l'intégration fluide de la pratique dans réseau global de soins de santé (spécialistes, laboratoires, dossiers partagés).

### Pourquoi les solutions existantes sont insuffisantes
- **Silos de données :** Ils utilisent des modèles propriétaires qui compliquent le partage de l'information (absence d'adoption native de FHIR).
- **Passivité :** Ce sont de simples entrepôts de données qui exigent du médecin une navigation complexe pour toute vérification clinique.
- **IA Limitée :** Les outils d'IA traditionnels sont prédictifs (suggestions de diagnostic) mais non autonomes (ils n'exécutent pas de processus complets pour l'utilisateur).

### Solution Proposée
Un changement de paradigme complet : passer du logiciel passif ("entrepôt de données") au collaborateur autonome. DMI-MP est pensé organiquement autour du standard universel de l'échange de données médicales (HL7 FHIR R4/R5). Plutôt que de forcer le médecin à apprendre et à structurer des processus pour le logiciel, ce sont des **"Agents IA spécialisés"** qui écoutent (Agent Scribe), analysent les requêtes (Agent Vigilance), et préparent la conclusion codifiée (Agent Administratif) en arrière-plan. Le praticien ne "saisit" plus son compte-rendu ; il *valide* et modifie la proposition d'un DMI qui a travaillé de concert avec lui.

### Différenciateurs Clés
- **Le DMI Invisible face au DMI Formulaire :** Conception UX minimale qui déplace la charge cognitive vers les Agents IA en coulisses (via Function Calling et LLM), restituant un maximum de temps médical dédié au patient.
- **Le DMI comme Nœud Natif (Architecture FHIR First) :** Au lieu d'avoir un logiciel avec un "module d'export", la base de données (PostgreSQL via Django) **EST** la nomenclature FHIR pure (Concepts mappés sur CIM-11 et LOINC). Linteropérabilité (RIS, PACS, HIS, API CNAM) nest pas une option ajoutée, mais le langage maternel de l'application. 
- **Sécurité et Traçabilité Militaires prêtes pour la production :** Adhésion sans compromis aux profils IHE et conformité légale stricte (ATNA, INPDP), construisant une solution fiable en termes de souveraineté et d'architecture.

### Principes de Gouvernance de l'IA, Ergonomie & Architecture
- **Latence asynchrone et Prudence Clinique :** Les requêtes des "Agent Scribe" et "Agent Administratif" sont conçues de manière asynchrone pour ne jamais bloquer l'expérience utilisateur ou geler la consultation. Parallèlement, l'Agent Vigilance bénéficie d'une approche hybride et stricte garantissant zéro faux négatif, privilégiant une prudence sécuritaire absolue.
- **Le DMI propose, le Médecin dispose :** L'interface doit concevoir l'interaction Agentique comme une revue de validation à la contrainte cognitive minimale ("Human-in-the-Loop"). Les agents structurent et codent, mais l'acte de s'engager médicalement reste un clic ou une correction visuelle ergonomique venant du praticien (pas d'opacité).
- **Protection Souveraine des Flux Agentiques :** La confidentialité n'est pas uniquement garantie sur le stockage de données via PostgreSQL/FHIR, mais s'étend à l'orchestration des prompts LLM (LangChain). Les flux vers l'IA doivent strictement respecter la réglementation locale INPDP.
- **Synchronisation Sécurisée Patient-Médecin :** Les bénéfices du traitement autonome de l'agent bénéficient directement au patient. Ce dernier reçoit en temps réel les documents via un portail dédié.

---

## Utilisateurs Cibles

### Utilisateurs Principaux

**1. Le Médecin Généraliste de Première Ligne (ex: Dr. Amine)**
- **Contexte & Rôle :** C'est le cœur du système. Il voit entre 30 et 50 patients par jour. Il est débordé, fatigué de passer 2h le soir à clôturer ses dossiers, rédiger des courriers d'adressage et facturer.
- **Le Problème Actuel :** La saisie informatique lui vole du temps précieux qu'il devrait consacrer à l'écoute et à l'examen clinique de son patient. Il jongle entre différents logiciels non interopérables pour la facturation, la prise de notes et les alertes médicamenteuses (qui génèrent souvent de l'"alert fatigue").
- **Le Succès pour lui :** La disparition du clavier ("zéro-clic"). Que la fin de sa journée d'auscultation soit *réellement* la fin de sa journée de travail.
- **"Aha! Moment" :** En fin de consultation clinique, il se tourne vers l'écran et découvre que l'Agent Scribe a généré une note SOAP parfaite, codée CIM-11/LOINC, accompagné d'une proposition d'ordonnance et d'un courrier d'adressage. Il n'a plus qu'à cliquer pour valider.

**2. Le Patient (ex: Leila)**
- **Contexte & Rôle :** Le patient connecté, qui cherche de la réassurance, de la clarté et un suivi après être sorti du cabinet.
- **Le Problème Actuel :** Oublie souvent les directives médicales (jargon complexe), perd ses papiers, et se sent parfois abandonné dans la nature après un diagnostic générant de l'anxiété.
- **Le Succès pour elle :** Un accompagnement actif, de la prise de rendez-vous jusqu'à la rémission.
- **"Aha! Moment" (Avant) :** Lors de la prise de rendez-vous en ligne, le système (via le portail) prépare le triage et rappelle d'apporter l'échographie d'il y a un mois.
- **"Aha! Moment" (Après) :** La réception, dans les 48h suivant la consultation, d'un message SMS ou d'une notification du secrétariat virtuel prenant des nouvelles de manière automatisée (ex: "La fièvre est-elle tombée ? Tolérez-vous bien le médicament ?").

### Utilisateurs Secondaires

**3. Le Personnel Administratif / Secrétariat Médical (ex: Sana)**
- **Contexte & Rôle :** La colonne vertébrale du cabinet. Elle gère le standard, le flux, les cartes de mutuelle et le désamorçage de la salle d'attente.
- **Le Succès pour elle :** Gérer l'accueil humain (le sourire, la relation) en s'affranchissant du fardeau du secrétariat lourd (vérification des droits, recueil de papiers).
- **"Aha! Moment" :** Le patient se présente, et le DMI-MP affiche de manière anticipée l'état des droits et le dossier. Les cotations et actes sont déjà générés et prêts à être télétransmis la CNAM grâce à l'Agent Administratif qui a opéré suite à la consultation du médecin.

### Parcours Utilisateur Synthétique (Journée Fluidifiée)
1. **La Pré-Admission Guidée :** Le patient interagit avec un environnement en ligne qui qualifie l'urgence et prépare l'administratif.
2. **L'Accueil Zéro-Friction :** Le secrétariat accueille un patient dont le registre est déjà compilé (réconciliation IHE PIX/PDQ, droits vérifiés).
3. **La Consultation Augmentée :** Le médecin discute naturellement avec son patient. L'informatique capture et structure la note en direct (Agent Scribe). 
4. **La Validation Sécurisée :** Au moment de clore, le médecin vérifie les propositions. S'il prescrit un traitement délicat, l'Agent Vigilance émet un rappel intelligent basé sur le profil biologique complet du patient. 
5. **Le Continuum :** Les données partent en facturation automatique sans saisie supplémentaire. Le patient reçoit des instructions sur son portail et un suivi proactif 48h plus tard.

## Métriques de Succès et KPIs

### 1. Métriques de Succès Utilisateur (Médecin et Patient)
Pour évaluer l'impact direct sur la pratique et l'allègement véritable de la charge mentale, les indicateurs comportementaux primeront :
- **L'Éradication du "Pajama Time" (Travail post-consultation) :** Le pourcentage de dossiers clôturés *pendant* les heures d'ouverture par rapport à ceux complétés le soir ou le week-end. L'objectif est de s'approcher de 100%.
- **Le Taux de "Zéro-Retouche" (Zero-Touch Rate) :** Le pourcentage de notes, cotations et ordonnances générées par l'Agent Scribe et validées par le médecin *sans aucune modification manuelle*.
- **Le Ratio Temps Écran / Temps Patient :** Le but n'est pas de réduire le temps de la consultation, mais de garantir qu'une majorité du temps est allouée au contact humain et clinique.

### 2. Objectifs Business et Écosystème (Décideurs & CNAM)
Pour qu'un pilote de 6 mois devienne une évidence à déployer à grande échelle, le DMI-MP doit prouver sa viabilité opérationnelle et financière :
- **Taux de Conformité et Réduction des Rejets (Impact Financier) :** Grâce au codage automatisé et fiable, le taux de dossiers rejetés pour erreurs de cotation ou anomalies d'identification par la CNAM doit être extrêmement faible.
- **Délai de Prise en Charge Administrative (Secrétariat) :** Réduction drastique du temps d'enregistrement à l'arrivée (Désengorgement de la salle d'attente grâce à la réconciliation PIX/PDQ amont).
- **Taux d'Adhésion Active (Stickiness) :** Le pourcentage d'utilisateurs pionniers qui maintiennent une utilisation quotidienne des fonctions agentiques avancées (J+30, J+90, J+180).

### 3. Les 4 KPIs "Étoile du Nord" (North Star Metrics)
Le tableau de bord stratégique se concentrera sur 4 indicateurs fondamentaux :
1. **Taux d'acceptation des suggestions IA :** Objectif de validation sans retouches > 80%.
2. **Temps administratif moyen par patient :** Objectif de réduction de 50 à 70% par rapport à un DMI classique.
3. **Taux de rejets de facturation / non-conformité CNAM :** Objectif < 2%.
4. **Score d'Effort Utilisateur (Customer Effort Score - CES) :** Évaluation régulière basée sur le sentiment de l'effort cognitif et logiciel ("Sur une échelle de 1 à 5, quel effort avez-vous fournir pour gérer l'informatique aujourd'hui ?")

### 4. Rappel des Exigences Non Fonctionnelles Techniques
- Temps d'accès initial au dossier patient < 2 secondes.
- Traitement de bout en bout d'une note clinique par l'Agent Scribe < 5 secondes.
- Accès à toute information d'interface en 3 clics maximum (pour ne pas casser le parcours UX).
- Disponibilité générale du système : 99,5 %.

## Périmètre du MVP (Scope) & Vision Future

### 1. Le Périmètre du MVP (V1) : Le "Must-Have" absolu
Dans cette V1, on se concentre à 100 % sur la consultation en présentiel. C'est là que se trouve le plus gros volume de patients et la plus forte charge mentale.

- **Le Socle Technique :** Une architecture robuste respectant les standards d'interopérabilité (FHIR) et une base de données sécurisée (PostgreSQL). Il faut veiller à ce que les fondations soient prêtes pour l'échelle dès le premier jour, même si l'interface est minimaliste.
- **Dossier Patient Basique (CRUD) :** Identité, antécédents, allergies, constantes vitales. Rien de superflu.
- **L'Agent Scribe IA (Le Cœur du MVP) :** C'est la star de la V1. Il doit être capable d'écouter la consultation via le micro de l'ordinateur, de générer une note structurée (SOAP) et de préparer un brouillon d'ordonnance. C'est le différenciateur.
- **L'Agent de Vigilance (Niveau 1) :** Une vérification silencieuse et basique des interactions médicamenteuses ou des allergies majeures lors de la validation de l'ordonnance pré-remplie par le Scribe.
- **La Téléconsultation (Jitsi) :** Intégrer la vidéo, gérer les flux réseau, les problèmes de caméra des patients... c'est un projet dans le projet. Dans un premier temps, le DMI-MP écoute les consultations physiques.

### 2. Hors Périmètre (Ce qu'on retarde consciemment pour la V1)
C'est ici qu'il faut être fort face aux décideurs. Ces fonctionnalités sont géniales, mais elles risquent d'enliser le développement du prototype :

- **L'intégration API officielle CNAM / Assurances :** Se connecter aux systèmes étatiques ou aux caisses d'assurance demande des délais administratifs, des certifications et des tests de sécurité complexes. Pour le MVP, l'Agent Administratif génère les bons codes et prépare les feuilles de soins/ordonnances, mais la télétransmission ou la vérification des droits se fait par le circuit classique du cabinet.
- **Le Portail Patient Interactif :** Pas d'application à télécharger pour le patient au stade du MVP. L'interaction se limite à l'envoi automatisé d'un SMS ou d'un email (récapitulatif ou rappel) post-consultation.

### 3. La Vision Future (La Roadmap : V2 et au-delà)
Si le pilote V1 prouve que les médecins gagnent 2 heures par jour et que les données cliniques sont impeccablement structurées, la suite devient une évidence stratégique.

**La V2 (L'Écosystème Connecté) :** 
- **Intégration du module Jitsi :** Le Scribe IA écoute désormais les téléconsultations avec la même efficacité qu'en présentiel.
- **L'Agent Administratif connecté :** Intégration réelle avec les API de la CNAM pour la vérification des droits en temps réel et la facturation directe.
- **L'Espace Patient complet :** Prise de rendez-vous intelligente, dépôt de documents.

**La V3 (Politique de Santé Publique & Interopérabilité Avancée) :**
- **Connexion Hospitalière :** Interfaçage avec le système d'information hospitalier (SIH), notamment les systèmes RIS/PACS pour visualiser directement l'imagerie médicale (IRM, scanners) depuis le cabinet de première ligne, et faciliter la continuité des soins vers les urgences ou la réanimation.
- **IA Prédictive et Santé Populationnelle :** Le DMI-MP, déployé à grande échelle, devient un outil de veille sanitaire. Les agents IA agrègent les données anonymisées pour détecter des clusters épidémiques en temps réel ou évaluer l'efficacité de la prise en charge des maladies chroniques à l'échelle d'une région.

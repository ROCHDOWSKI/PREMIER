---
stepsCompleted:
  - 1
  - 2
  - 3
  - 4
  - 5
  - 6
  - 7
  - 8
  - 9
  - 10
  - 11
  - 12
  - 13
  - 14
lastStep: 14
inputDocuments:
  - "d:\\Ibtigha\\DMI\\dev1\\DMI\\_bmad-output\\planning-artifacts\\prd.md"
  - "d:\\Ibtigha\\DMI\\dev1\\DMI\\_bmad-output\\planning-artifacts\\architecture.md"
  - "d:\\Ibtigha\\DMI\\dev1\\DMI\\_bmad-output\\planning-artifacts\\epics.md"
  - "d:\\Ibtigha\\DMI\\dev1\\DMI\\_bmad-output\\planning-artifacts\\product-brief-DMI-MP-2026-03-11.md"
---

# UX Design Specification DMI-MP

**Author:** ibtigha
**Date:** 2026-03-15

---

## Executive Summary

### Project Vision

Le DMI-MP est un Dossier Médical Informatisé web dont le but est d'éradiquer la charge mentale administrative des médecins généralistes. Prenant le contre-pied des logiciels de saisie traditionnels, il s'appuie sur une interface vocale "Zéro-Clic" et un système multi-agents asynchrone qui écoute la consultation pour générer, structurer (format SOAP) et coder automatiquement les données médicales. L'objectif ultime est que le praticien regarde son patient plutôt que son écran, et se contente de valider le travail généré en fin de parcours.

### Target Users

- **Médecin de Première Ligne (Personna : Dr. Amine)** : Utilisateur principal, en recherche d'efficacité et de réduction de son "Pajama Time". A besoin d'une interface non intrusive, permettant un retour visuel rapide de l'IA et validant les actes en un clic.
- **Secrétaire Médicale (Personna : Sana)** : Utilisatrice orientée logistique et accueil. Son interface doit lui permettre de suivre le flux des consultations, de réconcilier les dossiers patients (IHE PDQ) et d'éditer la facturation générée par l'IA sans effort de saisie.
- **Patient Connecté (Personna : Leila)** : Utilisateur final asynchrone, réceptionnant des résumés vulgarisés et ses prescriptions de manière sécurisée sans application lourde (SMS/Lien web).
- **Administrateur IT (Personna : Adel)** : Superviseur de l'infrastructure nécessitant une interface claire pour gérer les droits (RBAC) et l'auditabilité des logs (ATNA).

### Key Design Challenges

- **UI en Tâche de Fond** : Concevoir un écran clinique qui ne demande aucune interaction motrice pendant la durée de la consultation médicale, tout en montrant visuellement (streaming) que l'Agent Scribe écoute et comprend.
- **Dégradation Gracieuse de l'IA** : Assurer une transition fluide et évidente vers des composants d'édition de texte classique si le sous-système IA échoue ou manque de contexte, évitant de bloquer l'acte médical.
- **Ergonomie du "Human-in-the-Loop"** : Les modales d'approbation (Validation du SOAP, des Ordonnances et des Alertes de Vigilance) doivent être explicites et engageantes pour la responsabilité médico-légale de l'humain, sans recréer la friction de clic d'un système classique.

### Design Opportunities

- **Composant de Streaming Visuel "Scribe"** : Innover avec un composant d'interface divisé (split-screen dynamique) montrant la transcription brute d'un côté et son assemblage en note structurée (Subjectif, Objectif, Analyse, Plan) de l'autre en temps réel.
- **Résolution Intuitive des Conflits Médicamenteux** : Transformer l'alerte d'interaction médicamenteuse d'un simple "Pop-up intrusif" vers une UI de suggestion de thérapies alternatives portées par le contexte du patient.

## Core User Experience

### Defining Experience

L'expérience fondamentale du DMI-MP repose sur la transformation du médecin de "secrétaire médical de luxe" à "décideur". L'action centrale est de mener une consultation clinique naturellement, l'attention focalisée sur le patient, puis de procéder à une révision rapide et une validation en "Un Clic" des données médicales structurées de manière autonome par l'IA (SOAP, Ordonnance, Cotation).

### Platform Strategy

- **Application Web "Desktop-First"** (Single Page Application en React), optimisée pour des résolutions d'écrans de cabinet médical et nécessitant une gestion irréprochable des APIs web modernes (MediaStream Recording API pour le microphone, WebSockets pour le streaming temps réel de l'inférence LLM).
- **Navigation au Clavier et Souris** : Conçue pour une efficacité maximale sur poste de travail classique.

### Effortless Interactions

- **L'Enregistrement Ambiant** : Un simple grand bouton persistant pour démarrer/mettre en pause la captation.
- **Mise en page Auto-Générée** : Le médecin ne sélectionne jamais le champ "Antécédents" ou "Prescription" pour écrire dedans ; il parle, l'IA détermine l'intention et remplit contextuellement les bonnes sections.
- **Alertes Non Bloquantes** : L'Agent de Vigilance signale les interactions ou allergies par des indicateurs visuels immédiats sous le médicament concerné (codage couleur intuitif) permettant un contournement (override) ou un changement instantané de traitement.

### Critical Success Moments

- **L'Émerveillement du Temps Réel** : Observer l'Agent Scribe transformer un texte brut décousu en format clinique SOAP structuré et codifié (CIM-11/LOINC) directement sous les yeux du praticien.
- **La Fin de Journée sans Dossier en Retard** : Clic final sur "Clôturer et Facturer", déclenchant l'Agent Administratif et supprimant virtuellement le temps de documentation post-consultation ("Pajama Time").
- **Dégradation Gracieuse Rassurante** : La transition transparente de l'interface magique "IA" vers une édition texte basique au clavier en cas de perte de connectivité, garantissant la poursuite perpétuelle de l'acte de soin.

### Experience Principles

1. **Le Logiciel comme Cerveau Périphérique** : Il opère toujours en arrière-plan et de manière asynchrone pour ne jamais geler ("freezer") le travail du praticien.
2. **Confiance et Responsabilité ("Human-in-the-Loop")** : Le système ne prend jamais de décision légale seul ; il conçoit des brouillons d'une qualité telle que la validation humaine devient la norme rapide.
3. **Zéro-Friction, Hautes Performances** : Les réponses du système doivent paraître viscéralement rapides, avec un "First Contentful Paint" inférieur à 2 secondes et un streaming IA quasi instantané.

## Desired Emotional Response

### Primary Emotional Goals

1. **Soulagement / Apaisement (Relief)** : Réduire radicalement le stress cognitif lié à l'accumulation de retards administratifs ("Pajama Time").
2. **Confiance Absolue (Trust)** : Créer un environnement où le praticien a la certitude que l'IA ne commettra pas d'erreur indétectable, et que les données du patient sont sécurisées.
3. **Sentiment de Maîtrise (Empowerment)** : Le praticien doit se sentir comme le "pilote" validant les décisions d'un copilote compétent, préservant son autorité et son expertise légale.

### Emotional Journey Mapping

- **Avant la consultation** : Sérénité face à la file d'attente. L'interface affiche l'identité du patient prête à être traitée sans aucun formulaire vierge anxiogène.
- **Pendant l'examen** : Hyper-focalisation et empathie humaine. La technologie doit s'effacer (UI très discrète) pour laisser place au regard et à l'écoute.
- **À la clôture** : Un mélange de surprise et d'accomplissement (L'"Aha! Moment"). L'impression magique que la corvée a été accomplie pour soi.
- **En cas de défaillance (Réseau/IA)** : Sécurité. Aucune panique car les champs redeviennent immédiatement éditables manuellement sans perte d'historique.

### Micro-Emotions

- **Transparence > Scepticisme** : Afficher un léger "glow" ou indicateur de "pensée" lorsque l'Agent Scribe cherche à formater le texte pour rassurer le médecin que le système écoute bien.
- **Contrôle > Anxiété** : Placer le bouton "Valider" (Human-in-the-Loop) en évidence pour acter que rien ne s'échappe de la clinique sans l'aval explicite de l'humain.
- **Assistance > Intrusion** : L'Agent Vigilance ne doit jamais bloquer agressivement l'écran, mais suggérer visuellement l'alerte sous forme d'avertissement qu'il est possible de justifier rapidement.

### Design Implications

- **Design Épuré et Minimaliste** : Utilisation d'infrastructures visuelles avec beaucoup d'espace blanc ("White space") pour induire le calme. Pas de tableaux ultra-denses ni de multitudes d'onglets.
- **Transitions Douces (Animations)** : Le passage fluide du texte brut au format SOAP structuré doit s'accompagner d'animations apaisantes, prouvant la stabilité de l'Action.
- **Indicateurs Visuels d'État clairs** : Les couleurs doivent être réservées à l'intention clinique : Vert (Validé/Sain), Orange (Interaction mineure), Rouge (Allergie bloquante). L'interface globale doit rester neutre (Niveaux de gris ou mode sombre soigné).

### Emotional Design Principles

1. **Calme par le Vide** : Si un élément d'interface n'est pas strictement nécessaire pour la validation finale, il est caché.
2. **Pardon Facile (Forgiveness)** : Toute modification apportée par le médecin sur le travail de l'IA annule facilement les saisies erronées de la machine, de manière fluide.
3. **Récompense Visuelle** : L'acte de validation et clôture du dossier doit se conclure par une micro-interaction gratifiante, marquant officiellement la libération mentale du praticien pour le patient suivant.

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

L'inspiration majeure pour le DMI-MP est **Doctolib**. 
Ce logiciel a réussi à s'imposer grâce à une fluidité technique (Single Page Application réactive) et une conception minimaliste qui tranche radicalement avec les logiciels médicaux "usines à gaz" d'anciennes générations. Il réussit à présenter des plannings denses tout en gardant une impression de clarté par l'usage intensif de l'espace blanc et de composants bien hiérarchisés.

### Transferable UX Patterns

**Modèles d'Interface et d'Interaction (Doctolib & Standards Web Modernes) :**

- **"Clean Canvas" (Design Visuel)** : Forte utilisation du "white space", couleurs neutres, ombres douces et typographie généreuse (sans-serif) pour réduire la fatigue visuelle du médecin en fin de journée.
- **En-tête Patient Persistant (Navigation)** : Fixation du "Bandeau Patient" (Nom, Âge, Alertes critiques/Allergies) en haut de l'écran durant toute la consultation. Le contexte médical n'est jamais perdu.
- **Notifications Non Obstructives (Interaction)** : Utilisation de "Toasts" (petits messages temporaires) pour confirmer la sauvegarde asynchrone ("Brouillon sauvegardé") de l'Agent Scribe sans interrompre la lecture.
- **Modales de Validation Épurées (Interaction)** : Au moment de requérir la signature médecin (Ordonnance) ou valider une alerte de vigilance, assombrir l'arrière-plan avec un focus absolu sur la décision clinique à prendre.

### Anti-Patterns to Avoid

- **L'Interface "Cockpit d'Avion"** : Éviter les tableaux de bord saturés d'icônes, d'onglets imbriqués et de petits boutons typiques des DMI monolithiques. Toujours privilégier la révélation progressive de l'information (Progressive Disclosure).
- **La "Fatigue des Alertes" (Pop-up Fatigue)** : Bannir formellement les fenêtres d'alerte modales standards du navigateur pour des événements mineurs.
- **Le "Mur de Champs Vides"** : Le médecin ne devrait jamais commencer sa consultation face à une page composée de 15 zones de text vides à remplir. L'interface initiale doit être apaisante et prête à se remplir dynamiquement par la voix.

### Design Inspiration Strategy

**Ce que nous Adoptons (Adopt) :**
- La clarté visuelle et la modernité des typographies (type Doctolib) pour construire la "confiance absolue" du praticien.
- L'approche SPA (Single Page Application) performante pour que l'outil paraisse aussi fluide et rapide que la pensée.

**Ce que nous Adaptons (Adapt) :**
- Le retour visuel de l'IA (Stream). Doctolib ne gère pas d'IA générative vocale. Nous devrons nous inspirer des interfaces conversationnelles (type ChatGPT/Claude) pour animer l'apparition dynamique du texte analysé par l'Agent Scribe et l'intégrer naturellement au style médical pur.

**Ce que nous Évitons (Avoid) :**
- Surcharger le médecin de clics inutiles de navigation. Notre but n'est pas qu'il "recherche la commande", notre but est que l'Action (la dictée) crée le composant.

## Design System Foundation

### 1.1 Design System Choice

Le socle d'interface utilisateur recommandé pour le développement du DMI-MP est **shadcn/ui** combiné à **Tailwind CSS**. 
Cette approche hybride ("Copy-Paste Component System" basé sur l'UI Headless Radix) permet d'avoir la vélocité d'une bibliothèque de composants tout en gardant 100% de contrôle sur le code source de présentation.

### Rationale for Selection

1. **Esthétique "Clinique" Minimale** : Le style par défaut de *shadcn/ui* (typographie Inter, fortes marges, bordures discrètes, variations de gris subtiles) correspond nativement à notre objectif de "Clean Canvas" (Inspiration Doctolib), permettant de commencer direct avec un style apaisant sans avoir à "dé-thémer" un framework trop marqué (comme Material Design).
2. **Accessibilité Navigable (a11y)** : Construit sur Radix UI primitives, chaque composant garantit une utilisation parfaite au clavier et la compatibilité avec les lecteurs d'écran. C'est une obligation légale et morale pour un logiciel médical.
3. **Propriété du Code** : Contrairement aux bibliothèques NPM classiques, les composants *shadcn/ui* vivent dans le code source du projet. Si nous devons créer une interaction "Zéro-Clic" ou un composant Scribe spécifique, nous pouvons modifier le composant originel sans être bloqués par l'API d'une librairie tierce.

### Implementation Approach

1. **Initialisation** : Configuration d'un projet React (Vite ou Next.js) avec Tailwind CSS.
2. **Importation Sélective** : Importation atomique des seuls composants nécessaires (Boutons, Modales, Toasts pour les alertes non bloquantes, Cartes pour les fiches médicaments).
3. **Typographie** : Utilisation d'une police système claire ou d'une web-font sans-serif très lisible (ex: *Inter* ou *Roboto*) garantissant une grande lisibilité des concepts médicaux complexes.

### Customization Strategy

- **Palette de Couleurs Fonctionnelle** : Le système sera globalement neutre (Blanc/Gris/Noir) pour laisser le "Design Pattern" spatial opérer. L'usage de la couleur sera strictement réservé à la sémantique de l'Action (ex: Bleu pour le bouton primaire) et du Statut Clinique (ex: Rouge pour les allergies, Orange pour les observations/IA, Vert pour les validations).
- **Densité Variable** : Les composants seront configurés pour offrir une densité aérée par défaut, évitant l'effet "Mur de texte" des DMI classiques.

## 2. Core User Experience

### 2.1 Defining Experience

L'expérience définissant le DMI-MP est **"L'Écoute Ambiante Transformatrice"**. C'est l'interaction continue où le médecin démarre l'enregistrement d'un simple clic au début de la consultation, oublie l'interface pour se concentrer sur son patient, et trouve à la fin de la séance un dossier (SOAP et prescriptions) impeccablement structuré par l'IA, prêt à être validé en un clic.

### 2.2 User Mental Model

**Modèle actuel :** La "Saisie fragmentée". Le médecin cherche l'information pertinente, trouve le champ correspondant dans l'UI, tape le texte, et répète. C'est une démarche active et cognitivement épuisante de data-entry.
**Nouveau Modèle (Souhaité) :** Le "Secrétaire Compétent Invisible". L'utilisateur parle avec fluidité, confiant que l'outil possède l'intelligence de catégoriser l'information sans directive explicite ("Mets ceci dans la section allergies").

### 2.3 Success Criteria

- L'utilisateur n'a pas besoin de regarder l'écran plus de 10% du temps pendant l'entretien clinique.
- Le délai (First Contentful Paint) entre la fin de la phrase orale et son apparition en texte brut (Speech-to-Text) est quasi nul (perceptible en temps réel).
- Le délai d'affichage asynchrone pour la structuration SOAP par l'Agent Scribe n'interfère pas (ne "freeze" jamais) avec le fil d'exécution UI.
- La révision et la modification d'un élément généré (ex: corriger le dosage du brouillon d'ordonnance d'une touche clavier) paraissent plus rapides qu'avoir tout saisi depuis zéro.

### 2.4 Novel UX Patterns

**Modèle à introduire "Le Split-Stream Dynamique" :**
Contrairement à un logiciel médical classique ou à ChatGPT (un simple feed linéaire), le DMI-MP utilise un "Split-Screen" (écran partagé). 
- *Côté Droit :* "Ce qui a été entendu" (Le log textuel streamé de la conversation brute).
- *Côté Gauche :* "Ce qui a été compris" (Les champs métier du DMI : Synthèse Patient, Note SOAP, brouillon de prescription qui "poppent" ou s'étoffent en direct). 
Ce modèle asymétrique démontre en temps réel l'intelligence du système et bâti la confiance avant même l'heure de la validation.

### 2.5 Experience Mechanics

1. **Initiation (Start)** : Le médecin clique sur un large bouton persistant "Démarrer Nouvelle Consultation" (Accompagné possiblement d'un raccourci matériel type Pédale ou touche F1).
2. **Phase Passive (Listen & Process)** : Pendant l'échange verbal, le bouton affiche un indicateur de statut "En écoute". L'UI s'enrichit textuellement dans les colonnes prévues sans scroll forcé ni clignotement distrayant.
3. **Phase de Feedback Actif (Alertes)** : Si une action dangereuse est prononcée (ex: contre-indication détectée par l'Agent Vigilance), un toast (notification de bas d'écran) ou un surlignage discret apparaît pour information immédiate, sans interrompre la dictée.
4. **Phase de Résolution (Review & Sign)** : En fin d'examen, le médecin clique sur le bouton primaire "Clôturer Consultation". L'UX bascule en "Mode Révision" : le texte brut disparaît, recentrant visuellement l'écran sur l'Ordonnance et la facturation générées, requérant l'approbation médico-légale explicite (MFA ou Clic) avant achèvement.

## Visual Design Foundation

### Color System

**Thème Principal : "Sérénité Médicale"**
Puisque nous n'avons pas de contraintes de charte, nous optons pour une palette orientée confort visuel et réassurance :
- **Couleur Primaire (Primary)** : Bleu Médical Intense (`#2563EB` ou Indigo). C'est la couleur de la confiance, utilisée uniquement pour les boutons d'action principale ("Démarrer l'écoute", "Signer") et pour indiquer l'état "actif/en cours".
- **Fonds (Background)** : Blanc absolu (`#FFFFFF`) pour l'espace de travail central ("Clean canvas"), et Gris très clair ("Slate-50" `#F8FAFC`) pour les zones latérales délimitant les panneaux Scribe/Dossier sans bordures dures.
- **Couleurs d'Intention (Sémantiques)** :
  - *Succès/Validation* : Vert doux (`#10B981`)
  - *Alerte/IA/Activité Asynchrone* : Un Orange ambré subtil ou Violet doux (indiquant au médecin que "L'IA est intervenue ici").
  - *Critique/Allergie* : Rouge brique affirmé (`#EF4444`) mais sans excès (pas de rouges flash agressifs).

### Typography System

**Choix des Fontes :**
- **Police Unique (Sans-Serif Moderne)** : `Inter` ou `System-ui` (San Francisco sur Mac, Segoe UI sur Windows). C'est le standard de lisibilité sur écran pour beaucoup de texte dense (Ordonnances, Résumés SOAP).
- **Hiérarchie Stricte** :
  - H1/H2 : Gras (Font-weight 600/700), utilisé pour les Noms des Patients et Sections principales.
  - Corps de texte (Body) : Dense mais aéré (Line-height 1.5, Font-weight 400). Les données médicales doivent être parfaitement lisibles (ex: distinguer facilement 10mg de 100mg).
- **Style Monospace occasionnel** : Pour l'affichage des identifiants médicaux ou des codes FHIR/LOINC lors du survol (pour les utilisateurs avancés/admin).

### Spacing & Layout Foundation

**La Métaphore du "Papier Blanc"** :
- **Espace (White Space) massif** : Utilisation d'un système d'espacement multiple de 4 ou 8 pixels (Tailwind par défaut). 
- Marges internes des composants (Padding) très généreuses (ex: `p-6` ou `p-8`) pour donner de la respiration (breathing room) aux fiches patients. L'absence de remplissage donne l'impression d'un logiciel "propre" et "rangé".
- **Bordures Douces** : Éviter les lignes noires séparatrices. Préférer de très légères ombres portées (box-shadow) ou un contraste de fond (`bg-white` vs `bg-slate-50`) pour séparer le flux "Speech-to-text" de la fiche clinique SOAP finale.

### Accessibility Considerations

- Le contraste de la police principale doit dépasser un ratio de `4.5:1` (WCAG AA minimum) : Utiliser un Gris anthracite presque noir (`#0F172A`) sur fond blanc ou gris clair.
- Toutes les zones et boutons générés par shadcn/ui devront pouvoir être atteignables vis la touche `Tab`, un impératif en conditions médicales urgentes.
- Pas de "communication purement colorée" : Les signalements d'alerte (allergies) auront, en plus de la couleur rouge, une icône signifiante et un message texte clair, afin de pallier au daltonisme de potentiels utilisateurs.

## Design Direction Decision

### Design Directions Explored

Durant la phase d'exploration (documentée via le prototype HTML interactif `ux-design-directions.html`), trois concepts majeurs ont été évalués pour aborder la problématique du DMI vocal avec IA :
1. **Concept 1 : Le "Classic Split"** : Séparation stricte (50/50) entre la transcription brute (le verbe) et la formulation SOAP structurée par l'IA. Priorise la pédagogie et la confiance visuelle.
2. **Concept 2 : Le "Floating Assistant"** : L'écran est un pur dossier médical ultra-propre (façon Doctolib). La transcription est cantonnée à un petit widget flottant. Priorise la clarté finale et présume une confiance aveugle en l'IA.
3. **Concept 3 : La "Timeline Clinique"** : Approche très radicale (sans formulaire), format chat structuré chronologiquement où l'IA interagit avec les dires du médecin en temps réel.

### Chosen Direction

La direction retenue pour l'implémentation du MVP est le **Concept 1 : "Le Classic Split" (Approche Outils Pro)** couplée à la finesse esthétique du Concept 2. 
Concrètement :
- L'écran sera divisé de manière asymétrique pendant la phase de dictée (40% Transcription brute Scribe / 60% Dossier structuré SOAP).
- Lors de la clôture, l'écran basculera en mode "Plein écran" (Focus mode) sur l'ordonnance et la cotation pour ne pas saturer l'espace lors de l'acte de validation légale.

### Design Rationale

**Pourquoi ce choix ?**
- **Pour bâtir la confiance ("Trust") :** Étant donné qu'il s'agit d'un produit "Brownfield" devant s'intégrer, et que les médecins sont par nature sceptiques face à la "boîte noire" de l'IA, le Split-Screen permet de jouer la carte de la transparence totale. Le médecin *voit* le lien direct entre ce qu'il a dit (panneau de droite) et ce que l'Agent Scribe en a déduit (panneau de gauche).
- **Mitigation du Risque (Dégradation Gracieuse) :** Si la connectivité au modèle LLM lâche, le Split-Screen permet au médecin de continuer à dicter (ou taper) dans le panneau de transcription brute sans perdre une miette de sa consultation, sauvegardant le flux de travail.
- L'approche "Timeline" (Concept 3) a été écartée pour le moment car elle s'éloigne drastiquement du format légal SOAP attendu par une potentielle intégration HDS/Cnam, et nécessite un changement total de modèle mental.

### Implementation Approach

Mettre en œuvre le motif de conception d'un **Panneau Latéral Rétractable (Side Panel/Drawer)** au niveau UI. 
- Utilisation des primitives de navigation React (ou CSS Grid dynamique) permettant de scinder l'écran en pleine consultation.
- Le volet de transcription (droite) comportera une "auto-scroll" fluide associée à un système de mise en évidence typographique (bold pour les symptômes reconnus par l'Agent d'Extraction).
- L'esthétisme "Doctolib" (Clean Canvas) sera garanti en n'utilisant aucune ligne de séparation solide (border) entre ces deux panneaux, mais plutôt une très subtile différenciation de couleur de fond (par exemple, le panneau de transcription en gris très léger `slate-50` et le dossier SOAP en blanc `white`).

## User Journey Flows

### 1. La Consultation Fluide ("Happy Path" IA Zéro-Clic)

Ce diagramme illustre le parcours principal où l'Agent Scribe et l'Agent Administratif opèrent sans accroc ni correction humaine nécessaire.

```mermaid
graph TD
    A[Écran d'Accueil: Liste Patients] -->|Clic sur 'Patient Suivant'| B[Dossier Patient: Chargement du Contexte]
    B -->|Bouton: 'Démarrer Consultation'| C((Enregistrement Vocal Actif))
    
    C -->|Médecin parle| D[Panneau Droit: Streaming Transcription Brute]
    C -->|IA Traite asynchrone| E[Panneau Gauche: Auto-remplissage SOAP]
    
    D -.->|Fin de l'entretien| F{Médecin clique 'Clôturer Consultation'}
    E -.->|Fin de l'entretien| F
    
    F -->|Basculement UI Plein Écran| G[Écran de Révision Focus]
    G -->|Vérification Visuelle OK| H[Bouton: 'Signer Ordonnance & Facturer']
    H -->|Transmission FHIR/Cnam| I[Retour automatique à l'écran d'accueil]
    
    style C fill:#dbeafe,stroke:#3b82f6,stroke-width:2px
    style E fill:#f0fdf4,stroke:#22c55e,stroke-width:1px
    style H fill:#2563eb,stroke:#1e40af,stroke-width:2px,color:#fff
```

### 2. Résolution Non-Bloquante de Conflit (Alerte Allergie)

Ce parcours modélise la façon dont le système "Human-in-the-Loop" gère une erreur potentielle (ici, l'IA détecte que le médecin a prescrit oralement un médicament auquel le patient est allergique).

```mermaid
graph TD
    A((Enregistrement Vocal Actif)) -->|Médecin dicte: 'Amoxicilline'| B[IA Extrait & Tente Prescription]
    B --> C{Validation Agent Vigilance}
    
    C -->|Allergie 'Pénicilline' détectée| D[Affichage Alerte Rouge sur la Ligne]
    
    D --> E{Action du Médecin}
    
    E -->|Réaction Orale: 'Ah non, annule, mets Macrolide'| F[Agent Scribe corrige automatiquement]
    E -->|Action UI: Clic sur 'Forcer la prescription'| G[Modale: Demande de motif de dérogation]
    E -->|Ignorer (Ne voit pas l'alerte)| H[Blocage au moment du 'Clôturer Consultation']
    
    F --> I[Mise à jour Ordonnance Visuelle]
    G -->|Motif validé| I
    H -->|Force la correction manuelle| I
    
    I --> J((Reprise normale de la dictée))
    
    style D fill:#fef2f2,stroke:#ef4444,stroke-width:2px,color:#b91c1c
    style C fill:#fffbeb,stroke:#f59e0b,stroke-width:1px
```

### Journey Patterns

À travers ces flux, voici les "Design Patterns" standards que nous appliquerons sur toute l'application :

- **Pattern de Validation Progressive** : Le système ne demande jamais la validation ("Signer", "Enregistrer") pendant que le patient est dans la pièce. Toute approbation légale est différée à l'écran final de clôture ("Focus Mode").
- **Pattern de Résolution Orale prioritaire** : La première méthode pour corriger une erreur de l'IA n'est pas la souris, mais la voix (ex: "Efface ce que je viens de dire..."). L'interface graphique est un "Plan B" (Fail-safe).
- **Pattern "Non-Modal"** : Bannissement des fenêtres pop-up (alertes JS natives) qui bloquent l'écran. Les alertes apparaissent sous leur objet clinique respectif.

### Flow Optimization Principles

1. **Le "Pajama Time" Killer** : Minimisation du temps post-consultation. Le bouton "Clôturer Consultation" déclenche asynchronement 3 actions (Génération PDF Ordonnance, Envoi à la Cnam, Codage de la note) sans faire attendre le médecin devant un cercle de chargement.
2. **Réduction de la Charge Cognitive (Cognitive Load)** : Au moment de l'écran de révision finale, le panneau de transcription, le menu latéral, et les historiques patients disparaissent. Seuls restent l'Ordonnance générée, la note SOAP finale, et l'Alerte Médicamenteuse s'il en reste une.

## Component Strategy

### Design System Components (shadcn/ui)

Pour maintenir la vélocité de développement (MVP), nous utiliserons les composants `shadcn/ui` de base pour tous les éléments ne relevant pas de l'innovation métier :
- **Navigation & Layout** : `Resizable` (pour notre "Classic Split" asymétrique), `Tabs` (pour l'historique), `ScrollArea`.
- **Formulaires "Fail-Safe"** : `Input`, `Textarea`, `Select`, `Label` (serviront dans l'éditeur manuel en cas de dégradation de l'IA).
- **Feedback & Validation** : `Button` (avec états `disabled/loading`), `Toast` (pour les micro-confirmations), `AlertDialog` (pour forcer la validation humaine des prescriptions).

### Custom Components (Composants Spécifiques IA)

Les éléments suivants ne sont pas standards et définissent la valeur unique du DMI-MP. Ils nécessitent une conception sur-mesure (Custom Frontend Engineering).

#### 1. Le "Scribe Microphone" (Composant Stateful)
- **Purpose** : Gérer l'état de l'enregistrement vocal (MediaRecorder) et indiquer de façon visuelle et apaisante que le système "écoute".
- **States** : Idle (Prêt), Recording (Animations d'ondes lumineuses), Processing (Chargement/Envoi au LLM), Error (Microphone coupé/Réseau).
- **Anatomy** : Un large bouton persistant. Ne doit pas ressembler à un simple "bouton de formulaire", c'est le cœur du système.
- **Micro-interactions** : Retour d'onde sonore (Soundwave animation) basé de préférence sur le volume d'entrée réel (Web Audio API) pour rassurer le médecin.

#### 2. Le "Live Transcript Feed" (Composant de Streaming)
- **Purpose** : Afficher la retranscription brute en temps réel (Speech-to-Text via WebSockets).
- **Interaction Behavior** : Doit intégrer un "Auto-scroll" en douceur vers le bas, mais s'arrêter automatiquement si le médecin scrolle vers le haut pour relire un élément passé. 
- **Content Guidelines** : Texte dense, nécessitant une typographie claire avec une hauteur de ligne généreuse.

#### 3. Le bloc "Medical Extract" (Composant Intelligent)
- **Purpose** : Afficher un élément structuré par l'IA (ex: Une posologie "Amoxicilline 1g matin et soir").
- **States** : Skeleton (En cours de rédaction IA), Draft (Non validé, bordure spécifique), Validated (Signé par le médecin), Highlighted (Visé par une alerte Vigilance).
- **Anatomy** : Semble être du texte brut de lecture la plupart du temps, mais se transforme en champ d'édition "Input" au simple clic (Pattern *Click-to-Edit*) pour appliquer la règle de correction rapide.

### Component Implementation Strategy

1. **Principes de Conception "Pousse-au-vide"** : Aucun composant "Custom" ne doit comporter de bordures lourdes ou d'effets 3D (Skeuomorphisme). Ils doivent s'intégrer de manière quasi invisible sur notre `Clean Canvas`.
2. **Accessibilité (A11y) dès la conception** : Le "Live Transcript Feed" devra inclure la propriété `aria-live="polite"` pour que les lecteurs d'écran puissent (si besoin) mentionner les mises à jour textuelles critiques sans spammer l'utilisateur.
3. **Séparation État/Vue** : Ces composants complexes (spécialement le microphone) devront être totalement découplés de l'état global (ex: Redux/Zustand) pour rester performants et éviter des re-rendus d'interface inutiles pendant le streaming.

### Implementation Roadmap

Pour sécuriser techniquement le projet, le développement des composants suivra cet ordre strict :

- **Phase 1 - L'Infrastructure de base** : Installation et thématisation (Couleurs "Sérénité Médicale", Typo "Inter") des composants `shadcn/ui` standards.
- **Phase 2 - R&D des Composants "Core"** : Développement du "Scribe Microphone" et du "Live Transcript Feed". Cela valide la faisabilité technique du streaming (WebSockets + UI réactive fluide).
- **Phase 3 - La Valeur Métier** : Création des blocs "Medical Extract" et de la logique de réconciliation d'état ("Ce texte correspond à cette donnée structurée").
- **Phase 4 - Le Polish** : Animations de transition (Framer Motion) pour éviter l'effet "Flash" quand les données IA apparaissent soudainement à l'écran.

## UX Consistency Patterns

### Button Hierarchy (Hiérarchie d'Action)

Pour le DMI-MP, la gestion clinique du bruit visuel est primordiale. Nous appliquons la règle stricte de **"Un seul bouton primaire par vue"**.

- **Primary Action (Bleu `#2563EB`)** : Strictement réservé à l'action qui fait avancer l'état légal ou chronologique du dossier (ex: *Démarrer Consultation*, *Signer et Clôturer*).
- **Secondary Action (Contour gris, fond transparent)** : Actions fréquentes mais non bloquantes (ex: *Ouvrir l'historique*, *Modifier le patient*).
- **Ghost/Icon Button (Sans fond, icône seule)** : Actions de micro-édition survolées (ex: *Icône crayon "Éditer"* sur une ligne de prescription).
- **Destructive Action (Rouge `#EF4444`)** : Actions à haut risque (ex: *Annuler la consultation en cours*, *Supprimer le document*). Doit **toujours** être accompagné d'une modale de confirmation.

### Feedback Patterns (Motifs de Retour)

Le médecin ne regarde presque pas l'écran, les retours doivent donc être catégorisés par niveau d'interruption :

1. **Information Asynchrone ("Toast Polite")** :
   - *Cas d'usage* : L'Agent Scribe a terminé un brouillon, sauvegarde automatique réussie.
   - *Comportement* : Petit encart (Toast) en bas à droite. Disparaît seul après 3 secondes. Ne demande aucune action.
2. **Alerte Contextuelle (Inline Warning)** :
   - *Cas d'usage* : Détection d'interaction médicamenteuse mineure, ou donnée vitale légèrement hors norme.
   - *Comportement* : Icône orange (⚠️) associée à du texte explicatif, intégrée *directement sous la ligne concernée*. Ne bloque pas la navigation.
3. **Alerte Bloquante (Modal Dialog)** :
   - *Cas d'usage* : Erreur fatale de réseau, allergie critique détectée empêchant la signature.
   - *Comportement* : Assombrissement total de l'écran derrière (Overlay). Oblige l'utilisateur à cliquer sur un bouton (ex: "J'accepte le risque" ou "Modifier").

### Form Patterns (Saisie Dégradée & Modification)

Bien que l'application soit conçue pour le vocal, l'édition manuelle reste toujours possible et doit obéir à ces règles :

- **Pattern "Click-to-Edit"** : La vue par défaut d'une note SOAP ressemble à du texte typographié plat. Le formulaire ("Input" ou "Textarea" encadré) n'apparait physiquement que lorsque le médecin clique sur le mot à modifier. Cela préserve l'aspect "Clean Canvas".
- **Auto-Save Universel** : Aucune vue n'a de bouton "Sauvegarder les modifications". La perte de focus sur un champ (événement `onBlur`) déclenche la sauvegarde distante.
- **Labels Visuels** : Toujours utiliser des étiquettes (Labels) persistantes au-dessus des champs, jamais uniquement des "Placeholders" internes qui disparaissent pendant la frappe (problème d'accessibilité).

### Medical Navigation Patterns (Mode Contextuel)

Le DMI a deux états de navigation distincts :

- **Global Navigation** : Le menu principal (Bureau temporel, Patients du jour, Statistiques) se trouve classiquement à gauche.
- **Consultation Lock-in (Focus Mode)** : Au moment où le médecin clique sur "Démarrer Consultation", la barre de navigation globale disparaît ou est grisée. Le bandeau patient se "colle" (Sticky) en haut. Toute sortie inopinée de l'écran déclenchera un avertissement : *"Attention, une consultation est en cours de captation"*.

### Empty States (États Vides)

Règle d'or : ne jamais afficher une page blanche angoissante au médecin ("Mur de champs vides").
- Si une section (ex: "Antécédents Chirurgicaux") est vide pour la première visite d'un patient, elle ne s'affiche pas ou affiche un texte d'état neutre : *"Aucun antécédent répertorié. (Dictez pour en ajouter)"*.

## Responsive Design & Accessibility

### Responsive Strategy

Le DMI-MP adopte une approche **"Desktop-First"** (Orientée Ordinateur de Bureau), ciblant le poste de travail principal du médecin, contrairement à la tendance web grand public "Mobile-First".

- **Desktop (Clinique) :** L'interface tire parti des grands écrans pour afficher le *Split-Screen* (Transcription + SOAP) en parallèle, optimisant la lecture rapide et limitant le besoin de faire scroll pour relire le patient.
- **Tablet (Visite à domicile / Mobilité) :** L'interface maintient le Split-Screen si la tablette est en mode paysage (Landscape). En mode portrait, elle bascule vers un affichage en onglets privilégiant le dossier patient (la dictée vocale fonctionnant en background).
- **Mobile (Admin / Urgence) :** L'usage de la consultation complexe est masqué. L'interface mobile est concentrée sur la vue de l'Agenda (liste de patients), l'historique patient et la validation rapide de résultats biologiques.

### Breakpoint Strategy

Nous utiliserons Tailwind CSS avec des points de rupture Standards, mais optimisés pour les contextes médicaux :

- **Mobile (`sm:` < 768px)** : Affichage linéaire mono-colonne. Navigation globale cachée dans un menu "Burger".
- **Tablet (`md:` 768px - 1023px)** : Apparition de la navigation latérale. L'interface favorise l'interaction tactile (boutons plus larges).
- **Desktop Standard (`lg:` 1024px - 1439px)** : Affichage optimal du cabinet médical. Ouvre automatiquement le Split-Screen asymétrique pendant la consultation.
- **Large Desktop (`xl:` 1440px+)** : Utilisation stricte de marges ("White space") internes. La largeur des blocs de textes cliniques est bloquée (max-width) pour éviter que les lignes de notes SOAP soient trop longues et fatiguent l'œil du médecin.

### Accessibility Strategy

En tant que logiciel de santé critique et futur dispositif intégré (HDS), le DMI-MP vise la conformité **WCAG 2.1 Niveau AA** a minima stricte.

- **Contraste Vital (WCAG AA)** : Ratio méticuleux de `4.5:1` minimum pour les textes médicaux. Exclusion totale des variations subtiles (ex: texte gris très clair sur fond blanc) pour les données primordiales (posologies).
- **Agrandissement (Zoom)** : L'architecture CSS (Flexbox/Grid) doit supporter un zoom navigateur natif de 200% sans qu'aucun texte diagnostique ne se superpose ou disparaisse.
- **Aides Vocales (Screen Readers)** : Balisage systématique (`aria-live="polite"`) pour les générations asynchrones de l'Agent Scribe. Le système murmure presque ses mises à jour au lieu de les interrompre brutalement.
- **Secours Clavier (Keyboard Only)** : Si la souris ou le trackpad faiblit, l'ensemble du processus ("Démarrer" -> "Éditer un conflit" -> "Signer la consultation") doit être opérable par la touche `Tab` et `Entrée`.

### Testing Strategy

- **Audit Automatisé Intégré** : Intégration de `axe-core` ou `eslint-plugin-jsx-a11y` directement dans la pipeline de qualité (CI/CD GitHub Actions) ; un code non-accessible bloque le déploiement.
- **Test de "Dégradation Matérielle"** : Exécution forcée de la QA sur des résolutions modérées (1366x768 - encore très majoritairement présentes dans les CHU et anciens cabinets).
- **Simulation Visuelle** : Tests réguliers via l'émulateur de baisse de vue natif de Google Chrome (Vision Deficiencies tools) pour s'assurer de l'impact des alertes médicamenteuses sans l'apport de la seule chromie (Daltonisme).

### Implementation Guidelines

1. **Unités Relatives Obligatoires** : Bannissement des tailles de textes fixes en `px`. Utilisation exclusive de `rem` permettant au système d'exploitation du médecin d'outrepasser les tailles définies si besoin.
2. **Couverture Sémantique Sécurisée** : Ne jamais utiliser "seule" la couleur rouge pour transmettre une information médicale type "Allergie". L'information rouge doit obligatoirement être accompagnée du label texte "Allergie" et/ou d'une icône explicite (ex: Octogone "Stop").
3. **Cibles Tactiles ("Fat-Finger safe")** : Aux points de rupture orientés tablette/mobilité, les zones cliquables critiques (comme le bouton d'annulation de prescription) devront atteindre dynamiquement le standard Apple/Google de `min-h-[44px] min-w-[44px]`.

---
stepsCompleted: [1, 2, 3, 4, 5, 6]
inputDocuments: []
workflowType: 'research'
lastStep: 1
research_type: 'technical'
research_topic: 'Comparatif: Haystack vs LlamaIndex vs ADK (Agent Development Kit)'
research_goals: 'Déterminer le meilleur framework d’orchestration LLM et RAG pour les Agents Scribe, Vigilance et Administratif du DMI-MP'
user_name: 'ibtigha'
date: '2026-03-14'
web_research_enabled: true
source_verification: true
---

# Research Report: technical

**Date:** 2026-03-14
**Author:** ibtigha
**Research Type:** technical

---

## Research Overview

**Synthèse Exécutive** : Cette recherche a évalué Haystack, LlamaIndex et Google ADK pour l'orchestration des agents RAG du projet DMI-MP. À l'issue d'une analyse ciblée sur l'architecture, l'intégration (Django/Celery/Channels), la performance (WebSocket) et la sécurité (HDS/INPDP), **LlamaIndex** s'impose comme le framework le plus adapté. Son architecture pilotée par l'événement (Event-Driven), son écosystème d'ingestion avancé (LlamaParse) et sa facilité à orchestrer des boucles asynchrones pour le streaming en temps réel répondent parfaitement aux contraintes critiques de l'Agent Scribe et des autres agents du système. Voir la section de conclusion pour le détail complet.

## Technical Research Scope Confirmation

**Research Topic:** Comparatif: Haystack vs LlamaIndex vs ADK (Agent Development Kit)
**Research Goals:** Déterminer le meilleur framework d’orchestration LLM et RAG pour les Agents Scribe, Vigilance et Administratif du DMI-MP

**Technical Research Scope:**

- Architecture Analysis - design patterns, frameworks, system architecture
- Implementation Approaches - development methodologies, coding patterns
- Technology Stack - languages, frameworks, tools, platforms
- Integration Patterns - APIs, protocols, interoperability
- Performance Considerations - scalability, optimization, patterns

**Research Methodology:**

- Current web data with rigorous source verification
- Multi-source validation for critical technical claims
- Confidence level framework for uncertain information
- Comprehensive technical coverage with architecture-specific insights

**Scope Confirmed:** 2026-03-14

---

## Technology Stack Analysis

### Conception Architecturales des Frameworks (Orchestration LLM/RAG)

L'écosystème de l'orchestration LLM et des agents RAG est dominé par plusieurs approches architecturales distinctes. Pour notre cas d'usage (DMI-MP) nécessitant robustesse, conformité et flexibilité, voici l'analyse des trois solutions principales :

*   **Haystack (par deepset) :**
    *   **Architecture :** Basée sur des pipelines hautement modulaires et explicites. Les composants (DocumentStore, Retriever, PromptBuilder, Generator) sont dirigés comme un flux de données (DAG). Très orienté production pour le RAG classique et avancé.
    *   **Points forts :** Excellente modularité, intégration facile de bases vectorielles diverses (PostgreSQL/pgvector, Milvus, Qdrant), transparence totale du flux de données. Très mature pour le Search/RAG de bout en bout. 
    *   **Agenticité :** Supporte la création d'agents, mais son cœur de métier reste le pipeline dirigé.
    *   _Source : [Deepset Haystack Documentation](https://haystack.deepset.ai/)_

*   **LlamaIndex :**
    *   **Architecture :** Conçu spécifiquement pour connecter des données privées aux LLMs (Data Framework). Il excelle dans l'ingestion, le "chunking", et l'indexation de données complexes (PDF, bases de données) vers des VectorStores.
    *   **Points forts :** L'approche "Agentic RAG" est native. LlamaIndex propose un système de "Routers" et de flux événementiels (`Workflows`) très puissant pour orchestrer des requêtes asynchrones complexes. Son écosystème d'ingestion (LlamaParse, LlamaHub) est sans égal.
    *   **Agenticité :** Très forte. Permet de construire des "Function Calling Agents" et d'orchestrer facilement des systèmes multi-agents capables de raisonner sur des corpus documentaires.
    *   _Source : [LlamaIndex Documentation](https://www.llamaindex.ai/)_

*   **Google Agent Development Kit (ADK) :**
    *   **Architecture :** Framework modulaire pensé pour créer et orchestrer des systèmes multi-agents dynamiques (workflows séquentiels, parallèles, itératifs).
    *   **Points forts :** Très robuste pour la gestion d'état et le chaînage d'outils complexes. Conçu pour les déploiements d'entreprise. Il intègre le RAG comme un "système d'agent intelligent" à part entière, avec une forte affinité avec l'écosystème Vertex AI, mais reste agnostique quant aux modèles.
    *   **Agenticité :** Construit *pour* les agents. Excellente gestion des flux de décision autonomes.
    *   _Source : [Google Open Source](https://github.com/google/agent-development-kit)_

### Intégration dans la Stack DMI-MP (Django / React / Celery)

Pour notre stack, le framework choisi devra s'exécuter dans des *workers* Celery pour ne pas bloquer les WebSockets (Django Channels) :

_Python-First :_ Les trois frameworks sont en Python (LlamaIndex a aussi TypeScript), s'intégrant parfaitement au backend Django.
_Souveraineté (LLM Locaux/HDS) :_ Haystack et LlamaIndex supportent nativement le "bring-your-own-llm" (ex: vLLM, Ollama, HuggingFace) indispensable pour notre contrainte INPDP. L'ADK est agnostique mais l'écosystème Google incite souvent vers les outils Cloud natifs, nécessitant une validation stricte pour l'hébergement on-premise.
_Interaction Asynchrone :_ L'orchestration asynchrone (pour le streaming vers l'UI React en moins de 2s) est un citoyen de première classe dans LlamaIndex (`AsyncQueryEngine`, `AsyncAgent`) et dans les pipelines Haystack récents.

### Base de données (RAG Knowledge)

_Vector Store :_ PostgreSQL avec l'extension `pgvector` est le choix logique (architecture Django native, FR9). Haystack comme LlamaIndex s'interfacent très bien avec `pgvector`, permettant de mutualiser la base de données relationnelle FHIR et le stockage vectoriel sans ajouter d'infrastructure tierce (comme ChromaDB ou Pinecone).

### Technology Adoption Trends

*   LlamaIndex devient le standard de facto de "l'Agentic RAG" et de la complexité documentaire. L'approche agentique remplace les RAGs naïfs.
*   Haystack maintient sa réputation pour les systèmes de production industriels là où la prévisibilité du pipeline (DAG) est préférée à "l'autonomie" risquée de l'agent.
*   Les ADK (comme celui de Google ou LangGraph) tirent vers l'orchestration pur-sang multi-agents.

---

## Integration Patterns Analysis

### API Design Patterns & Django Celery Integration

Pour notre backend Django couplé à Celery (traitement asynchrone indispensable pour l'IA) :

*   **Haystack :** S'intègre via des bibliothèques dédiées comme `celery-haystack` pour décharger l'indexation asynchrone des documents (idéal pour notre FHIR-to-PGVector synchro) sans bloquer l'API REST. Les pipelines de génération (Generator) peuvent être appelés via des tâches Celery classiques, mais l'approche est globalement plus "procédurale".
*   **LlamaIndex :** Ne propose pas de module "clé-en-main" pour Celery, mais son écosystème Python permet de wrapper facilement ses composants `QueryEngine` ou `AgentRunner` dans des `@shared_task` Celery. De plus, LlamaIndex excelle dans l'asynchronisme natif Python (`async/await`), ce qui est un atout majeur si nous utilisons **Django Channels** pour streamer les réponses (WebSocket) vers le frontend React de l'Agent Scribe.
*   **ADK (Google) :** Conçu nativement pour exposer des agents sous forme d'API (via *Interactions API*) ou s'intégrer facilement avec FastAPI/Django. Il utilise un standard ouvert HTTP (`/run` endpoint) pour la communication "Agent-to-Agent" (A2A), facilitant la création de micro-services agentiques.

### Event-Driven Integration & Multi-Agent Communication

*   **Haystack :** Historiquement perçu comme un flux d'étapes (A -> B -> C). Bien que la version 2 ait introduit des pipelines cycliques, ce n'est pas un système pur piloté par l'événement.
*   **LlamaIndex (`Workflows`) :** Ils ont adopté une architecture purement pilotée par l'événement (Event-Driven Architecture) avec leurs `LlamaIndex Workflows`. Chaque étape écoute un `Event` et émet un `Event`. C'est exceptionnellement puissant pour construire des boucles de réflexion (ex: l'Agent Scribe écrit -> émet un event "Note générée" -> l'Agent Vigilance l'intercepte, évalue, et émet un event "Alerte Interaction").
*   **ADK :** Repose énormément sur les "Callbacks" et les "Hooks" au sein du cycle de vie de l'agent. Idéal pour injecter des Guardrails (règles de sécurité INPDP), du logging d'audit (pour notre module IHE ATNA), ou pour modifier dynamiquement l'état de la session de l'utilisateur.

### Data Formats & Interoperability

Le but est de communiquer avec notre base HL7 FHIR (qui utilise le format JSON).

*   Tous les frameworks manipulent du texte/JSON. LlamaIndex se distingue particulièrement par sa capacité (`LlamaParse`) à ingérer des PDFs très complexes (pour les antécédents médicaux scannés) et à structurer l'output de manière garantie (via Pydantic/JSON Schemas paramétrables directement dans les composants du framework).

### Synthèse sur l'Intégration Asynchrone (WebSocket)

Pour la FR7 ("Scribe temps réel"), le streaming depuis l'Agent vers l'IHM React est crucial. LlamaIndex gère très bien le streaming par événements. Couplé avec Django Channels et un worker Celery/Redis, il permet de remonter des chunks de texte (le SOAP de la consultation) à l'instant où ils sont générés.

---

## Architectural Patterns and Design

### System Architecture Patterns

Suite à notre analyse de la scalabilité et des patterns RAG :

*   **Haystack (`Pipeline Architecture`) :** Applique le pattern *Pipes & Filters*. Les données traversent un graphe acyclique dirigé (DAG). Ce pattern garantit une haute prévisibilité, une évolutivité horizontale facile et un débogage simplifié. C'est le design privilégié pour les systèmes NLP robustes ("usine à traitement de texte").
*   **LlamaIndex (`Event-Driven Agentic RAG`) :** Suit un pattern beaucoup plus organique. L'architecture est centrée sur le routage dynamique de requêtes. Pour le RAG, il met en pratique l'architecture *Orchestrator-Workers*, où un LLM maître décide à quel sous-agent (ou outil) déléguer la recherche documentaire.
*   **ADK (`Hierarchical Multi-Agent`) :** Encourage fortement la conception en modules. Il privilégie des patterns comme *Sequential Pipelines*, *Parallel Fan-out/Gather* (très utile pour interroger les bases FHIR et PDQ simultanément), et surtout des *Self-Reflection Loops* pour la qualité.

### Design Principles and Best Practices

*   **Clean Architecture (pour l'Agent Scribe) :** Quel que soit le framework choisi, la "Clean Architecture" exige de placer l'orchestrateur (ex: LlamaIndex) dans la couche "Interface Adapters". Le domaine métier (ex: la logique médicale de Vigilance) ne doit pas avoir de dépendance au framework RAG. 
*   **Séparation des préoccupations (SoC) :** Haystack force naturellement cette séparation grâce à son système de composants stricts. Dans LlamaIndex, c'est au développeur de ne pas transformer ses agents en "God Objects".

### Scalability and Performance Patterns

Pour tenir la montée en charge (500 utilisateurs/jour) :

*   **Haystack :** Conçu pour le haut débit ("High Throughput"). Le framework scale horizontalement de manière très industrielle.
*   **LlamaIndex :** Optimise plutôt les "coûts LLM" (Latence et Tokens) grâce à des stratégies de récupération complexes (Indexation Hiérarchique, Résumé de nœuds). C'est crucial pour nous car le coût API/VRAM GPU sera notre principal goulot d'étranglement avec un LLM HDS local.
*   **Vector Database Scaling :** L'utilisation de `pgvector` en tant que VectorStore (supporté par les trois) permet de consolider l'infrastructure. Pour scaler, on applique les patterns classiques de réplication (Master/Slave) de PostgreSQL.

### Integration and Communication Patterns

Le pattern critique pour la réactivité de l'Agent Scribe (dictée temps réel) est le **WebSocket-driven Streaming**. LlamaIndex et ses `Workflows` asynchrones s'interfacent très naturellement avec ce modèle pour envoyer des tokens LLM partiels en temps réel au client React.

### Security Architecture Patterns

Pour la conformité INPDP et HDS :
*   Le pattern de **Data Masking (PII Scrubber)** doit être implémenté avant l'envoi de toute donnée dans le moteur d'embedding ou l'orchestrateur (surtout si le LLM est distant).
*   **Role-Based Access Control (RBAC) des données RAG :** Haystack et LlamaIndex requièrent tous deux qu'on intègre soigneusement l'ID du patient (FHIR `Patient.id`) en tant que métadonnée (metadata filtering) lors de l'interrogation du DocumentStore. Si le *Metadata Filter* est ignoré, le système risque la fuite de données inter-patients. L'orchestrateur n'a pas de sécurité "magique", c'est notre implémentation Django qui doit injecter le filtre de sécurité dans la requête LlamaIndex/Haystack.

---

## Implementation Approaches and Technology Adoption

### Technology Adoption Strategies & Learning Curve

*   **LlamaIndex :** Adoption extrêmement rapide ("gentle learning curve") grâce à une API haut niveau pour construire un RAG en quelques lignes. Cependant, la courbe se raidit dès qu'on entre dans les `Workflows` asynchrones complexes et l'orchestration avancée. Recommandé pour des équipes agiles cherchant un "Time to Market" rapide sur les agents LLM.
*   **Haystack :** Très apprécié par les ingénieurs Python / Django classiques. Son approche très explicite "Composant A -> Composant B" le rend rassurant à adopter pour une équipe qui n'a pas d'expérience préalable avec les LLMs.
*   **Google ADK :** Propose une approche "Code-First" qui plait aux développeurs logiciels (comparé à des approches très configuratives). L'organisation des agents en "Skills" permet de gérer la complexité.

### Testing and Quality Assurance

L'évaluation d'un RAG en santé est la partie la plus critique (Hallucinations = Danger).

*   **Outils d'Évaluation :** Les trois frameworks s'interfacent avec des bibliothèques clés comme **Ragas** (pour mesurer la fidélité, la pertinence du contexte) ou **DeepEval**.
*   **LlamaIndex :** Intègre nativement des évaluateurs (`BaseEvaluator`) et pousse des architectures "Self-Reflection" (où un modèle évalue les sorties de l'autre). Il fournit aussi des modules générateurs de datasets (`generate_question_context_pairs`) inestimables pour simuler de faux patients (Mocking FHIR).
*   **Google ADK :** Intègre un framework de test natif pour évaluer la qualité des réponses finales et le raisonnement étape par étape.

### Deployment and Operations Practices (Observability)

L'observabilité est vitale pour déboguer pourquoi l'Agent Scribe a fait une erreur ou combien de "Tokens" ont été consommés.

*   **LlamaIndex :** Possède une instrumentation ultra-riche. Il supporte "One-click observability" avec des outils comme **Langfuse**, **Arize Phoenix / LlamaTrace**, **SigNoz**, et exporte ses traces LLM en format **OpenTelemetry**.
*   **Google ADK :** Possède aussi une forte instrumentation OpenTelemetry intégrée. Ses agents sont facilement "containerisables" (Docker) et Google fournit l'outil CLI `adk deploy cloud_run` pour un déploiement PaaS rapide (si le on-premise n'est pas strict).
*   **Haystack :** Support très mature pour le logging et le monitoring en environnement d'entreprise.

### Cost Optimization and Resource Management

*   Le coût numéro un sera la consommation de Tokens (si API externe) ou de GPU (vLLM local). LlamaIndex excelle dans l'optimisation des requêtes complexes, en permettant aux agents (`Routers`) de décider _si_ une recherche vectorielle coûteuse est vraiment nécessaire, ou si un simple cache suffit.

## Technical Research Recommendations

### Technology Stack Recommendations
**LlamaIndex** est le choix stratégique le plus fort pour le DMI-MP. Son intégration de pointe avec l'architecture `Event-Driven` s'aligne parfaitement avec notre besoin de **WebSockets temps réel (FR7)** via Django Channels. Son écosystème (`LlamaParse`) sera déterminant pour lire des vieux bilans scannés, et son instrumentation de QA avec Ragas et OpenTelemetry rassurera sur l'aspect médical.

### Implementation Roadmap
1.  **POC (Proof of Concept) LlamaIndex :** Interfaçage entre PostgreSQL (données "mock" classiques) et un modèle Llama 3 (Ollama local).
2.  **Passage au vectoriel :** Intégration de l'extension `pgvector` dans Django et liaison au DocumentStore de LlamaIndex.
3.  **Implémentation Asynchrone :** Wrapper les requêtes LlamaIndex dans des tâches Celery asynchrones, et remonter les tokens en streaming via Django Channels aux interfaces React.
4.  **Mise en place de l'Observabilité :** Plugger Arize Phoenix ou Langfuse pour auditer chaque interaction LLM localement.

### Skill Development Requirements
*   La maîtrise de `asyncio` Python sera fondamentale pour les développeurs backend.
*   Monter en compétence sur l'ingénierie des Prompts et surtout sur les méthodologies d'évaluation LLM-as-a-Judge (DeepEval/Ragas).

---

## Technical Research Conclusion

### Summary of Key Technical Findings

*   **Architectural Alignment**: LlamaIndex's event-driven architecture heavily aligns with the asynchronous needs of the DMI-MP system, particularly for streaming via websockets (Django Channels).
*   **Django & Celery Integration**: All frameworks wrap well in Celery, but LlamaIndex offers the best native async/await support crucial for responsive multi-agent loops.
*   **Security & Data Privacy**: Safe local/HDS-compliant deployment is achievable with LlamaIndex using local LLMs (Ollama/vLLM) and manual, strict role-based access metadata filtering at the `pgvector` level.

### Strategic Technical Impact Assessment

L'adoption de **LlamaIndex** réduit drastiquement le "Time-to-Market" tout en offrant l'outillage (Workflows, LlamaParse) nécessaire pour traiter les dossiers médicaux complexes. Le choix de ce framework permet au sous-système de "Vigilance" de réaliser des réflexions (Self-Reflection) non bloquantes, primordiales pour la sécurité du patient sans sacrifier la réactivité des interfaces.

### Next Steps Technical Recommendations

Le framework d'orchestration **LlamaIndex** est le choix officiel pour le DMI-MP. Il devra être mis à jour dans la documentation d'architecture centrale. 

---

**Technical Research Completion Date:** 2026-03-14
**Research Period:** Synthèse Complète
**Source Verification:** Sources documentaires officielles et tendances d'architectures industrielles Web vériées
**Technical Confidence Level:** Élevé

_Ce document de recherche orientera l'implémentation concrète et la création des epics techniques pour l'intégration de l'IA dans l'application._

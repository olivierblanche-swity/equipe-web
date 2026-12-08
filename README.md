# Équipe Web — v29

Une équipe de neuf rôles pour accompagner les projets de développement web avec un assistant IA, du cadrage à la vérification et à la reprise du travail.

**Distribution de dossiers et fichiers, sans plugin à installer.** Télécharger le dépôt ou le cloner, puis lire les guides et intégrer seulement les fichiers nécessaires au projet. Aucune commande `plugin install` n’est requise.

Deux usages sont possibles : **intégrer ces ressources dans son coffre Obsidian** pour les consulter avec son assistant, ou **demander à sa propre IA de créer un plugin adapté à son environnement** à partir de ces fichiers. Le dépôt ne fournit pas ce plugin prêt à installer : son format, ses permissions et ses tests dépendront de l’outil choisi.

**Cette édition est publiée sans dashboard, bureau 3D, hooks d’observation ni exécutable.** Elle part du pack autonome conservé dans le coffre Obsidian de son auteur et en propose une copie portable, accompagnée des méthodes ajoutées au fil du travail.

## Pourquoi cette équipe ?

Le projet est né d’expérimentations pendant une formation en développement web : définir des responsabilités claires, éviter les interventions hors périmètre et conserver une trace des décisions et des erreurs corrigées.

Les premiers essais comptaient davantage d’agents. L’organisation a ensuite été ramenée à neuf rôles et améliorée jusqu’au pack v29. La continuité entre les séances, les références Obsidian, les briefs ciblés et les contrôles réellement exécutés sont devenus des éléments centraux de la méthode.

Équipe Web est un ensemble de consignes, modèles et outils. Copier des profils ne prouve pas qu’un client a chargé neuf agents, qu’il permet la délégation ou que les permissions sont isolées. Les capacités et consignes de la session restent déterminantes.

## Les neuf rôles

| Rôle | Responsabilité principale |
| --- | --- |
| Coordinateur | Cadrer la mission, répartir les tâches, gérer l’intégration et tenir le suivi |
| Architecte | Proposer la structure, les contrats et la carte du projet, en lecture seule |
| Backend | Réaliser les routes, contrôleurs, modèles et API du périmètre autorisé |
| Base de données | Préparer schémas, contraintes et requêtes SQL |
| Frontend | Travailler les parcours, le design, les vues et les composants |
| Testeur | Préparer et exécuter les vérifications adaptées |
| Relecteur | Examiner la qualité et la sécurité en lecture seule |
| Outillage | Vérifier les versions et préparer l’environnement et les outils nécessaires |
| Documentation | Rédiger les documents destinés aux utilisateurs et développeurs |

Le coordinateur choisit seulement les rôles utiles. Une petite correction peut être réalisée directement. Sans délégation disponible et autorisée, les rôles peuvent être appliqués successivement, en indiquant cette limite.

## Ce que contient le dépôt

```text
pack/
├── assets/pack-v29/    modèles à intégrer dans un projet
├── references/        procédures détaillées et catalogue de candidats
├── scripts/           installateur et utilitaires
├── skills/            workflows Équipe Web
└── tests/             contrôles isolés des composants conservés
complements/
├── lead-dev/          pilotage technique à la demande
└── project-continuity/ continuité sans obligation d’installer toute l’équipe
docs/                  méthodes portables complémentaires
examples/              exemple désactivé de registre Obsidian
egm/                   sources EGM 0.1.1 et licence Apache-2.0
MANIFEST.json          empreintes de cette édition
```

Les fichiers privés `.codex` à la racine de ce dépôt sont exclus de Git. Les `.codex` présents **dans les modèles** sont volontairement publiés : ce sont des modèles vierges et les profils de l’équipe, pas le suivi personnel de l’auteur.

Le dépôt ne comprend pas les coffres personnels, index de projets, comptes, secrets, profils actifs ni configurations des deux PC. Les routeurs propres à la bibliothèque privée ne sont pas redistribués. Le catalogue de candidats ne fournit pas les centaines de skills externes qu’il mentionne.

## Installation dans un projet

### Prérequis

- Node.js 18 ou supérieur et Git déjà installés.
- Un client IA capable de lire les consignes ; sa prise en charge des profils TOML et des sous-agents doit être vérifiée séparément.
- Un projet existant, avec son propre dépôt Git et des permissions appropriées.

Aucun téléchargement de dépendance ni changement de configuration globale n’est réalisé par l’installateur. Il ne faut pas installer cette équipe comme si la racine du dépôt était un skill unique : lire le workflow [setup](pack/skills/setup/SKILL.md).

### 1. Examiner l’existant

Lire les consignes du projet, son état Git et son suivi existant. Ne pas remplacer un historique ou des profils personnalisés par des modèles vierges.

Les fichiers installés sont privés dans le projet cible. Les exclusions nécessaires sont :

```gitignore
/.codex/
/AGENTS.md
```

Fusionner ces lignes avec les règles existantes dans le périmètre autorisé. Un fichier privé déjà suivi nécessite une intervention distincte ; l’installateur ne le désindexe pas.

### 2. Préparer un plan

Depuis la racine de ce dépôt :

```text
node pack/scripts/installer.cjs plan --target CHEMIN_ABSOLU_DU_PROJET
```

Le plan ne crée rien dans le projet. Il indique les fichiers absents, identiques ou en conflit, les exclusions manquantes et un jeton lié à l’état examiné. La cible doit être la racine réelle du dépôt Git, distincte du dossier contenant le pack.

### 3. Appliquer le lot autorisé

Après examen du plan et autorisation sur les changements concernés :

```text
node pack/scripts/installer.cjs apply --target CHEMIN_ABSOLU_DU_PROJET --token JETON_DU_PLAN --approval REFERENCE_NON_SENSIBLE_DE_L_ACCORD
```

Le jeton n’est pas une autorisation humaine. L’application ajoute les fichiers manquants sans écraser les fichiers existants. Un conflit exige une migration ciblée. Le script ne réalise ni commit, ni push, ni installation de plugin. En cas d’échec partiel, conserver le rapport des fichiers créés et examiner l’état avant toute reprise ; aucun nettoyage automatique ne doit effacer les personnalisations.

### 4. Vérifier le client

Lire le [protocole de validation des profils](pack/assets/pack-v29/.codex/AGENT_VALIDATION.md). Vérifier que le client utilise les profils attendus, avec les outils et restrictions réellement disponibles. Un rôle déclaré « lecture seule » ne crée pas à lui seul une sandbox technique.

Voir aussi [l’installation détaillée](pack/references/installation.md) et [la migration](pack/skills/migrer/SKILL.md).

## Première mission

```text
Utilise Équipe Web pour cette mission dans mon projet : [chemin].
Objectif : [résultat observable].
Commence par lire les consignes et le suivi existants et vérifier Git.
Choisis seulement les rôles utiles et précise les contrôles prévus.
Ne pousse rien sur GitHub et ne déploie rien.
```

Dans un projet équipé, le coordinateur reprend les fichiers locaux. Les modèles du dépôt sont une référence de distribution, pas la preuve de l’installation ou d’une autorisation.

## Workflows disponibles

Le [parcours de mise en place](docs/mise-en-place.md) détaille les prérequis, les deux modes d’utilisation, les références personnelles, les skills complémentaires et le travail sur deux PC. Voici les décisions à prendre avant de démarrer :

| À préparer | Nécessaire ou facultatif ? | Ce qu’il faut renseigner |
| --- | --- | --- |
| Un assistant IA et un éditeur | Nécessaires pour travailler sur le projet ; délégation facultative | Outils et permissions réellement disponibles |
| Node.js et Git | Nécessaires pour utiliser les scripts du pack | Vérifier les versions sur chaque PC |
| Ses propres projets | Nécessaires pour intégrer les modèles à un projet | Racine réelle, technologies, suivi existant et critères |
| Un compte et dépôt GitHub | Facultatifs en local ; utiles pour partager entre PC | Sa propre URL de dépôt, jamais celle d’un exemple |
| Obsidian | Nécessaire si l’on choisit le mode coffre | Chemin réel, index, cours et fiches sélectionnées |
| Skills supplémentaires | Selon le besoin | Voir le tableau du guide ; ne pas tout installer |
| Un second PC | Facultatif | Clone indépendant, branche et chemins propres à ce PC |
| Qwen et LM Studio | Facultatifs | Modèle supporté, serveur et accès locaux vérifiés |
| Un plugin personnalisé | Facultatif | Conception séparée avec son IA ; rien n’est installé automatiquement |

### Option A — Mettre les ressources dans Obsidian

Conserver les notes explicatives dans le coffre et les scripts/modèles dans un dossier de ressources, à l’intérieur ou à côté du coffre selon ses habitudes. Ajouter un index avec des liens vers les guides, rôles et procédures utiles. Les scripts ne sont pas exécutés à l’ouverture d’une note.

Donner à son assistant le chemin réel et les consignes de consultation ciblée. Un assistant distant ne voit pas un dossier local simplement parce qu’on lui donne son nom : vérifier les accès avant de lui attribuer cette capacité. Un seul coffre suffit pour commencer ; la séparation notes/ressources est un choix d’organisation.

### Option B — Faire créer un plugin par sa propre IA

On peut utiliser ces fichiers comme base pour demander à son IA de préparer un plugin pour le client choisi. Vérifier les conditions de réutilisation des composants et les instructions de la version actuelle du client. Garder les références et la licence EGM lorsque ce composant est repris.

Exemple de demande :

```text
À partir de ce dossier Équipe Web, prépare un plugin pour [mon client et sa version].
Commence par examiner les fichiers, leurs licences et la documentation actuelle du client.
Préserve les neuf rôles, le suivi existant et les limites d’autorisation.
Propose les fichiers de packaging et les tests nécessaires, sans installer de service,
ajouter de télémétrie, modifier mes réglages ou publier le plugin implicitement.
N’ajoute pas de dashboard. Signale les fonctionnalités non prises en charge.
```

Ce parcours ne garantit pas la compatibilité avec tous les assistants. Tester séparément la découverte des instructions, les capacités des agents et les permissions effectives avant usage réel.

### Ses propres liens GitHub et chemins locaux

Pour chaque projet, identifier : nom du PC, racine du dossier, URL GitHub, branche et commit de départ. Les noms doivent être remplacés par les siens. Par exemple :

```text
Compte GitHub : VOTRE-COMPTE
Dépôt : https://github.com/VOTRE-COMPTE/VOTRE-PROJET.git
PC principal : CHEMIN_ABSOLU_DU_CLONE_SUR_PC_1
PC secondaire : CHEMIN_ABSOLU_DU_CLONE_SUR_PC_2
Coffre : CHEMIN_ABSOLU_DU_COFFRE_SUR_CE_PC
```

`git remote -v`, `git rev-parse --show-toplevel` et `git rev-parse HEAD` permettent de contrôler le dépôt et la version réellement présents. Un lien déclaré n’est pas une preuve d’accès ou d’identité du clone.

Ne pas remplir de paramètres personnels dans les exemples du dépôt public pour ensuite les pousser. Garder le registre Obsidian actif hors du dépôt ; laisser le profil distribué désactivé. Si un profil personnalisé est souhaité, utiliser une copie privée de la distribution et y renseigner ses références sans secrets.

### Utiliser deux PC

Les deux usages sont différents :

- **Retrouver ses notes sur deux PC :** prévoir et vérifier son propre dispositif de synchronisation Obsidian. Rien dans ce dépôt ne le crée. Choisir les notes et pièces jointes autorisées ; conserver les conflits et garder les réglages, accès et mémoires privées propres à chaque poste.
- **Répartir une mission entre deux PC :** utiliser deux clones indépendants du même dépôt GitHub, une base commune, une branche par tâche, un propriétaire par fichier et un coordinateur unique. Les deux assistants doivent être réellement accessibles ; un compte partagé ne lance pas un agent distant.

Ne pas travailler sur le même dossier de code synchronisé par un service de fichiers. Le second PC garde ses propres chemins et installations. Les branches/PR ou les outils de chats autorisés servent à transmettre le travail ; une issue GitHub seule ne démarre aucun assistant.

Un push, une fusion et un déploiement restent des actions distinctes qui doivent être autorisées dans la mission. Voir le [guide de mise en place](docs/mise-en-place.md) et le [protocole entre PC](pack/references/deux-pc.md).

### Les skills à ajouter selon ses besoins

| Skill ou outil | Fourni ici ? | Quand l’ajouter |
| --- | --- | --- |
| Workflows Équipe Web | Oui, sous `pack/skills` | Coordination, installation, migration et contrôles ciblés |
| `project-continuity` | Oui, sous `complements` | Reprise et suivi d’un projet ; utilisable sans l’équipe complète |
| `lead-dev` | Oui, sous `complements` | Conception, découpage et intégration technique |
| Procédures EGM | Oui, sources sous `egm`, licence propre | Revue indépendante demandée et capacité de contexte neuf disponible |
| `obsidian-markdown` | Non | Rédiger des notes avec syntaxe Obsidian ; [sources Obsidian Skills](https://github.com/obsidianmd/obsidian-skills) |
| `obsidian-bases` | Non | Préparer des vues de notes filtrées, si elles sont utiles |
| `json-canvas` | Non | Créer ou modifier une carte de notes |
| `rederive` | Non | Travailler la compréhension du code ; [dépôt de l’auteur](https://github.com/EricJujianZou/rederive) |
| MarkItDown et son éventuelle procédure locale | Non | Extraire des documents bureautiques ; [outil Microsoft](https://github.com/microsoft/markitdown) |
| Marker et sa procédure locale | Non | Extraire des PDF lorsque cette méthode est choisie ; vérifier l’installation locale |
| Graphify et son intégration | Non | Explorer les liens d’un corpus quand une simple recherche ne suffit pas |
| `apprendre-avec-obsidian` | Dépôt distinct | Accompagnement pédagogique des fiches et révisions |

Les compléments ne sont pas tous nécessaires. Pour Codex, utiliser son mécanisme de skills pour les dossiers retenus ; pour un autre assistant, vérifier son format. Consulter les sources d’origine et les dépendances avant l’installation, sans installer toute une collection par défaut. Un nom cité dans le catalogue n’est pas une preuve de disponibilité.

### Parcours de départ conseillé

1. Récupérer les dossiers et lire le README, sans lancer de script.
2. Choisir le mode Obsidian ou une intégration adaptée à son assistant.
3. Vérifier un seul projet et ses propres chemins/GitHub.
4. Préparer l’installation du pack par `plan`, puis appliquer seulement les changements autorisés.
5. Faire une petite mission et contrôler le suivi et les résultats.
6. Ajouter les références, skills et éventuellement le second PC au moment où le besoin apparaît.

## Répertoire des workflows

| Besoin | Point d’entrée |
| --- | --- |
| Préparer l’installation | [setup](pack/skills/setup/SKILL.md) |
| Coordonner un travail | [coordonner](pack/skills/coordonner/SKILL.md) |
| Choisir des expertises disponibles | [expertise-web](pack/skills/expertise-web/SKILL.md) |
| Auditer un périmètre | [auditer](pack/skills/auditer/SKILL.md) |
| Faire évoluer un projet déjà équipé | [migrer](pack/skills/migrer/SKILL.md) |
| Répartir explicitement une mission entre PC | [deux-pc](pack/skills/deux-pc/SKILL.md) |
| Examiner une architecture PHP MVC | [php-mvc-architecture-review](pack/skills/php-mvc-architecture-review/SKILL.md) |
| Examiner la sécurité d’un projet PHP | [php-security-audit](pack/skills/php-security-audit/SKILL.md) |

Les audits sont des workflows ciblés, pas une garantie de sécurité complète. Les anciens scripts d’installation et de mise à jour du plugin ne sont pas livrés dans cette édition.

## Les méthodes ajoutées autour du pack

- [Continuité et Obsidian](docs/obsidian-et-continuite.md) : suivi technique unique, fiches synthétiques, sources et accès locaux.
- [Briefs et transmissions](docs/briefs-et-transmissions.md) : objectifs, contrats, propriétaire des fichiers, preuves et retour d’intégration.
- [Choix des modèles et Qwen](docs/modeles-et-qwen.md) : tâches adaptées, contexte limité et résultats contrôlés, sans réglage de compte embarqué.
- [Références par rôle](docs/references-par-role.md) : quels standards et documents sélectionner avant un brief.
- [Mode Goldfish](docs/goldfish.md) : revue indépendante avec contexte neuf lorsque cette capacité est disponible.
- [Lead dev](complements/lead-dev/SKILL.md) : cadrage technique, découpage et intégration ; ce n’est pas un dixième profil permanent.

Ces documents adaptent les compléments actuels du coffre à une distribution partageable. Ils ne copient pas les configurations privées. Le socle v29 est conservé avec les adaptations explicitement recensées dans [la provenance](docs/provenance.md), dont le retrait du dashboard demandé pour cette publication.

## Obsidian est-il obligatoire ?

Non. Le projet peut utiliser ses fichiers locaux. Si un coffre existe, ses fiches peuvent apporter les cours, conventions et solutions utiles. Les notes anciennes restent à vérifier dans le code actuel.

Le lecteur [obsidian-project.cjs](pack/scripts/obsidian-project.cjs) consulte un registre local configuré par l’utilisateur ; il ne synchronise pas les coffres et ne lit pas le contenu des notes. Un [exemple désactivé](examples/obsidian-projects.example.json) est fourni. Le registre actif reste hors du dépôt public.

L’apprentissage peut être complété par le skill distinct [apprendre-avec-obsidian](https://github.com/olivierblanche-swity/apprendre-avec-obsidian). Il n’est pas installé automatiquement par Équipe Web.

## Vérifications et limites

Les tests de cette copie publique et leurs limites sont recensés dans [VALIDATION.md](VALIDATION.md). Les résultats historiques du coffre ne sont pas assimilés à de nouveaux tests.

Les scripts et profils ne garantissent pas la disponibilité des modèles, l’exécution sur un autre PC ou une revue indépendante. Le dépôt n’installe aucun agent permanent, serveur, synchronisation ou service de fond. Il ne promet pas d’économie de tokens ni de gain de productivité mesuré.

## Sources et licences

Équipe Web est un travail personnel d’Olivier, construit et affiné avec des assistants IA. Les sources EGM sont un composant tiers distinct dont la licence Apache-2.0 et les attributions sont conservées. Voir [LICENCES.md](LICENCES.md).

Le dépôt public ne signifie pas que tous les composants partagent la même licence. Aucune licence générale nouvelle n’est attribuée aux fichiers personnels par cette publication.

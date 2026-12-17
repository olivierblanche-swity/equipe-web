# Équipe Web

Une équipe de neuf rôles pour accompagner un projet web : comprendre le besoin, concevoir, coder, tester, relire et corriger avec un assistant IA.

Le dépôt fournit des **consignes, profils, modèles, procédures et outils locaux**. Le coordinateur choisit seulement les rôles utiles et maintient un suivi unique. Une petite correction peut être réalisée directement ; une revue indépendante nécessite une délégation adaptée.

La [boucle de qualité du code](docs/boucle-qualite.md) organise analyse, réalisation, tests, revue, correction et retest avec critères de sortie et conditions d’arrêt. Les capacités et permissions dépendent du client IA : copier un profil ne prouve ni son chargement ni l’isolation des agents.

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
├── assets/project-template/    modèles à intégrer dans un projet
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

Les fichiers privés `.codex` à la racine de ce dépôt sont exclus de Git. Les `.codex` présents **dans les modèles** sont volontairement publiés : ce sont des modèles vierges et les profils de l’équipe, pas des suivis de projets réels.

Le dépôt ne comprend pas les coffres personnels, index de projets, comptes, secrets, profils actifs ni configurations des deux PC. Les routeurs propres à la bibliothèque privée ne sont pas redistribués. Le catalogue de candidats ne fournit pas les centaines de skills externes qu’il mentionne.

## Installer les agents dans un projet

### 1. Récupérer la distribution

Télécharger le ZIP depuis **Code → Download ZIP** sur GitHub puis l’extraire, ou cloner :

```powershell
git clone https://github.com/olivierblanche-swity/equipe-web.git
Set-Location .\equipe-web
```

Les commandes suivantes s’exécutent depuis ce dossier **equipe-web**, qui contient `pack/`. Le projet à équiper est un autre dossier ; ne pas utiliser la distribution elle-même comme cible.

### 2. Vérifier les prérequis

- Node.js 18 ou supérieur et Git déjà installés : vérifier avec `node --version` et `git --version`.
- Un projet cible existant, avec son propre dépôt Git. Identifier sa racine avec `git -C CHEMIN_DU_PROJET rev-parse --show-toplevel`.
- Un assistant capable de lire les consignes ; vérifier séparément ses capacités de profils et de sous-agents.

Aucune dépendance npm n’est nécessaire pour les scripts. Ils n’installent pas de modèle et ne configurent pas les comptes de l’assistant.

### 3. Préparer le projet cible

Lire ses consignes, son suivi et son état Git. Pour un projet déjà équipé, consulter la section de mise à jour plus bas avant toute application.

Fusionner ces lignes dans le `.gitignore` **du projet cible**, sans écraser ses règles :

```gitignore
/.codex/
/AGENTS.md
```

Ces fichiers sont privés dans le projet cible. Un fichier privé déjà suivi par Git nécessite une intervention distincte ; l’installateur ne le désindexe pas.

### 4. Examiner le plan

Exemple PowerShell : remplacer le chemin par la racine réelle du projet, en conservant les guillemets si elle contient des espaces.

```powershell
$projet = 'C:\chemin\mon-projet'
node .\pack\scripts\installer.cjs plan --target $projet
```

Le JSON indique `ready`, les `blockers`, les fichiers `ADD`, `SAME` ou `CONFLICT`, et un `token`. Le plan n’écrit rien dans la cible. Résoudre les blocages et examiner les ajouts avant d’autoriser l’installation ; ne pas contourner un conflit.

Sur macOS ou Linux, les mêmes scripts fonctionnent avec un chemin absolu adapté, par exemple `node pack/scripts/installer.cjs plan --target /chemin/mon-projet`.

### 5. Appliquer le plan autorisé

Après examen et accord sur l’installation, remplacer les deux valeurs d’exemple :

```powershell
node .\pack\scripts\installer.cjs apply --target $projet --token 'TOKEN_RETOURNE_PAR_LE_PLAN' --approval 'REFERENCE_DE_VOTRE_ACCORD'
```

Le token lie l’application au plan examiné ; il ne remplace pas une autorisation humaine. S’il est périmé, refaire le plan. L’installateur ajoute `AGENTS.md` et les documents `.codex/`, dont les neuf profils `.codex/agents/*.toml` et `BOUCLE_QUALITE.md`. Il n’écrase pas les personnalisations et ne fait ni commit, ni push, ni enregistrement global de profils.

### 6. Utiliser les rôles dans son assistant

Ouvrir **le projet cible** dans son éditeur et son assistant, puis démarrer une session avec le message de la section suivante. Demander de lire `AGENTS.md`, `.codex/SUIVI.md`, le profil du coordinateur et la procédure de boucle avant de répartir les tâches.

Avec Codex, vérifier les outils de sous-agents réellement disponibles. Les profils peuvent être lus explicitement pour guider des agents de mission ; leur simple copie ne les enregistre pas automatiquement par nom dans tous les clients. Pour un autre assistant, adapter ses mécanismes de profils ou appliquer les rôles successivement en annonçant cette limite. L’installateur ne modifie pas sa configuration globale.

Rejouer les cas utiles du [protocole de validation des profils](pack/assets/project-template/.codex/AGENT_VALIDATION.md). Vérifier que les fichiers privés sont ignorés et non suivis, que les rôles lisent les bonnes consignes et que les tests annoncés s’exécutent. Un rôle déclaré « lecture seule » ne crée pas une sandbox technique.

### Mettre à jour un projet déjà équipé

Récupérer la distribution récente (`git pull --ff-only` dans un clone sans changements locaux), puis lancer **plan** sur le projet cible. Un conflit signifie qu’une comparaison et une fusion ciblée sont nécessaires, pas qu’il faut remplacer `.codex/`.

Préserver le suivi, les décisions, les contrats et les profils personnalisés. Ne copier que les changements retenus et autorisés. Lire [la migration](pack/skills/migrer/SKILL.md) et [l’installation détaillée](pack/references/installation.md). Une mise à jour de ce dépôt ne modifie pas automatiquement les projets déjà équipés.

## Première mission

```text
Utilise Équipe Web pour cette mission dans mon projet : [chemin].
Objectif : [résultat observable].
Commence par lire les consignes et le suivi existants et vérifier Git.
Choisis seulement les rôles utiles et précise les contrôles prévus.
Pour ce lot autorisé, applique la boucle de qualité : tests, revue, corrections et retests.
Réutilise mes accords dans leur périmètre ; signale toute extension nécessaire.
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
Signale les fonctionnalités non prises en charge.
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
- [Boucle de qualité du code](docs/boucle-qualite.md) : analyser, coder, tester, relire, corriger et retester.
- [Briefs et transmissions](docs/briefs-et-transmissions.md) : objectifs, contrats, propriétaire des fichiers, preuves et retour d’intégration.
- [Choix des modèles et Qwen](docs/modeles-et-qwen.md) : tâches adaptées, contexte limité et résultats contrôlés, sans réglage de compte embarqué.
- [Références par rôle](docs/references-par-role.md) : quels standards et documents sélectionner avant un brief.
- [Mode Goldfish](docs/goldfish.md) : revue indépendante avec contexte neuf lorsque cette capacité est disponible.
- [Lead dev](complements/lead-dev/SKILL.md) : cadrage technique, découpage et intégration ; ce n’est pas un dixième profil permanent.

Ces documents forment une méthode portable, à adapter aux projets et aux capacités du client. Les sources et les adaptations sont recensées dans [la provenance](docs/provenance.md).

## Obsidian est-il obligatoire ?

Non. Le projet peut utiliser ses fichiers locaux. Si un coffre existe, ses fiches peuvent apporter les cours, conventions et solutions utiles. Les notes anciennes restent à vérifier dans le code actuel.

Le lecteur [obsidian-project.cjs](pack/scripts/obsidian-project.cjs) consulte un registre local configuré par l’utilisateur ; il ne synchronise pas les coffres et ne lit pas le contenu des notes. Un [exemple désactivé](examples/obsidian-projects.example.json) est fourni. Le registre actif reste hors du dépôt public.

L’apprentissage peut être complété par un skill pédagogique tel que `apprendre-avec-obsidian`, à récupérer et vérifier séparément. Il n’est pas installé automatiquement par Équipe Web.

## Vérifications et limites

Les tests de cette copie publique et leurs limites sont recensés dans [VALIDATION.md](VALIDATION.md). Les résultats historiques du coffre ne sont pas assimilés à de nouveaux tests.

Les scripts et profils ne garantissent pas la disponibilité des modèles, l’exécution sur un autre PC ou une revue indépendante. Le dépôt n’installe aucun agent permanent, serveur, synchronisation ou service de fond. Il ne promet pas d’économie de tokens ni de gain de productivité mesuré.

## Sources et licences

Les sources EGM sont un composant tiers distinct dont la licence Apache-2.0 et les attributions sont conservées. Voir [LICENCES.md](LICENCES.md).

Le dépôt public ne signifie pas que tous les composants partagent la même licence. Aucune licence générale nouvelle n’est attribuée aux fichiers personnels par cette publication.

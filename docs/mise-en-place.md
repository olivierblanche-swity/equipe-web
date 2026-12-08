# Mise en place sur son propre environnement

## 1. Récupérer les fichiers

Télécharger le ZIP du dépôt ou le cloner. Conserver la structure : les liens des procédures, les fichiers de modèles et leurs empreintes sont relatifs. Cette distribution n’est pas un plugin et ne s’enregistre dans aucun client.

Lire [le README](../README.md), puis vérifier les empreintes **avant toute personnalisation** avec `node scripts/verify.cjs`. Modifier une copie du pack rend ses anciennes empreintes caduques ; ne pas ignorer silencieusement l’erreur.

## 2. Préparer Obsidian si ce mode est choisi

Installer Obsidian sur chaque poste concerné et créer ou ouvrir son propre coffre. Quelques dossiers de cours, projets et solutions suffisent. Ne pas importer les cours personnels d’une autre personne.

Placer les guides et liens utiles dans le coffre ; garder la distribution technique dans un dossier identifié. Donner à l’assistant les chemins réels et une consigne de consultation ciblée. Tester l’accès avec une note non sensible. Conserver les sources, distinguer les observations des propositions et contrôler les fiches générées.

La lecture peut passer par les outils de fichiers de l’assistant ou un connecteur existant. Aucun connecteur MCP n’est fourni ni installé par ce dépôt. Si un accès en lecture seule est souhaité, vérifier ses outils et permissions ; une consigne seule n’empêche pas techniquement une écriture.

## 3. Identifier ses projets et son GitHub

Le compte, le dépôt et les chemins doivent appartenir à l’utilisateur ou être explicitement accessibles. Dans le clone réel :

```text
git remote -v
git rev-parse --show-toplevel
git branch --show-current
git rev-parse HEAD
git status --short
```

Authentifier ses outils GitHub par leur mécanisme normal, sans copier de jeton dans un fichier de cours ou de profil. GitHub CLI ou un connecteur sont facultatifs tant que les opérations choisies peuvent être réalisées autrement.

Le [registre exemple](../examples/obsidian-projects.example.json) reste désactivé dans le dépôt. Pour l’utiliser, préparer hors du dépôt une copie à l’emplacement documenté par [la liaison Obsidian](obsidian-et-continuite.md). Remplacer `machine`, `vaultRoot`, `github`, `local_roots`, les chemins de notes et les alias par ses valeurs réelles. Activer uniquement après vérification ; ne pas synchroniser ce registre de poste aveuglément.

Le profil `pack/user-profile.json` distribué est également désactivé. Le laisser ainsi suffit. Pour utiliser des références personnelles, prendre une copie privée de la distribution : ne pas pousser les valeurs remplies dans ce dépôt public.

## 4. Intégrer le pack dans un projet

Installer Node.js et Git seulement si cela fait partie de la demande et du périmètre autorisé. Vérifier `node --version` et `git --version`. Le projet doit être un dépôt Git existant ; l’installateur ne crée pas de dépôt.

Lire les consignes et le suivi existants, vérifier leurs exclusions Git, puis exécuter le plan depuis la distribution :

```text
node pack/scripts/installer.cjs plan --target CHEMIN_ABSOLU_DU_PROJET
```

Lire les conflits et différences. En cas de modèles déjà présents ou de suivi personnel, préparer une fusion ciblée. Après autorisation, utiliser la commande `apply` et les paramètres du plan selon [l’installation détaillée](../pack/references/installation.md).

La copie des TOML ne prouve pas qu’ils sont chargés. Appliquer le protocole de validation du client et vérifier les capacités de délégation réellement disponibles.

## 5. Ajouter les skills nécessaires

Commencer avec les procédures fournies. Le tableau du README distingue les compléments présents et les outils externes.

Pour des fiches Obsidian, `obsidian-markdown` est utile ; Bases et Canvas seulement si l’on prépare ces formats. Pour réviser du code, rederive est un complément ; il ne réalise pas les corrections à la place du workflow de développement. MarkItDown et Marker sont des outils d’extraction à installer et vérifier séparément si les formats reçus le demandent. Graphify n’est pas nécessaire pour commencer à relier des notes.

Avec Codex, demander à l’installateur de skills de vérifier les dossiers retenus et leurs ressources avant installation. Avec un autre assistant, examiner ses capacités et adapter la procédure sans prétendre qu’il reconnaît automatiquement ces mêmes fichiers.

## 6. Préparer le second PC, si nécessaire

### Des notes communes

Sur chaque PC, vérifier le coffre réellement ouvert et ses chemins. Choisir séparément un dispositif de synchronisation adapté et tester sur des notes non sensibles. Rien ici n’installe un synchroniseur.

Définir les inclusions et exclusions : notes et pièces jointes choisies ; réglages `.obsidian`, configurations privées, authentifications, suivis locaux et code source restent propres à chaque poste sauf décision et procédure explicites. Conserver les deux versions en cas de conflit, sans choisir uniquement par date ni propager automatiquement une suppression.

### Deux clones du code

Cloner son propre dépôt GitHub indépendamment sur chaque machine. Contrôler les origines et la version commune ; les chemins locaux peuvent différer. Installer et tester les prérequis de chaque poste : synchroniser une note n’installe pas Git, Node.js, les skills ou un modèle local.

Pour une mission répartie, utiliser une branche `front/…`, `back/…` ou `task/…` distincte par tâche et une base Git commune. Attribuer un propriétaire unique aux fichiers partagés. Le coordinateur relit et teste l’intégration ; il est seul rédacteur du suivi central pendant cette mission.

### Un transport explicite

Employer les outils de chats disponibles et autorisés, ou un brief partageable dans une issue et des PR du dépôt concerné. Sur l’exécutant, ouvrir le bon projet et accepter le mandat. Sans assistant actif sur le second PC, le travail reste en attente.

Le registre optionnel de mission est créé dans un emplacement privé hors du code :

```text
node pack/scripts/deux-pc.cjs init CHEMIN_ABSOLU_REGISTRE CHEMIN_ABSOLU_PROJET VOTRE-COMPTE/VOTRE-PROJET NOM_DU_PC_COORDINATEUR
node pack/scripts/deux-pc.cjs status CHEMIN_ABSOLU_REGISTRE
```

Le répertoire parent du registre doit déjà exister. Lire [le protocole complet](../pack/references/deux-pc.md) pour les briefs, retours et états. Ce registre ne lance pas d’agent, ne transporte pas de message et n’exécute pas Git.

Le partage d’un compte ne prouve pas la disponibilité du second PC. Ne pas mettre deux agents en écriture concurrente sur un même dossier synchronisé par un service de fichiers. Une fermeture de chat peut interrompre le suivi ; aucun service de surveillance n’est créé.

## 7. Faire construire un plugin, seulement si on le souhaite

Le mode fichiers/Obsidian fonctionne sans plugin. Pour une intégration plus poussée, demander à son IA d’examiner le format du client, les licences des sources et les permissions nécessaires, puis préparer une copie de travail et ses tests. Garder ce développement distinct de la distribution d’origine.

Ne pas enregistrer un plugin, activer des hooks, modifier les réglages globaux ou publier un artefact sans autorisation correspondante. Un packaging réussi ne prouve pas que le client charge correctement les rôles.

## 8. Vérifier un premier parcours

Choisir un petit projet et une tâche sans effet externe sensible. Vérifier la reprise du suivi, les références réellement lues, le propriétaire des fichiers, le résultat et les contrôles exécutés. Ajouter les outils au fur et à mesure ; ne pas installer toute une bibliothèque pour une tâche simple.

Le setup est prêt sur le périmètre testé lorsque l’utilisateur sait retrouver son projet et ses notes, que son assistant utilise les fichiers attendus et qu’une petite tâche a été réellement contrôlée. Les autres capacités restent à vérifier séparément.

# Git : contrôle préalable et diagnostic

La procédure standard de historique.cjs requiert Git, un dépôt existant et les exclusions effectives de .codex/ et AGENTS.md, non suivis. Avant toute application : vérifier le chemin réel, disponibilité de Git, racine effective, accès et exclusions. Ne pas transformer tout échec de rev-parse en « dépôt absent » : conserver le message exact expurgé et distinguer les cas.

## Dépôt absent

Inspecter d'abord si le dossier appartient à un dépôt parent ou utilise un fichier .git de worktree. Ne pas créer un dépôt imbriqué par défaut. Si Git est réellement absent/non initialisé, proposer git init dans le terminal habituel de l'utilisateur après accord, avant de commencer les modifications. Lecture et diagnostic restent possibles sans Git. Cette version ne fournit pas de sauvegarde applicative sans Git ; une procédure spécifique doit être approuvée avant écriture, pas improvisée après échec.

## Permission denied / Access denied

Ce message est un problème d'accès au chemin ou de contexte d'exécution, pas une preuve de propriété douteuse Git. Vérifier chemin, compte effectif, permissions du client et ACL lisibles. Demander les accès ciblés avec le mécanisme officiel si nécessaire. Si les outils restent bloqués, demander à l'utilisateur le résultat de git status dans son terminal VS Code habituel. Ne pas changer ACL, propriétaire, antivirus, sandbox ou dossier cible pour contourner. safe.directory ne répare pas un accès filesystem refusé.

## Dubious ownership

Le propriétaire du dépôt diffère du compte exécutant Git. Préférer un contexte cohérent : pour les nouveaux projets, l'utilisateur initialise Git depuis son terminal habituel, avec son compte, avant le travail des agents. Ne pas réinitialiser, supprimer ou recréer le .git existant.

Pour un dépôt connu et examiné que l'utilisateur veut explicitement reconnaître comme fiable, proposer l'exception au chemin exact. Une commande ponctuelle peut utiliser `git -c safe.directory=<chemin-exact> -C <chemin-exact> status --short` ; une configuration persistante limitée à ce dépôt peut être ajoutée dans la configuration globale utilisateur seulement après accord spécifique. Jamais safe.directory=* ni confiance globale dans un disque. Ne pas injecter l'exception dans historique.cjs sans adaptation revue et approuvée.

Cette confiance autorise Git à traiter la configuration de ce dépôt malgré son propriétaire ; elle ne corrige pas les ACL et n'accorde pas au client de nouveaux droits filesystem. Un dépôt non examiné n'est pas rendu fiable par son seul emplacement local.

Référence officielle : https://git-scm.com/docs/git-config#Documentation/git-config.txt-safedirectory (consultée le 18 octobre 2026). Aucun changement de confiance ou de permission appliqué par cette documentation.

## Après résolution

Reprendre les contrôles : racine attendue, git check-ignore -v -- .codex/SUIVI.md AGENTS.md ; git ls-files -- .codex AGENTS.md doit être vide. Si les fichiers sont déjà suivis, proposer leur retrait d'index avec accord, sans supprimer les fichiers ni promettre d'effacer les anciennes publications. Ne pas modifier le dépôt pour « vérifier » un accès en lecture.

## Vérification de démarrage déclenchée par l'utilisateur

Déclencheur : « Vérifie Git au démarrage », « Lance la vérification Git » ou une demande équivalente. Exécuter dans le chat courant avec les outils disponibles ; pas de script au lancement de VS Code, tâche planifiée, hook ou service installé. Les contrôles préalables requis avant une écriture restent valables même sans cette formule.

1. Identifier le chemin exact du projet ouvert ou demandé, sans réutiliser un ancien chemin. Vérifier son existence, Git disponible, compte effectif et racine du dépôt (dépôt parent ou worktree compris). Si ambigu, demander le chemin.
2. Lire l'état sans lancer de modification : `git --no-optional-locks -C <chemin-exact> status --short --branch`, `git -C <chemin-exact> rev-parse --show-toplevel`. Inspecter les exclusions avec `git check-ignore -v -- .codex/SUIVI.md AGENTS.md`, et le suivi avec `git ls-files -- .codex AGENTS.md` depuis la racine vérifiée. Ne pas afficher de contenu de secrets ; lister seulement les chemins utiles.
3. En cas de refus, conserver l'erreur expurgée : chemin inexistant, dépôt absent, Permission denied, dubious ownership, exclusions manquantes ou fichiers privés suivis. Propriétaires/ACL peuvent être lus si nécessaire. Ne pas multiplier les relances ; appliquer ERROR_RECOVERY.md et les demandes techniques d'accès du client.
4. Présenter un bilan bref : racine/branche, état propre ou changements utilisateur à préserver, protection des fichiers privés, blocage éventuel, statut vérifié/non vérifié. Ne pas confondre statut propre, tests réussis et autorisation de modifier.
5. Si une correction est nécessaire, présenter commandes exactes, chemin, portée locale/globale/session, effets, diff de .gitignore s'il y a lieu et récupération. Attendre l'accord spécifique avant git init, safe.directory, retrait d'index, modification de .gitignore ou droits. Aucun wildcard de confiance, reset, clean, add, commit ou push automatique. Une correction d'accès non réalisable par l'agent est confiée à l'utilisateur sans prétendre qu'elle a été effectuée.
6. Après accord, appliquer uniquement la correction présentée avec les permissions techniques requises, puis recontrôler les points concernés. Ne pas relancer tout le diagnostic sans raison. Si l'action modifie la confiance Git, ne pas la masquer dans un lot de code ou de documentation.

Si tout est correct : dire « Vérification Git terminée, aucune correction nécessaire » et attendre la demande de travail. Pour modifier le projet ensuite, présenter le lot concret habituel et attendre son accord. Le feu vert du diagnostic Git n'est pas un accord de code. Le diagnostic déclenché en lecture seule ne crée ni mémoire ni rapport sur disque ; le bilan reste dans le chat, à moins qu'une consignation soit explicitement autorisée.

Message conseillé : « Vérifie Git au démarrage de ce projet : statut, accès et exclusions de .codex/ et AGENTS.md. Reste en lecture seule. Si une correction est nécessaire, montre-moi les commandes et les effets, puis demande mon accord avant application. »

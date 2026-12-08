# Travail ponctuel sur deux PC — plugin 1.2.0

## Activation et portée

Exemple : « Pour cette mission, tu coordonnes ici et tu confies le back à PC-SECONDAIRE. »
Ce choix concerne cette mission de ce dépôt uniquement. Aucun service Windows, tâche planifiée, port réseau ou changement de pare-feu n'est installé. Le pack projet v29 et les profils personnalisés restent inchangés. Le skill est fourni par le plugin, il fonctionne sans migrer les projets existants.

## Transport principal : chats Codex

1. Inventorier les chats accessibles et leurs hostId réels. Faire confirmer le nom du PC par une inspection de son environnement, et sa racine Git par Git. Un titre, un ancien chemin ou un résumé n'est pas une preuve d'identité actuelle.
2. Réutiliser un chat exécutant du bon projet lorsqu'il est approprié et autorisé. S'il manque, respecter l'exigence du client de demande explicite de création ; proposer le brief ci-dessous. Ne pas envoyer une mission à un ancien chat personnel sans rapport.
3. Envoyer un seul brief borné. Les messages entre chats sont disponibles seulement si les outils et leurs accès le permettent. Ne jamais fabriquer un identifiant, ni supposer qu'une machine hors ligne a reçu le travail.
4. Attendre les états avec les curseurs de l'outil d'attente. Conserver le coordinateur actif jusqu'au retour ou signaler l'absence de récepteur. Il n'existe pas de surveillance permanente ajoutée par ce plugin.

## Git et contrats

Deux clones indépendants du même dépôt. Une branche par tâche/PC, depuis le même SHA de base. `main` reste la branche d'intégration. Éviter un dossier de travail partagé via SMB/OneDrive. Le front peut développer sur des exemples de réponses approuvés pendant que le back réalise l'API. Les contrats, fichiers de configuration communs, dépendances et migrations ont chacun un seul propriétaire. Après livraison, le coordinateur examine les PR et les vérifications d'intégration. Un commit envoyé ne signifie pas que le parcours utilisateur fonctionne.

Ne publier ni .env, secrets, fichiers privés .codex, historique privé ni copie du chat dans GitHub. L'issue contient uniquement un brief technique partageable. Les permissions de commit/push/fusion découlent du mandat humain de la mission.

## Registre local facultatif

Node 18+, aucun paquet. Utiliser une destination privée absolue hors de l'arbre de travail, par exemple dans Documents/Codex/EquipeWeb/missions. Ce registre n'exécute ni Git ni Codex et n'envoie aucune donnée.

```powershell
node plugins/equipe-web/scripts/deux-pc.cjs init C:\chemin-prive\mission.json C:\projets\mon-projet organisation/depot PC-PRINCIPAL
node plugins/equipe-web/scripts/deux-pc.cjs assign C:\chemin-prive\mission.json C:\chemin-prive\brief.json
node plugins/equipe-web/scripts/deux-pc.cjs report C:\chemin-prive\mission.json C:\chemin-prive\retour.json
node plugins/equipe-web/scripts/deux-pc.cjs status C:\chemin-prive\mission.json
node plugins/equipe-web/scripts/deux-pc.cjs close C:\chemin-prive\mission.json
```

Un brief JSON contient `id`, `machine`, `branch`, `baseSha`, `paths` (fichiers ou dossiers relatifs sans glob), `objective`, `acceptance`, `authorization` (référence non sensible du mandat humain). Exemple :

```json
{"id":"back-connexion","machine":"PC-SECONDAIRE","branch":"back/connexion","baseSha":"REMPLACER_PAR_SHA_GIT_COMPLET","paths":["backend/"],"objective":"Réaliser le contrat connexion convenu","acceptance":"Tests API et erreurs convenus","authorization":"Mandat dans le chat coordinateur, lot connexion"}
```

Un retour contient `missionId` (UUID du registre), `taskId`, `machine`, `revision` (1 puis incrément de 1), `state` (`working`, `blocked`, `review`, `failed`, `cancelled`, `integrated`), `summary` et `evidence` (liste de références partageables). Le coordinateur est seul à enregistrer `integrated` après vérification ; les états et preuves restent des déclarations tant que leurs sources ne sont pas vérifiées. Un résultat `review` attend une intégration et ne permet pas encore de fermer la mission. Les retours rejoués, d'une autre mission ou d'une autre machine sont refusés. Le registre doit avoir un seul rédacteur : le coordinateur.

## Relais GitHub si les chats ne communiquent pas

Créer, seulement dans le dépôt autorisé, une issue « Équipe Web / identifiant de mission » contenant le brief partageable. Lier les PR et inscrire les états en commentaires, avec les mêmes identifiants de mission et de tâche. Le PC exécutant doit ouvrir cette issue dans son Codex et accepter la mission ; une issue seule ne lance aucun travail. Utiliser le connecteur GitHub disponible ou une CLI déjà installée/authentifiée. Ne pas installer implicitement de dépendance ou conserver de jeton dans le registre.

Le coordinateur lit cette issue pendant son travail actif et centralise les retours. Pour une alerte après fermeture du chat, une automatisation séparée doit être demandée/configurée et sa disponibilité vérifiée. Elle reste silencieuse tant qu'il n'existe aucun changement utile. En l'absence de transport actif, annoncer la limite immédiatement.

## Brief à transmettre à l'exécutant

> Tu es l'exécutant de la mission [UUID], tâche [ID], sous le coordinateur [chat/hôte]. Vérifie hostname, racine Git et dépôt [owner/repo]. Lis les consignes locales applicables. Base [SHA], branche [branche], chemins attribués [liste]. Objectif [texte], contrat [référence], acceptation [critères], autorisations exactes [mandat]. Signale tout conflit de consignes au coordinateur. Ne modifie pas les fichiers attribués à l'autre PC. Ne touche pas au suivi central. Remonte état, changements, tests réellement exécutés, limites, SHA/PR et questions au coordinateur. Arrête à la limite du mandat. Aucun avis d'agent ne remplace un accord humain.

## Fin et reprise

`close` refuse des tâches actives ou encore en relecture. Sur un blocage, le coordinateur choisit une reprise bornée ou demande l'arrêt à l'exécutant. Après interruption, lire le registre et Git avant toute nouvelle mission. Fermer le registre n'arrête pas un processus distant : confirmer cet arrêt avant d'enregistrer `cancelled`. Une nouvelle mission nécessite un nouveau registre et une nouvelle répartition ; elle n'hérite pas automatiquement du mode deux PC.

# Options conditionnelles de coordination

Lire uniquement la section déclenchée par la mission ; ces instructions restent celles du plugin, indépendantes de la disponibilité d’Obsidian. Les accords, la lecture seule et les capacités réelles du client gardent priorité.

## Audits PHP MVC demandés

Demandes PHP MVC en lecture seule : « faire un test de sécurité », « auditer la sécurité » ou « vérifier l’environnement PHP » déclenchent [php-security-audit](../skills/php-security-audit/SKILL.md), confié au relecteur pour les risques d’exposition des secrets. « Vérifier l’architecture du site », « revoir ce contrôleur MVC POO » ou un refactoring minimal à proposer déclenchent [php-mvc-architecture-review](../skills/php-mvc-architecture-review/SKILL.md), confié à l’architecte. Identifier d’abord la stack ; une demande ordinaire de création de fonctionnalité ne déclenche pas ces audits. Si les deux sont demandés, conserver les deux périmètres. Appliquer le skill pertinent directement dans le même contexte si aucun sous-agent n’est disponible ou autorisé, sans prétendre l’avoir délégué. Ces audits interdisent aussi les écritures de suivi et les tests à effets de bord ; ne pas utiliser le cycle CHG pour transformer leur lecture seule en modification. Pour l’architecture, comparer uniquement les modèles distincts réellement consultés, sinon indiquer la limite et poursuivre la revue.


## Mission explicitement répartie entre PC

Si l’utilisateur répartit cette mission entre machines, appliquer [deux-pc](../skills/deux-pc/SKILL.md). Garder un coordinateur unique et vérifier chaque hôte ainsi que ses compétences disponibles. Déclarer un rapport distant seulement après réception effective, avec le nom vérifié de la machine.


## Relecture EGM facultative

Pour une décision importante, proposer si utile la relecture EGM selon [son contrat d’intégration](egm.md). Fournisseur facultatif et invocation explicite : aucun lancement automatique de revue, aucun nouveau rôle permanent. Les reviewers temporaires doivent avoir un contexte neuf ; sinon signaler que cette capacité manque.

## Recherche sur une plateforme

Pour une lecture ou recherche sur une plateforme, Agent Reach est facultatif selon [son contrat](agent-reach.md). Confier la collecte ciblée à documentation, puis transmettre les sources au spécialiste concerné. Aucun accès implicite aux sessions du navigateur, connexion de compte ou ajout de canal ; préférer le mode public-web et les connecteurs adaptés déjà disponibles.

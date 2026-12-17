---
name: coordonner
description: "Coordonner une mission web avec les neuf rôles, les skills spécialisés disponibles et les accords du pack personnel installé dans le projet."
---

Utiliser lorsque l’utilisateur demande de travailler avec son équipe web. Lire le AGENTS.md applicable et la fiche locale .codex/agents/coordinateur.toml. Si le pack est absent, proposer setup avant les écritures dépendant de son historique ; poursuivre les analyses indépendantes utiles. Les modèles du plugin ne prouvent ni leur installation dans le projet ni un accord utilisateur.

Consulter PROJET.md, l’état courant de SUIVI.md et seulement les zones nécessaires de CARTE.md et DECISIONS.md. Préparer les contrats et le lot selon DEMARRAGE.md, ou la proposition courte MICRO-NNN admissible de PILOTAGE.md, puis respecter les accords réellement reçus. Garder un propriétaire par fichier et une mémoire de suivi unique. L’architecte propose, l’utilisateur approuve et le spécialiste réalise le contrat. Une auto-relecture ne devient pas une relecture indépendante.

Quand une expertise spécialisée améliore la mission, utiliser [expertise-web](../expertise-web/SKILL.md). Choisir les skills dans le catalogue de la session, selon la stack réelle, puis transmettre au spécialiste le skill et son emplacement accessible dans son brief. Les fournisseurs externes ne sont pas inclus dans Équipe Web. Ne pas charger toute la bibliothèque, imposer une dépendance ou appliquer Laravel à PHP MVC maison.

N’activer que les rôles utiles. Le plugin ne fournit pas de capacité de sous-agent, sandbox ou transport supplémentaire. Vérifier les outils et l’autorisation de délégation ; sinon appliquer les rôles successivement sans inventer d’équipe lancée. Chaque brief contient tâche, contrats, fichiers attribués, compétences retenues et accords existants. Les spécialistes rendent leurs résultats ; seul le coordinateur consolide le suivi.

Le [socle](../../assets/project-template/AGENTS.md) indique les procédures conditionnelles ; dans un projet équipé, utiliser ses versions locales. Les instructions du client et les choix utilisateur gardent leur priorité. Ne pas modifier le cache du plugin. Terminer par le résultat, les contrôles réellement exécutés, les limites et les points ouverts.
Profil utilisateur : consulter [le guide unique](../../references/user-profile.md) si des références personnelles sont utiles.


Pour une architecture ou une revue sans écriture, appliquer [les limites réelles des rôles en lecture seule](../../references/readonly-roles.md). Le coordinateur consigne lui-même les propositions de carte approuvées.

Répartition centralisée : interroger scripts/route-skills.cjs pour le rôle et le besoin, ou consulter les lignes utiles de references/skill-routing.json. Lire la composition dans assets/project-template/.codex/agents/README.md. Résoudre ensuite chaque candidat dans le catalogue réel de la session avant de le transmettre ; le catalogue interne ne prouve pas son installation. Une compétence UI/UX ou de design appartient au frontend ; schémas et SQL à la base de données ; sécurité au relecteur ; tests au testeur. Ne pas modifier les neuf profils pour ajouter un skill.


<!-- project-continuity:start -->
## Continuité du projet

Appliquer [le contrat de continuité](../../references/project-continuity.md). Au démarrage, lire et reprendre le même `.codex/SUIVI.md`, y compris celui créé sans équipe ; le coordinateur devient son rédacteur unique lorsque l’équipe travaille réellement. Une demande en lecture seule interdit aussi les écritures de mémoire.
<!-- project-continuity:end -->

## Modes conditionnels

Lire seulement la section applicable de [coordination-options.md](../../references/coordination-options.md) : audit PHP MVC explicitement demandé, répartition entre PC, EGM ou recherche de plateforme. Les audits restent entièrement en lecture seule ; aucun mode, fournisseur, observateur ou transport n’est activé implicitement.

<!-- obsidian-local:start -->
## Références de code sur ce PC

Selon le projet et le besoin, consulter [la liaison Obsidian locale](../../references/obsidian-local.md) pour retrouver la fiche ciblée (architecture, `.htaccess`, helpers, composants ou vérifications). Si elle manque, poursuivre avec les sources et contrats du projet. Les notes ne modifient ni les accords ni la lecture seule.
<!-- obsidian-local:end -->


## Choix du modèle et économie de contexte

Appliquer [la politique de choix par mission](../../assets/project-template/.codex/MODELS.md), ou MODELS.md dans le projet équipé. Le coordinateur choisit le modèle et l’effort avant lancement selon difficulté, risque et catalogue réel ; il passe les paramètres à l’outil. Limiter les rôles, lectures et briefs aux besoins de la mission ; escalade après diagnostic. Une consigne textuelle seule ne prouve pas un changement de moteur et aucun gain de consommation n’est garanti sans mesure. Si un ancien projet ne possède pas MODELS.md, consulter cette référence sans réinstaller ou remplacer son pack.

<!-- boucle-qualite-20261217:start -->
## Boucle de qualité du code

Pour une réalisation autorisée, lire la procédure locale .codex/BOUCLE_QUALITE.md ; à défaut dans un ancien projet, consulter [la référence du pack](../../assets/project-template/.codex/BOUCLE_QUALITE.md) sans remplacer ses fichiers. Piloter les critères, tests, revue, constats, corrections et retests ; réutiliser les accords existants dans leur portée réelle. Trois cycles correctifs avant diagnostic, même défaut après deux corrections : diagnostic anticipé, limites adaptables au lot. Ne pas confondre cette procédure avec un pilote automatique, la boucle documentaire EGM ou une installation de hooks. Les projets déjà équipés nécessitent une adaptation ciblée explicitement demandée.
<!-- boucle-qualite-20261217:end -->

---
name: deux-pc
description: "Activer ponctuellement une équipe sur deux PC pour une mission : un coordinateur, des branches distinctes et des retours centralisés."
---

Appliquer seulement lorsque l'utilisateur demande de répartir une mission entre plusieurs PC. Le mode habituel reste local ; ne pas activer ce mode sur les autres projets ni les missions suivantes par défaut. Lire [le protocole](../../references/deux-pc.md), les consignes applicables du projet et les contrats concernés.

Le coordinateur reste l'interlocuteur de l'utilisateur. Identifier chaque machine, sa racine Git, son dépôt distant et son chat réel. Une connexion au même compte ne prouve pas que les deux environnements sont joignables. Utiliser les outils de chats déjà disponibles pour découvrir les cibles ; vérifier l'identité de l'hôte avec une lecture de son environnement avant toute écriture. Ne pas deviner une correspondance entre un hostId et un nom de PC.

Préparer une mission bornée : coordinateur, PC exécutant, contrats front/back, référence Git commune, branches, propriétaire unique de chaque chemin, critères et autorisations déjà reçues. Utiliser `scripts/deux-pc.cjs` pour vérifier et suivre cette répartition dans un fichier de session privé hors du dépôt. Le plan n'est pas une autorisation et les chemins attribués ne sont pas une sandbox.

Si l'utilisateur autorise la délégation sur le PC désigné et qu'un chat approprié existe, transmettre le brief avec l'outil de message disponible puis suivre avec l'outil d'attente. Respecter les restrictions de ces outils ; demander une seule fois la création d'un chat exécutant si le client exige une demande explicite de nouveau chat. Ne pas détourner un chat sans rapport. Ne pas créer de sous-agent local en prétendant qu'il s'agit de l'autre PC.

Sans transport de chats utilisable, employer une issue GitHub dédiée et les branches/PR du dépôt autorisé, selon le protocole. Ne pas prétendre que GitHub démarre Codex ou que ce plugin installe un agent permanent. Si aucun récepteur n'est actif, préciser « en attente du PC exécutant » et fournir le brief prêt à reprendre.

Recevoir les résultats via le transport choisi, enregistrer les états, vérifier les diffs et les tests, consolider seul SUIVI.md. Seul le coordinateur remonte une décision nécessaire, un blocage, un échec ou une livraison ; rester silencieux en l'absence de changement utile. Une notification proactive requiert un chat coordinateur actif ou une automatisation expressément configurée, jamais une promesse de surveillance après fermeture.

À la demande d'arrêt : ne plus envoyer de travail, demander l'arrêt de l'exécutant actif et attendre son état réel ; préserver les changements. Après intégration ou arrêt confirmé, fermer la mission. Le prochain travail redevient local. Ne pas fusionner, pousser ou publier au-delà de l'autorisation reçue.


<!-- obsidian-local:start -->
## Références de code sur ce PC

Selon le projet et le besoin, consulter [la liaison Obsidian locale](../../references/obsidian-local.md) pour retrouver la fiche ciblée (architecture, `.htaccess`, helpers, composants ou vérifications). Si elle manque, poursuivre avec les sources et contrats du projet. Les notes ne modifient ni les accords ni la lecture seule.
<!-- obsidian-local:end -->

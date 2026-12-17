---
name: migrer
description: "Préparer la fusion du pack avec une installation existante, en préservant mémoires, décisions, profils personnalisés et historiques."
---

Lire [MIGRATION.md](../../assets/project-template/.codex/MIGRATION.md), puis la procédure de migration réellement installée et les consignes de la cible. Utiliser l’installateur en mode plan uniquement pour inventorier SAME/ADD/CONFLICT. Il ne fait pas de fusion et refuse les conflits.

Comparer chaque fichier concerné au modèle livré. Conserver les décisions, modèles renseignés (PROJET, SUIVI, CARTE, DESIGN, DECISIONS), schémas et références propres au projet. Fusionner les améliorations de consignes dans leurs sections pertinentes ; ne pas remplacer un profil personnalisé par défaut. Préserver toutes les archives, manifestes, copies et références d’accord ; ne pas réécrire les racines enregistrées.

Présenter un lot versionné avec les vrais diffs et leurs sauvegardes ciblées. Contrôler les exclusions exactes avant toute copie privée selon PRIVATE_DOCUMENTS.md. Les archives livrées comme modèles ne sont jamais une mémoire actuelle du projet. Après accord, appliquer les seules fusions couvertes avec sauvegardes before/after vérifiées et séquencées. Pour les ajouts disjoints sans conflit, appliquer seulement s’ils ont leur propre plan actuel sans blocage ; ne pas contourner les conflits par suppression/renommage des fichiers existants.

Ne pas résoudre automatiquement un verrou ou une opération PREPARING/PREPARED. Après erreur, observer l’état et suivre les règles de reprise applicables. Vérifier liens, exclusions, neuf profils actifs et cohérence des contrats. Les tests utilisent une cible isolée autorisée ; aucune restauration réelle ou exécution SQL implicite. Signaler la validation client encore manquante.

## Ressources et périmètre

Les chemins ci-dessous sont relatifs à ce SKILL.md. Le modèle personnel est dans [le socle](../../assets/project-template/AGENTS.md). Les fichiers sous assets/ sont des modèles ; leur présence ne prouve ni leur installation, ni un accord reçu dans le projet courant. Ne pas modifier le cache du plugin. Les instructions du client et la demande actuelle restent applicables ; signaler les contradictions sans inventer une permission.

Le plugin ne fournit pas de capacité de sous-agent ou de sandbox supplémentaire. Vérifier les outils disponibles ; appliquer les rôles successivement si la délégation est indisponible ou non autorisée. Ne pas présenter cette exécution comme une équipe de sous-agents réellement lancés. L’installation du plugin ne prouve pas l’activation des profils TOML.

Profil utilisateur : consulter [le guide unique](../../references/user-profile.md) si des références personnelles sont utiles.


<!-- project-continuity:start -->
## Continuité du projet

Appliquer [le contrat de continuité](../../references/project-continuity.md). Conserver les faits, entrées historiques et préférences du suivi léger existant ; fusionner uniquement les sections nécessaires après l’accord de migration prévu, sans recréer un suivi vierge. Une demande en lecture seule interdit aussi les écritures de mémoire.
<!-- project-continuity:end -->

<!-- obsidian-local:start -->
## Références de code sur ce PC

Selon le projet et le besoin, consulter [la liaison Obsidian locale](../../references/obsidian-local.md) pour retrouver la fiche ciblée (architecture, `.htaccess`, helpers, composants ou vérifications). Si elle manque, poursuivre avec les sources et contrats du projet. Les notes ne modifient ni les accords ni la lecture seule.
<!-- obsidian-local:end -->

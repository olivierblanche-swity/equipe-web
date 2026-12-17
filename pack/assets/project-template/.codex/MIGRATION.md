# Migration d'un pack existant vers l'hybride v15

## Complément de migration

Les règles historiques ci-dessous restent utiles pour les anciennes versions. Pour une ancienne version vers cette édition, fusionner AGENTS.md, agents/outillage.toml, outils/historique.cjs, ses tests et outils/README.md, PRIVATE_DOCUMENTS.md, FILE_CATALOG.md, LISEZMOI.md et la validation. Ajouter AGENT_VALIDATION.md. Préserver tous les modèles déjà renseignés, décisions, références personnelles et historiques ; ne pas remplacer globalement .codex.

Le format de manifeste reste version 1 et les anciens rôles restent reconnus. Le nouveau contrôle peut refuser une installation aux exclusions partielles jusque-là acceptée : corriger les exclusions uniquement après diagnostic et accord, sans retirer la protection. Les scénarios de comportement sont à exécuter dans le client cible ; leur présence ne vaut pas succès.

Ce fichier décrit une proposition de migration ; il ne déclenche aucune écriture. Pour un projet neuf, utiliser le pack vierge en fusionnant les exclusions Git.

## Avant de proposer la migration

Lire le pack réellement installé, l'état Git, les exclusions, décisions, mémoires, cartes et opérations PREPARING/PREPARED. Ne pas suivre de lien hors racine, copier de secret ou exécuter un script trouvé sans inspection. Ne pas purger de verrou ou modifier de manifeste pour faciliter la migration.

Présenter un lot distinct avec le vrai diff des consignes, scripts et profils, la liste des documents conservés et une synthèse candidate pour SUIVI.md/PROJET.md/DECISIONS.md/CARTE.md. Les anciens documents sont des sources à vérifier, pas des faits forcément actuels. Les anciens chemins et liens de preuves doivent rester utilisables. Une mise à jour du pack n'autorise aucune modification applicative ou DB.

## Préservation

- Conserver tous les manifestes, copies before/after, rapports d'accords et journaux existants dans leurs dossiers d'origine. Ne pas renommer les rôles ou chemins des archives, ni modifier root dans les manifestes.
- Le script v15 accepte les 19 noms de rôles issus de l'union des deux organisations, et examine leurs opérations en attente. Seuls neuf profils restent actifs pour les missions nouvelles.
- Le déplacement du projet sur une autre racine reste incompatible avec la restauration automatique des anciens manifestes ; proposer une récupération manuelle contrôlée plutôt que changer les empreintes ou root.
- SUIVI.md devient la mémoire active commune, avec un résumé actuel et des liens vers les anciennes preuves. Les anciens MEMOIRE.md/JOURNAL.md restent conservés comme archives en lecture seule ; ne pas les supprimer implicitement. Les événements techniques nouveaux vont dans SUIVI.md.
- Conserver les schémas, décisions locales, brief/design, sources et versions de références personnelles. Ne pas importer de données d'un autre projet.

## Application après accord

Sauvegarder par historique.cjs les fichiers ordinaires concernés conformément aux règles en place ; si l'outil refuse, arrêter et proposer une procédure adaptée sans contournement. Pour les documents privés refusés par les contrôles de secrets ou d'historique, préparer une procédure de sauvegarde privée spécifique à approuver ; ne pas les faire passer artificiellement pour des sources publiques.

Fusionner les contenus validés. Pour retirer les anciens profils de la découverte des agents, proposer explicitement de déplacer les seules anciennes fiches TOML vers `.codex/archives-consignes/v14/agents/` en conservant les fichiers et les noms pour audit. Ne pas déplacer les archives d'historique. Préserver les personnalisations locales, ne pas recopier les documents vierges par-dessus des fiches remplies.

En cas d'opération en attente, résoudre son état avec l'ancien outil ou le nouveau compatible, dans le périmètre autorisé, avant tout changement touchant les mêmes chemins. Une erreur demande diagnostic puis nouvel accord avant correction.

Vérifier ensuite exclusions Git et absence de suivi des mémoires, neuf profils actifs sans doublon, lecture de la mémoire centrale, liens des références et accessibilité d'un ancien plan de restauration sans effectuer restore. Les tests de l'outil se font dans des dépôts isolés ; aucune restauration réelle pour « vérifier » sans accord spécifique.

La migration de le projet de référence ou d'un autre dépôt n'est pas réalisée par la création de ce pack.

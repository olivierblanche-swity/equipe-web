# Mémoire active et archives

SUIVI.md reste l'unique mémoire de travail. En tête : mission, statut, accords applicables, blocages, contrats et prochaine action. Garder les tâches ouvertes, décisions en attente, dernières versions utiles et réserves de raccordement. Les décisions durables restent dans DECISIONS.md ; les chemins et contrats dans CARTE.md. Référencer au lieu de recopier.

## Quand réduire le suivi

Le coordinateur vérifie à la clôture d'un lot si le suivi dépasse 300 lignes ou 40 Ko, ou contient des lots clos d'un mois précédent. Ces seuils sont des déclencheurs d'examen, pas une limite autorisant à retirer des faits utiles. Aucun calendrier, service ou automatisation de fond. Lire au démarrage l'état courant et les entrées de la mission, pas les archives complètes.

## Archivage conservateur

L'entretien factuel autorisé inclut l'archivage des seules entrées closes selon cette procédure. En lecture seule, aucune opération. Avant toute écriture, appliquer PRIVATE_DOCUMENTS.md : exclusions Git effectives, absence de secret, sauvegardes ciblées avant/après et empreintes. Ne jamais archiver une tâche ouverte, un échec non résolu ou une décision attendue.

1. Arrêter les écritures concurrentes de mémoire et attendre la fin des opérations historique.cjs ; relire SUIVI.md et vérifier son empreinte avant l'édition. Ne jamais supprimer un verrou pour continuer.
2. Sélectionner les entrées closes et leurs événements techniques associés. Conserver leurs textes, dates, références d'accord, tests et limites sans réinterprétation. Un événement dont le lot ou le statut est incertain reste actif.
3. Créer un nouveau fichier privé `.codex/archives/follow-up/YYYY-MM/<identifiant-unique>.md`, sans écraser une archive. Date issue des faits ; pour les versions, conserver les identifiants CHG dans l'index. Vérifier que le chemin reste dans la racine, sans lien symbolique. Aucun déplacement de `.codex/equipe/` ou de `private-history/`.
4. Relire l'archive et comparer les entrées transférées à l'original (contenu et nombre) avant de retirer leur duplication du suivi. Vérifier que SUIVI.md n'a pas changé entre-temps ; sinon arrêter et reprendre sur son état réel, sans écraser d'ajouts.
5. Conserver dans SUIVI.md un résumé bref et une ligne d'index : chemin d'archive, période, IDs, nombre d'entrées et SHA-256 du fichier. Préserver tous les éléments encore utiles à la mission et les événements récents non classés.
6. Vérifier absence de perte, liens, empreintes et faits actifs ; finaliser les copies documentaires. Signaler tout échec partiel, garder les copies et ne pas effacer la source si l'archive n'est pas vérifiée. Il n'y a pas de restauration atomique promise.

Les archives sont des preuves historiques figées, pas une deuxième mémoire à entretenir. Les consulter par recherche ciblée sur un ID, une date ou une décision, puis vérifier les faits actuels dans le projet. Aucun secret, dump ou longue sortie sensible. Aucun effacement d'archives, réécriture d'accord ou purge automatique. Une restauration demande diff inverse et nouvel accord ; historique.cjs ne restaure pas ces documents privés.

Cette procédure utilise les outils de fichiers disponibles ; aucun script d'archivage automatique n'est livré ni exécuté. Au moindre doute sur la conservation, laisser l'entrée active et signaler le besoin de revue.

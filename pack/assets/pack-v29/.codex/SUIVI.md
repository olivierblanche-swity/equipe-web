# Suivi du projet

Modèle vierge à renseigner dans le projet cible : ne pas y consigner l’entretien du pack.

Unique mémoire active du projet ; le coordinateur consolide les résultats des rôles avant de rendre la main. Vérifier les faits dans les fichiers actuels. Aucun secret, donnée personnelle ni historique d’un autre projet. Lire seulement l’état courant et les entrées utiles ; règles de tenue et d’archivage : MEMORY.md.

## État courant
- Projet, branche, dernière actualisation :
- Mission en cours et statut :
- Niveau d’intervention, justification et incertitudes bloquantes :
- Dernier contrôle de cohérence documentaire, périmètre et divergences :
- Fichiers utiles :
- Prochaines étapes et questions :

## Tâches
Statuts : A ANALYSER, PROPOSE, ATTENTE ACCORD, APPROUVE, EN COURS, ECHEC A DIAGNOSTIQUER, A VERIFIER, TERMINE. Un critère obligatoire ouvert empêche TERMINE.

| ID / version | Objectif et critères | Responsable, chemins | Accord (référence) | Statut | Tests et limites | Archive historique |
|---|---|---|---|---|---|---|

## Blocages à signaler immédiatement
Une entrée ici ne remplace pas l'information directe à l'utilisateur.

| ID | Fait et preuve expurgée | Partie suspendue | Signalé à l'utilisateur | Décision nécessaire | Statut |
|---|---|---|---|---|---|

## Vérifications documentaires
Un fait technique incertain ou dépendant de la version est vérifié dans la source officielle de la version réelle, puis noté ici. Distingue : fait documenté, comportement observé dans le code, résultat d'un test exécuté, proposition de conception.

| Date | Composant et version | Lien et section | Fait établi | Décision concernée |
|---|---|---|---|---|

## Versions (tenu par outillage)
Distingue déclarée, verrouillée, installée, stable publiée.

| Composant | Déclarée | Verrouillée | Installée | Cible stable compatible | Prérequis | Support / EOL (source) | Changements cassants | Priorité | Date, liens |
|---|---|---|---|---|---|---|---|---|---|

Décisions de mise à jour (proposition, décision humaine, report et raison) : à consigner ici ; ne repropose pas un point reporté sans fait nouveau.

## Mesures de performance
Compare des conditions identiques ; indique les données manquantes. N'invente aucun gain. frontend et backend proposent, testeur mesure, le coordinateur arbitre.

| ID | Scénario | Environnement, jeu de données | Outil | Avant | Après | Répétitions | Conclusion, limites |
|---|---|---|---|---|---|---|---|

## Journal des changements
Une ligne par changement : date, CHG-NNN-vN, statut (PROPOSE / APPROUVE / APPLIQUE / ECHEC / RESTAURE), résumé, référence de l'accord, fichiers, tests. L'outil historique.cjs ajoute aussi ses événements techniques à la fin de CE fichier avec le rôle et l'identifiant. Les copies avant/après et manifestes restent séparés par rôle dans .codex/equipe/ ; ce sont des sauvegardes, pas des mémoires supplémentaires.

- (aucun changement enregistré)


## Règles de continuité

Appliquer MEMORY.md et PRIVATE_DOCUMENTS.md : coordinateur seul rédacteur explicite, relecture du dernier état, aucune édition pendant la journalisation d’historique.cjs. Préserver ses événements. Décisions durables dans DECISIONS.md ; chemins/contrats dans CARTE.md ; preuves longues dans les archives référencées. Aucun suivi par rôle, purge ou suppression massive implicite.

## Préparation / raccordement (si applicable)
- Phase demandée et lot validé :
- Source de schéma disponible / inconnue et vérifications :

| Élément/fichier | État (PRÉPARÉ / RÉSERVÉ / À RACCORDER / VÉRIFIÉ) | Information manquante | Adaptation prévue | Preuve / limites |
|---|---|---|---|---|

Ossature prête ne signifie pas backend opérationnel. Ne pas charger de données simulées comme résultats réels. Le raccordement ultérieur suit BACKEND_PREPARATION.md et un nouveau lot approuvé.

## Index des archives closes

| Chemin | Période | IDs | Nombre d’entrées | SHA-256 |
|---|---|---|---|---|

Aucune archive dans ce modèle vierge. Les tâches ouvertes restent dans ce fichier.

# Revue Goldfish à la demande

Ce mode reprend la procédure du coffre : préparer un examen ciblé avec une persona EGM et un contexte de conversation neuf. Il ne remplace pas le protocole complet EGM lorsqu’il est explicitement demandé.

1. Définir cible, standards, sources autorisées et périmètre de lecture.
2. Choisir et lire une persona sous `egm/agents`, ainsi que les indications du client dans `egm/docs/codex.md` si applicable.
3. Si la délégation est disponible et autorisée, lancer le relecteur avec un contexte neuf. Fournir seulement persona, cible, standards et sources sélectionnées, sans historique ni réponse attendue.
4. Exiger une lecture réelle des fichiers fournis et des constats situés, justifiés et accompagnés de recommandations. La revue reste en lecture seule.
5. Attendre la fin, puis vérifier les constats dans les sources. Corriger uniquement dans le périmètre autorisé et tenir le suivi existant.

Sans possibilité de contexte neuf, signaler que cette revue indépendante n’a pas pu être réalisée. Une auto-relecture ne doit pas prendre son nom. Les fichiers d’instructions peuvent encore être hérités ; un contexte conversationnel neuf n’est pas une sandbox de fichiers.

Les sources [EGM](../egm/README.md), leurs personas et la [licence Apache-2.0](../egm/LICENSE) sont conservées ensemble. Elles ne sont ni installées comme plugin ni exécutées par la simple lecture de ce dépôt.

## Lien avec la boucle de code

La [boucle de qualité](boucle-qualite.md) organise code, tests, revue et corrections. Goldfish reste une revue indépendante à contexte neuf lorsqu’il est demandé ; ses restrictions propres sont conservées et les exécutions reviennent au testeur. Une boucle documentaire EGM ne remplace pas les tests du code.

---
name: php-mvc-architecture-review
description: "Vérifier en lecture seule l’architecture d’un site PHP MVC et ses contrôleurs POO lorsque l’utilisateur demande de vérifier l’architecture du site, les responsabilités MVC ou un refactoring minimal. Propose les corrections et tests sans les appliquer."
---

# Revue d’architecture PHP MVC POO

Mission de l’architecte, avec relecture si utile. Déclencher sur la demande en langage courant dans un projet PHP MVC identifié. Pour Laravel, Vue ou une autre architecture, utiliser une expertise adaptée ; ne pas remplacer leur structure par le MVC maison. Lire les contrats, la carte et les références PHP MVC existants du projet, puis seulement les fichiers nécessaires. Si le périmètre est ambigu, proposer une première zone précise et demander la clarification bloquante.

## Demande de référence

Analyse ce contrôleur PHP MVC orienté objet. Repère les responsabilités mal réparties, les dépendances trop fortes et les difficultés de test. Propose un refactoring minimal respectant l'architecture existante, les namespaces et les classes du projet. Ne modifie aucun fichier. Indique comment vérifier chaque amélioration avec des tests. Compare ensuite les approches des modèles disponibles. Propose les corrections a faire sans rien modifier.

## Exécution

- Pour une demande sur le site entier, repérer d’abord le flux entrée/routage → contrôleur → modèle → vue et les dépendances partagées, puis cibler les contrôleurs concernés. Conserver les routes, signatures, namespaces, classes et conventions existants ; ne pas inventer de défaut parce que le projet emploie un MVC maison plutôt qu’un framework.
- Identifier les responsabilités mélangées, SQL dans les contrôleurs/vues, logique métier de présentation, dépendances globales et couplages empêchant un test isolé. Relier chaque problème à un scénario concret et à un chemin/ligne. Distinguer problème observé et préférence personnelle.
- Proposer la plus petite amélioration qui traite le problème : déplacement ciblé, paramètre explicite ou point de substitution pour un test. Ne pas ajouter systématiquement de couche service, repository, conteneur ou interface ; justifier toute abstraction par un besoin réel. Respecter les comportements attendus et signaler les risques sur les appels existants.
- Pour chaque amélioration, décrire les tests à prévoir : entrées/cas limites, dépendances fictives, résultat ou contrat attendu, vérification des routes/réponses/rendus selon le changement. Donner la commande pertinente seulement si le projet permet de l’établir. Décrire les tests ne signifie pas les avoir écrits ni exécutés.
- Ne modifier ni créer aucun fichier, y compris tests, rapport, documentation, carte ou mémoire. Ne lancer ni test applicatif à effets de bord, ni installation, requête DB, migration ou correction. Ne pas ouvrir les fichiers de secrets ou afficher leurs valeurs.

## Comparaison de modèles

Vérifier les capacités réellement exposées et les autorisations du client. Si plusieurs modèles distincts sont disponibles et leur consultation est autorisée, leur donner le même périmètre, les mêmes fichiers non sensibles et les mêmes contraintes en lecture seule. Comparer leurs constats, la simplicité des propositions, la compatibilité avec le projet, les risques et les tests proposés ; citer les modèles effectivement exécutés et les limites. La sélection d’un modèle ou une délégation reste soumise aux règles du client et aux choix de l’utilisateur.

Si un seul modèle est accessible, le dire et poursuivre la revue utile sans attendre : ne pas inventer les réponses d’autres modèles et ne pas présenter plusieurs sous-agents d’un même modèle comme un comparatif de modèles. Une comparaison théorique doit être annoncée comme telle et ne remplace pas l’essai réel demandé.

## Restitution en français

Présenter les constats prioritaires, les corrections minimales proposées, leurs fichiers/impacts et la manière de les tester. Ajouter la comparaison réellement obtenue ou la limite rencontrée. Aucune proposition ne vaut accord pour appliquer les changements.

<!-- obsidian-local:start -->
## Références de code sur ce PC

Selon le projet et le besoin, consulter [la liaison Obsidian locale](../../references/obsidian-local.md) pour retrouver la fiche ciblée (architecture, `.htaccess`, helpers, composants ou vérifications). Si elle manque, poursuivre avec les sources et contrats du projet. Les notes ne modifient ni les accords ni la lecture seule.
<!-- obsidian-local:end -->

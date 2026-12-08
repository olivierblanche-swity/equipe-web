# Obsidian et continuité

## Une mémoire technique, une synthèse documentaire

Lire les consignes du projet et son suivi `.codex/SUIVI.md` à la reprise. Vérifier ensuite les fichiers réels et Git. Conserver l’historique existant : l’arrivée d’Équipe Web ne réinitialise pas le suivi.

Le suivi conserve décisions, fichiers, tests, limites et prochaine action. La fiche du projet dans Obsidian en garde une synthèse courte et datée. Les cours et solutions regroupent seulement les connaissances réutilisables, avec leur source et leur contexte. Les conversations brutes, secrets et données de tiers ne sont pas des fiches de connaissance.

Le [skill de continuité fourni](../complements/project-continuity/SKILL.md) peut aussi être utilisé sans toute l’équipe. Le coordinateur devient le rédacteur unique du suivi quand l’équipe intervient réellement.

## Consultation ciblée

Chercher d’abord dans l’index du sujet ou du projet, sélectionner les notes pertinentes et les lire avant de les transmettre. Une liste de chemins ne prouve pas une lecture. Conserver la provenance des décisions et distinguer source, observation, proposition et contrôle exécuté.

Une demande en lecture seule interdit aussi les mises à jour de suivi et de coffre. Un accès cloud ou un autre assistant ne dispose pas automatiquement des fichiers locaux. Ne pas créer de synchronisation ou copier les réglages d’un autre ordinateur implicitement.

## Registre local facultatif

Le lecteur du pack attend, par défaut, `~/.codex/equipe-web-local/obsidian-projects.json` ou l’équivalent sous `CODEX_HOME`. Commencer par adapter l’[exemple désactivé](../examples/obsidian-projects.example.json) : machine réelle, coffre réel, projet et correspondance Git. Ne pas publier ce registre une fois rempli.

Depuis la racine du dépôt, un registre déjà configuré peut être interrogé ainsi :

```text
node pack/scripts/obsidian-project.cjs --project CHEMIN_ABSOLU_DU_PROJET --topic architecture
```

Un résultat résolu fournit des chemins et métadonnées ; lire ensuite les notes utiles. Sans registre valable ou si la machine ne correspond pas, poursuivre avec les fichiers du projet sans inventer un accès au coffre. Ce lecteur n’effectue aucune synchronisation.

Les routeurs de la bibliothèque privée de l’auteur ne sont pas embarqués : ils dépendent de son catalogue et de ressources non distribuées. Chaque utilisateur peut garder ses propres index et outils existants.

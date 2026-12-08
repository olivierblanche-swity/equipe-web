# Carte du projet

Tenue par l'architecte. Inventaire factuel : chemins exacts, incertitudes déclarées, relations démontrées distinguées des hypothèses. Exclus de l'analyse détaillée : `.git`, `.codex`, dépendances, fichiers générés (recense leurs chemins sans les analyser). Aucun contenu de secret ou de fichier d'environnement.

- Date, racine logique, branche et révision Git :
- Limites de l'inventaire (accès refusés, exclusions, liens symboliques) :
- Points d'entrée :

## Arborescence
(dossiers et fichiers utiles, un mot sur le rôle de chaque zone)

## Routes
| URL | Méthode | Nom | Contrôleur / action | Vue ou composant | Preuve (fichier) | Statut (démontrée / non résolue) |
|---|---|---|---|---|---|---|

## Flux et relations
| Source | Destination | Nature (route vers contrôleur, contrôleur vers modèle, modèle vers table, composant vers endpoint, asset vers sortie de build) | Preuve | Démontré / hypothèse |
|---|---|---|---|---|

## Utilitaires et fonctions partagées
(nom, emplacement, usages)


## Inventaire complet des chemins
Recenser tous les chemins accessibles sous la racine, y compris ignorés et non suivis, sans lire le contenu des secrets. Représenter .git et .codex par une entrée pour éviter la récursion. Les dépendances et fichiers générés restent recensés sans analyse détaillée ; si volumineux, utiliser .codex/INVENTAIRE.tsv et ne pas le charger entièrement à chaque mission. L’arborescence ci-dessus reste un résumé. Marquer les liens sans les suivre hors racine, les exclusions et les accès refusés. Git seul ne suffit pas à cet inventaire.

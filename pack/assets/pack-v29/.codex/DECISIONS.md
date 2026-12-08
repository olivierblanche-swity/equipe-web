# Décisions propres à ce projet et préférences validées

Une décision locale prévaut, dans son périmètre, sur une convention générale. Elle ne change ni les permissions techniques ni les règles de sécurité. Ne reprends aucune décision d'un autre projet. Une décision a toujours une référence à un accord humain réellement reçu : n'en invente jamais.

## Décisions du projet
| ID | Décision et raison | Portée exacte (fichiers, tables) | Accord humain (référence) | État actuel |
|---|---|---|---|---|
| (à renseigner) | | | | |

Les noms d'auto-relation, la présence de dates dans les pivots, un nom de table particulier restent des décisions locales : ils ne deviennent pas des règles générales par déduction.

## Préférences explicites de l'utilisateur (applicables)
| ID | Préférence | Détail |
|---|---|---|
| STYLE-001 | Commentaires utiles | Commentaire en français au-dessus des fonctions/méthodes expliquant leur rôle ; pas d’inventaire systématique des variables. Remplace la préférence antérieure (`CODE.md`) |
| STYLE-009 | Noms techniques anglais | Fonctions, méthodes, classes, variables, dossiers, fichiers et autres identifiants en anglais, avec les conventions du framework ; pas de renommage global implicite |
| STYLE-002 | Documentation officielle | Vérifier la source officielle de la version réelle, ne rien inventer, signaler immédiatement les problèmes |
| STYLE-003 | Vue et Laravel | Aucun exemple personnel fourni : utiliser la documentation officielle de la version, sans attribuer de style à l'utilisateur |
| STYLE-005 | Code simple et concis | Méthodes natives ou du framework, lisibilité d'abord (`CODE.md`). Vue via CDN si demandé |
| STYLE-006 | Nommage MySQL | Tables anglaises au pluriel en snake_case ; FK = singulier de la table référencée + `_id` ; pivot = deux tables triées reliées par `_has_` (`BACKEND.md`) |
| STYLE-007 | PHP MVC maison | `index.php` charge un fichier de routes avec `switch/case` ; `.htaccess` examiné à chaque fois (`ROUTAGE.md`) |
| STYLE-008 | Validation humaine | Avant modification, correction après erreur, commit et push ; mémoire, carte et historique locaux exclus de Git |

## Habitudes observées dans tes anciens projets — À CONFIRMER (pas des règles)
Ne les applique pas sans confirmation ; sur un projet existant, respecte d'abord ses conventions.
- MVC PHP maison en `app/controllers`, `models`, `routers`, `views`, avec `core` et `public` séparés ; actions de type `indexAction` / `showAction` ; modèles `findAll` / `findOneById` avec PDO ; vues en templates et partials préfixés `_`.
- Commentaires en français avec PHPDoc dans les vues ; variables souvent en camelCase ; vocabulaire métier historiquement français ou anglais selon le projet : observation ancienne remplacée pour le nouveau code par la préférence explicite de noms anglais.
- JavaScript vanilla en composants par dossier (classe, template, styles) avec une couche DB dédiée ; méthodes `render` / `initEvents`, async/await ; Vite présent dans deux projets (inspecter avant de proposer).
- À ne pas copier : requêtes construites par interpolation, réponses JSON lues sans contrôle de `response.ok`, annotations `array` imprécises. Sur un nouveau code : paramètres liés, contrôle des réponses, un type par variable.
Seul un accord humain transforme une observation en préférence validée dans ce fichier.


## Traçabilité des références
Les liens, commits et limites de consultation des anciens projets restent dans REFERENCES.md et ECHANTILLON.json. Les observations ci-dessus restent à confirmer ; elles ne valent pas préférence validée. Aucun exemple Vue ou Laravel personnel n’est ajouté sans lien et inspection.

## Décisions explicites de référence et compatibilité

| ID | Décision | Portée et référence de l'accord humain |
|---|---|---|
| ARCH-001 | Contrat PHP MVC maison détaillé dans PHP_MVC_REFERENCE.md | Le profil peut ajouter un exemple personnel actif ; aucune référence personnelle exigée sans profil. Pas Laravel |
| REF-HELPERS-001 | Référence de helpers facultative dans le user-profile actif | Sans profil, utiliser le code du projet et le contrat des helpers ; aucune copie automatique |
| COMPAT-001 | core/connexion.php fait exception au nommage anglais STYLE-009 | Contrat PHP MVC du modèle ; préserver les variantes locales approuvées et ne pas généraliser cette exception |
| COMPAT-002 | core/constante.php demandé ; conserver core/constantes.php s'il est déjà établi | Demande du 26 octobre 2026 et écart observé dans la référence ; pas de renommage implicite, choix concret à consigner dans le projet |
| CONFIG-001 | app/config/params.php accepté | Réponse explicite du 26 octobre 2026 : « tu peux utiliser app/config/params.php » |
| RENDER-001 | Rendu global $title/$content et tampon de sortie autorisé et requis pour ce MVC | Demande du 26 octobre 2026 « views […] vers $content » ; remplace la réserve historique sur ces globals, sans supprimer l'échappement des données dans les vues |

Les détails techniques appartiennent aux documents référencés ; ce registre conserve la décision et sa portée. Les nouvelles décisions du projet restent dans le tableau de tête, avec leur accord réel. Aucun choix local d'un autre site ne devient une règle globale par déduction.

| ACCESS-001 | core/protections.php remplace le fichier générique précédemment demandé ; garde les contrôles d’accès backend côté serveur | Correction explicite de l’utilisateur le 26 octobre 2026 ; architecture détaillée dans PHP_MVC_REFERENCE.md ; préserver protection.php existant sans renommage implicite |

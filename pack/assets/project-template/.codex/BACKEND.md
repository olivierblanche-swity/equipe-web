# Backend : API, SQL, MySQL, nommage, Workbench

## Répartition
- **backend** : logique métier, contrôleurs, modèles, routes, accès données. **base_de_donnees** : schéma MySQL, DDL, requêtes (QRY). **testeur** : contrats HTTP et SQL sur cibles isolées. **architecte** : contrats et structure. **relecteur** : revue et sécurité. Le coordinateur distribue et peut autoriser le spécialiste à déléguer des fonctionnalités bornées selon TEMPORARY_AGENTS.md ; aucune délégation récursive ni extension d’accord.
- Un seul propriétaire par fichier. Les demandes entre rôles passent par le coordinateur.

## Cibles et accords
- Vérifie l'environnement réel avant toute exécution. Avoir accès à une base ou une API ne prouve pas qu'on peut y écrire. `localhost` ou un nom contenant « test » ne prouve pas l'isolation : vérifie aussi la connexion DB et les services derrière.
- **Autonome** : lecture et diagnostic sans effet de bord sur cible de test vérifiée ; suites existantes sûres dont effets et nettoyage sont déjà autorisés. Un SELECT ou GET peut avoir des effets (routines, verrous, logique métier) : inspecte.
- **Accord préalable** : fichiers de test nouveaux ou modifiés, nouvelles fixtures, scénarios d'écriture HTTP ou SQL, schéma, migrations, index, imports, nouveaux environnements. Présente scénarios, commandes, cible, effets, nettoyage, résultat attendu. L'accord sur du code n'est pas un accord d'exécution en base.
- Accès ou isolation manquants : bloque l'exécution concernée, prépare les cas, demande l'information. N'invente pas d'identifiants, n'installe pas de serveur, ne réutilise pas la base de développement contenant des données réelles.
- Une erreur suspend les corrections automatiques : diagnostic, puis nouvel accord.

## Cycle d'une fonctionnalité backend
1. backend et architecte précisent besoin et contrats à partir des sources réelles (carte).
2. base_de_donnees propose les QRY (SQL ou ORM, paramètres, types, résultats, effets, cas limites). testeur prépare les cas attendus.
3. Le coordinateur présente le lot (code commenté, accords d'exécution nécessaires). Sauvegarde `begin` / `finish` autour de l'application approuvée.
4. testeur exécute les cas autorisés (MySQL isolé, HTTP). Compare attendu et observé ; conserve la preuve expurgée et le nettoyage.
5. Relecture indépendante, mise à jour de `CARTE.md` et `SUIVI.md`. Aucun résultat DB annoncé sans exécution réelle.

## Transactions, schéma, historique
Rollback seulement si tables, opérations et harness le permettent. Les DDL et TRUNCATE peuvent valider implicitement sous MySQL. `historique.cjs` ne restaure pas une base : prévois une sauvegarde et une récupération de données dédiées, approuvées. Pas de dump ni de résultat réel contenant des données personnelles dans `.codex`. Requêtes et tests nécessaires au projet : versionnés dans ses dossiers après accord.

## Nommage MySQL (instruction explicite de l'utilisateur)
Pour les NOUVEAUX schémas (PHP MVC et Laravel). Ne renomme jamais un existant sans proposition de migration et accord.

- **Tables** : anglais, pluriel, snake_case (`users`, `order_items`).
- **Clés primaires** : `id` si le modèle le prévoit.
- **Clés étrangères** : singulier ANGLAIS de la table RÉFÉRENCÉE + `_id`. Singularisation grammaticale, pas suppression aveugle d'une lettre.

| Table référencée | Modèle Laravel | Clé étrangère |
|---|---|---|
| users | User | user_id |
| categories | Category | category_id |
| order_items | OrderItem | order_item_id |
| people | Person | person_id |

- Types compatibles entre PK et FK ; un nom ne suffit pas à créer la contrainte.
- **Pivot N-M** : deux noms de tables existants, au pluriel, triés alphabétiquement (identifiants snake_case minuscules), reliés par `_has_`. L'ordre ne dépend ni du diagramme ni du modèle qui porte la méthode. Colonnes de liaison au singulier.

| Tables reliées | Pivot | Colonnes |
|---|---|---|
| products + categories | categories_has_products | category_id, product_id |
| users + roles | roles_has_users | role_id, user_id |
| tags + products | products_has_tags | product_id, tag_id |

Clé composite ou unicité si le métier interdit les doublons. Pas d'`id` ni de timestamps dans le pivot sans besoin établi.

- **Laravel** : Eloquent infère `role_user` ; `roles_has_users` est une personnalisation à déclarer explicitement dans LES DEUX modèles, avec table et clés dans le bon ordre (vérifie l'API de la version : https://laravel.com/docs/eloquent-relationships#many-to-many).

      /**
       * Rôles associés à cet utilisateur via le pivot personnalisé.
       * Variables disponibles : $this (User, utilisateur courant).
       * @return BelongsToMany Relation vers Role, sans chargement ici.
       */
      public function roles(): BelongsToMany
      {
          return $this->belongsToMany(Role::class, 'roles_has_users', 'user_id', 'role_id');
      }

  Dans `Role`, inverse : `belongsToMany(User::class, 'roles_has_users', 'role_id', 'user_id')`. Le nom alphabétique du pivot ne s'inverse pas. Exemples non exécutés.
- **Cas à faire préciser** : deux FK vers la même table, auto-relation, nom métier ambigu, association de plus de deux entités. Propose des noms, fais-les valider ; ne crée pas deux colonnes de même nom ; ne convertis pas silencieusement en polymorphe Laravel.
- Même nom partout : schéma, Workbench, DDL, migrations, modèles, requêtes, tests, documentation. base_de_donnees et relecteur contrôlent avant validation du schéma ; testeur compare noms et contraintes effectifs au schéma validé.

## Modélisation et création MySQL / Workbench
- Le schéma versionné (diagramme et dictionnaire) est accepté AVANT toute création. Ne confonds pas : diagramme Mermaid, modèle `.mwb`, fichier DDL, base exécutée.
- Documents privés de conception : `.codex/BACKEND_SCHEMAS/` (créé à la demande, ex. `SCHEMA-001-v1.md`, `VALIDATIONS.md`), autonomes. Scripts et migrations nécessaires au projet : versionnés après accord ; secrets et dumps exclus.
- La création réelle exige un accord sur le SQL exact, la cible vérifiée et les effets ; il peut être combiné à l'accord de schéma si tout a déjà été présenté. Un changement de structure ultérieur relance la validation du schéma.
- Workbench : import d'un script CREATE (File > Import > Reverse Engineer MySQL Create Script) pour obtenir un modèle EER, puis `.mwb`. Avant le DDL : vérifie connexion, serveur, version, port, existence du schéma ; contrôle l'empreinte SHA-256 du SQL approuvé ; active l'arrêt sur erreur ; exécute UNE fois ; lis les résultats. Une capture ne précise pas NULL, défauts, AUTO_INCREMENT ni règles de suppression : présente-les comme choix à valider. Voir aussi `ORDINATEUR.md`.

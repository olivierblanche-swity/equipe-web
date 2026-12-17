# Code : noms anglais, commentaires utiles et simplicité

S'applique à tous les rôles pour le nouveau code et le périmètre modifié, y compris exemples et tests. Cette instruction remplace l'ancienne obligation de commenter chaque variable.

## 1. Nommage et commentaires

### Identifiants en anglais

Utiliser des noms anglais explicites pour les fonctions, méthodes, classes, composants, variables, paramètres, propriétés, constantes, dossiers, fichiers, nouvelles routes et clés techniques. Exemples : formatDate, truncateText, PostController, controllers/, models/, views/, routes/. Choisir le vocabulaire métier anglais cohérent et conserver les conventions de casse et de structure du langage, du framework et du dépôt. Ne pas imposer camelCase à un emplacement exigeant snake_case ou kebab-case. Les conventions de tables et pivots restent définies dans BACKEND.md.

Respecter les noms imposés par un framework, une API, un format ou un contrat externe, même s'ils ne suivent pas cette préférence. Ne pas traduire les chemins d'une dépendance, ni les noms réservés comme index.php, README.md ou .htaccess. Les échanges, commentaires, descriptions et textes destinés aux utilisateurs peuvent rester en français. Les noms techniques ne déterminent pas la langue de l'interface.

Sur un projet existant, éviter de mélanger les langues dans les nouveaux identifiants quand une adaptation cohérente est possible. Présenter les exceptions et le périmètre exact. Aucun renommage massif automatique : lister les références, inclusions, imports, autoload, routes publiques, tests, configuration et liens à adapter, puis proposer le vrai diff et attendre l'accord. Tenir compte de la casse sur les systèmes de déploiement. Les anciens chemins historiques et manifestes restent inchangés ; ne pas modifier les outils de sauvegarde pour traduire leurs dossiers. Les fichiers privés de consignes déjà établis dans ce pack restent conservés pour compatibilité ; cela n'autorise pas des noms français dans le nouveau code applicatif.

### Commenter ce que fait la fonction ou la méthode

Au-dessus de chaque fonction ou méthode créée ou substantiellement modifiée, écrire un commentaire bref en français expliquant son rôle et le résultat recherché. Préciser les effets de bord ou règles métier importantes si utiles. Expliquer une subtilité ou une raison non évidente, sans paraphraser chaque ligne. Une annotation JSDoc/PHPDoc descriptive peut suffire : ne pas ajouter un second commentaire identique.

Ne pas commenter systématiquement les variables, les affectations, les boucles ou les lignes évidentes. Ne plus ajouter d'inventaires « variables disponibles » ni « aucune variable » par obligation. Utiliser des noms anglais clairs et le typage natif du projet. Ajouter @param, @return, @var ou une forme de tableau seulement lorsque cela clarifie un contrat ambigu ou une structure non exprimée par le langage/outillage. Ne pas supprimer de documentation utile à un contrat pour raccourcir artificiellement le code.

Pour une vue, un script sans fonction, du CSS ou une requête SQL, commenter uniquement le rôle ou une règle utile non évidente. Les propositions de requêtes conservent la description des paramètres, des résultats et des effets nécessaires à leur validation dans BACKEND.md ; cela n'impose pas une annotation de chaque variable dans le code final. Aucun commentaire inventé ou périmé, type supposé ni secret. JSON : documenter à côté, sans commentaires invalides. Aucun détail confidentiel dans le HTML envoyé au navigateur.

Exemples :

    /** Formate la date de publication selon le format validé pour ce projet. */
    // Nom de fonction attendu : formatDate, et non formaterDate.

    /** Raccourcit un texte en conservant les mots entiers et le suffixe convenu. */
    // Nom de fonction attendu : truncateText.

Ces commentaires illustrent le style ; ils ne créent pas de helpers ni ne fixent leurs signatures. Leur comportement exact reste à cadrer selon DEMARRAGE.md.

## 2. Code simple, concis, idiomatique
La cible est le minimum de complexité nécessaire, pas le minimum de caractères. Validation, autorisation, échappement, cas vides, erreurs, accessibilité et commentaires ne sont jamais sacrifiés.

| Intention (JS) | Outil |
|---|---|
| Compter | `length` |
| Transformer chaque élément | `map` (jamais pour des effets de bord) |
| Sélectionner | `filter` |
| Trouver un élément | `find` |
| Au moins un / tous | `some` / `every` |
| Agréger un total | `reduce` avec valeur initiale explicite |
| Arrêt anticipé, effets, logique plus claire | boucle |

Une boucle reste préférable si elle est plus claire ou évite des parcours et copies inutiles ; ne force pas `reduce` partout ; une ligne plus courte n'est pas automatiquement plus rapide (la vitesse se mesure).

- **Vue** : état minimal, `computed` pour une valeur dérivée synchrone (un total, par exemple), pas de `watch` ni de copie d'état sans besoin. Respecte l'API et la version du projet. Vue via CDN si demandé : pas de Vite, npm, fichiers `.vue`, routeur ni store imposés ; version explicite compatible.
- **Alpine** : même économie d'état avec ce que la version fournit.
- **PHP** : d'abord les fonctions standard adaptées (`count`, `array_sum`, `array_column`, `array_map`, `array_filter`, `array_reduce`), selon types, clés et version. `foreach` si plus clair ou arrêt anticipé. Pas de variable temporaire inutile.
- **Laravel** : validation, binding, Eloquent / Query Builder, relations, collections, Blade ; pas de service, repository ou interface autour d'une seule opération sans raison métier. Un agrégat SQL plutôt que charger une table entière. Ne recopie pas le MVC maison dans Laravel.
- **HTML / Tailwind / CSS** : éléments sémantiques, wrappers seulement s'ils servent ; réutilise tokens et structures existants, pas d'utilitaires contradictoires ; syntaxe de la version Tailwind installée.
- Noms explicites, pas de ternaires imbriqués ni d'expressions illisibles. Pas de nouvelle dépendance pour quelques lignes.

Exemple (dans computed, Vue Options API) :

    /** Calcule le total du panier en centimes, avec zéro pour un panier vide. */
    totalCents() {
      return this.cart.reduce((sum, item) => sum + item.priceCents * item.quantity, 0);
    }

Avant de rendre un patch, l'auteur puis le relecteur vérifient : une méthode standard plus directe existe-t-elle ? L'état et les abstractions sont-ils nécessaires ? Les cas limites sont-ils conservés ? Toute simplification d'un code existant attend patch et accord ; aucune refonte globale implicite.

## Helpers PHP MVC et Laravel
Si des fonctions d’aide partagées sont nécessaires, proposer helpers.php avec chargement unique et contrats selon URL_PATTERNS_HELPERS.md. Les règles de simplicité n’interdisent pas ce fichier ; elles évitent sa création sans besoin et les doublons.

# Contrat obligatoire du backend PHP MVC maison

Instruction utilisateur du 26 octobre 2026, précisée par l'acceptation de app/config/params.php. Ce contrat prime sur les simples suggestions d'organisation antérieures du pack pour PHP MVC maison. Laravel conserve son architecture native ; ne pas lui appliquer ce contrat.

## Référence facultative et contrat de structure

Une référence MVC personnelle peut être indiquée dans user-profile.json du plugin. Si ce profil est vide ou inactif, aucune référence personnelle n’est imposée : examiner d’abord le projet actuel et appliquer le contrat convenu. Les exemples servent de preuves de style, pas d’autorisation ni de garantie de sécurité.

Le contrat par défaut du modèle utilise un dispatch central qui choisit un routeur de ressource contenant switch/case. Les contrôleurs appellent les modèles SQL et les vues ; les lectures capturent la vue vers $content avec un tampon de sortie. Les partials évitent les répétitions. Les conventions existantes validées gardent la priorité ; ne pas restructurer un projet sans lot approuvé.

Pour un nouveau projet, le contrat présenté ci-dessous conserve connexion.php, constante.php, helpers.php et protections.php dans core, ainsi que app/config/params.php. Préserver un éventuel constantes.php ou protection.php existant jusqu’à un renommage explicitement approuvé, puis adapter toutes ses inclusions. Aucune configuration secrète n’est livrée.
## Structure de nouveau projet à présenter dans le lot

```text
public/
  index.php
  .htaccess
app/
  config/
    params.php
  routers/
    index.php
    posts.php
    users.php
    ...
  controllers/
    postsController.php
    usersController.php
  models/
    postsModel.php
    usersModel.php
  views/
    posts/
      index.php
      addForm.php
      editForm.php
      ...
    templates/
      default.php
      partials/
        _head.php
        _nav.php
        _main.php
        _script.php
core/
  init.php
  connexion.php
  constante.php
  helpers.php
  protections.php
```

Les ressources et actions listées sont des exemples de forme ; ne pas générer automatiquement des endpoints CRUD ou écrans sans besoin. Pour une application front-office/back-office séparée, respecter les deux zones établies comme dans la référence, sans imposer une duplication de fichiers partagés ni une fusion. Cartographier les chemins avant proposition. Conserver les noms anglais des dossiers applicatifs controllers, models, views, routers et config, les fonctions/méthodes/variables en anglais ; les noms connexion.php, constante.php et protections.php explicitement demandés font exception de compatibilité personnelle. Ne pas transformer ce choix en traduction automatique d'autres identifiants.

## Répartition obligatoire

1. **public/index.php** est le seul point d'entrée public PHP du parcours MVC. Il charge core/init.php, puis app/routers/index.php, puis app/views/templates/default.php, dans cet ordre pour les rendus normaux. Les redirections/actions sans rendu terminent la réponse avant le template. Utiliser __DIR__ pour des inclusions stables sans changer l'architecture.
2. **app/routers/index.php** contient le dispatch des groupes de routes (posts, users, etc.), comme les if/elseif de la référence. Il inclut les fichiers de ressource fixes. Ne pas remplacer ceci par une table de callbacks retournant directement des vues, une classe Router, un mini-framework ou une closure par route. Le routage URL/.htaccess défini au questionnaire alimente les paramètres attendus par ce dispatch.
3. **app/routers/<resource>.php** charge les contrôleurs concernés, identifie l'action et utilise switch/case pour appeler leurs fonctions indexAction, showAction, addFormAction, insertAction, editFormAction, updateAction, deleteAction selon le besoin validé. La connexion et les paramètres validés sont transmis aux actions. Pas de SQL, de rendu direct de vue ni de chaîne utilisateur transformée en chemin d'include. Les méthodes HTTP et accès sont contrôlés ; l'inconnue donne le comportement 404 validé, pas un succès inventé.
4. **app/controllers/** orchestre modèles et vues. Garder le style de fonctions dans des namespaces, les noms <resource>Controller.php et les actions *Action. Passer PDO $conn comme dans la référence plutôt que cacher l'accès dans un service créé sans demande. Le contrôleur récupère les données des modèles et prépare les variables pour la vue. Le rendu attendu est global $title, $content, ob_start(), include de la vue fixe, puis $content = ob_get_clean(). Ne pas déplacer ce rendu dans le routeur, ni remplacer $content par $view ou un tableau de réponse sans autorisation explicite d'une autre architecture.
5. **app/models/** contient les requêtes SQL et leurs exécutions PDO. Style fonctions de namespace, fichiers <resource>Model.php et opérations findAll/findOneById/insert/update/delete selon le besoin. Le contrôleur ne contient pas de SQL et le modèle ne contient pas de HTML. Types, valeurs liées, gestion d'erreurs et transactions doivent être corrects ; pas de copie aveugle d'une incohérence de type ou d'une faille parce qu'elle figure dans l'exemple.
6. **app/views/** contient le HTML avec les données reçues du contrôleur. Les vues sont capturées par celui-ci dans $content ; le template/partial principal affiche ce HTML rendu. Ne pas échapper tout $content comme une chaîne utilisateur, mais échapper les données non fiables au bon endroit dans les vues. Extraire les blocs réellement répétés en partials avec des variables d'entrée claires : navigation, formulaires partagés, lignes/cartes, en-tête/pied selon le projet. Pas de SQL, connexion ou appel métier caché dans une vue ou un partial. Éviter aussi les partials artificiels d'une seule ligne sans bénéfice.

## Configuration et core

- **app/config/params.php** déclare les constantes de connexion DB ou les lit depuis l'environnement selon la politique du projet. Aucun secret réel dans le pack, README, logs ou historique. Vérifier l'exclusion d'une configuration locale sensible ; une constante n'autorise pas un mot de passe versionné. Un exemple params.example.php expurgé peut être proposé dans le lot. Les noms exacts des constantes sont relevés sans afficher leurs valeurs.
- **core/connexion.php** construit la connexion PDO à partir de ces constantes et la fournit sous $conn selon le contrat de la référence. Aucun doublon de credentials ou de connexion dans contrôleurs/modèles. Les erreurs de connexion ne sont pas exposées au public.
- **core/constante.php** (ou constantes.php déjà établi) centralise les constantes applicatives, comme chemins/URL de base, distinctes des paramètres DB. Ne pas les définir arbitrairement dans chaque vue.
- **core/helpers.php** centralise les fonctions d'aide réellement nécessaires ; la référence de helpers facultative du user-profile reste la référence prioritaire explicite pour leur organisation et leurs comportements à examiner, conformément à URL_PATTERNS_HELPERS.md. Cette priorité ne remplace pas la référence MVC facultative du user-profile pour l'architecture MVC.
- **core/protections.php** centralise les contrôles d'accès au backend : authentification et autorisations côté serveur selon les règles du projet. Une URL saisie directement doit subir les mêmes contrôles que la navigation normale. Vérifier l'accès à chaque route/action protégée avant contrôleur, requête ou rendu ; les permissions par ressource/objet restent contrôlées là où les informations nécessaires sont disponibles. Masquer un lien, vérifier le référent HTTP ou se fier au seul pattern d'URL ne constitue pas une protection.
- **core/init.php** initialise la session avant les contrôles qui la consomment, puis charge les fichiers nécessaires une seule fois dans l'ordre de dépendance validé. Inclure protections.php avant le dispatch des actions protégées et avant toute sortie ; bloquer/terminer la réponse après un refus ou une redirection. Définir explicitement les seules routes publiques nécessaires (connexion, par exemple) pour éviter les boucles et ne jamais exempter tout le backend par commodité. La connexion DB précède un contrôle seulement si ce contrôle en dépend réellement. Préserver les protections existantes ; ne pas exposer détails techniques ou secrets.

Le fichier de protection ne remplace pas la configuration serveur : core/, app/config/, modèles et vues internes ne doivent pas être servis comme scripts publics. Vérifier la racine publique et les règles serveur adaptées avec outillage. Sans authentification encore raccordée, garder les actions protégées indisponibles ; ne pas simuler une session autorisée pour montrer l'ossature. Les fonctions utilitaires restent dans helpers.php selon leur besoin réel.

## Contrôle de fidélité avant application et clôture

Le coordinateur et l'architecte comparent le plan à cette structure avant de préparer le lot. Backend et frontend suivent le même contrat ; les sous-agents temporaires reçoivent explicitement cet index, les namespaces, noms de fonctions et contrats $conn/$title/$content pour ne pas inventer chacun un style différent. Le propriétaire des fichiers partagés reste unique.

Le relecteur vérifie les points suivants avec chemins et preuves : index public → init → dispatch → switch ressource → fonction du contrôleur → fonction modèle SQL → vue capturée dans $content → template/partials. Vérifier app/config/params.php, tous les require de core, les fichiers demandés et la séparation des fonctions. Une structure alternative n'est pas un simple choix d'implémentation : exposer l'écart et attendre l'accord humain. Ne pas déclarer conforme un backend en classes/routeur générique qui n'a pas été demandé.

Sur un projet existant, proposer le diff et les références à adapter avant tout déplacement/renommage ou conversion du rendu. Conserver les changements utilisateur et les archives. Respecter les contrôles modernes de validation, autorisation, CSRF, échappement et requêtes liées ; si un exemple historique pose problème, le signaler et proposer une correction compatible avec cette structure, pas une refonte silencieuse.

Commentaires en français expliquant brièvement les fonctions ; pas de retour à l'inventaire obligatoire des variables. Tests proportionnés sur la chaîne réelle et les erreurs, pas seulement un lint PHP : accès direct non connecté, utilisateur sans droit, accès autorisé, routes publiques prévues, absence de boucle et arrêt effectif après refus. Ne pas déclarer ces scénarios réussis sans exécution sur une cible isolée autorisée. Aucun accès DB, script du projet ou rendu exécuté pendant la vérification de référence du pack.

Si des informations manquent pour une phase future, appliquer BACKEND_PREPARATION.md : ossature et raccordement séparés, aucun schéma inventé.

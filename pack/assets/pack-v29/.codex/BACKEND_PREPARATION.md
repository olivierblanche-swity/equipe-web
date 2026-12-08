# Préparer un backend avant de disposer de toutes les informations

## Deux phases explicites

L'absence de DB ou de certains détails métier ne bloque pas la préparation des parties indépendantes. Le coordinateur distingue **PHASE 1 — OSSATURE SANS DB** et **PHASE 2 — RACCORDEMENT AU SCHÉMA VALIDÉ**. Cette possibilité s'applique aux projets appropriés sans imposer le MVC maison à Laravel ou Vue. Pour PHP MVC, PHP_MVC_REFERENCE.md reste obligatoire.

Le questionnaire pose seulement les questions nécessaires à la phase demandée. Ne pas exiger maintenant des identifiants DB, noms de colonnes ou contraintes qui ne seront utiles qu'au raccordement. Une inconnue bloquante pour une future requête n'est pas bloquante pour créer un dossier indépendant. Les exigences, permissions et cibles indispensables à l'action présente restent nécessaires.

## Phase 1 : ossature sans DB

L'utilisateur peut demander « Prépare le backend PHP MVC sans DB ; je fournirai le schéma plus tard ». Inspecter d'abord le projet et les éventuelles vues ou routes existantes ; puis proposer un lot concret avec arborescence, contenu des fichiers, limites et vérifications. Attendre l'accord avant création comme pour tout autre lot.

Préparer les dossiers et fichiers du contrat MVC : public/index.php et .htaccess si nécessaire selon patterns validés ; app/config/params.php ; app/routers/index.php et routeurs de ressources déjà connues ; app/controllers/, app/models/, app/views/ et templates/partials ; core/init.php, connexion.php, constante.php/constantes.php selon choix établi, helpers.php et protections.php. Pour les dossiers encore sans fichier métier défini, proposer un marqueur de conservation ou un court document d'état plutôt que des ressources fictives.

Ressources déjà connues par l'utilisateur, le brief, les écrans ou les routes : leurs fichiers peuvent être préparés sans connaître leurs colonnes. Ressources inconnues : ne pas inventer users/posts/categories ou un CRUD complet simplement parce qu'ils existent dans la référence MVC facultative du user-profile. Ce dépôt impose la structure, pas le métier de tous les projets.

Le lot doit couvrir tout ce qui peut être préparé avec les informations présentes, sans promettre l'exhaustivité d'un futur métier inconnu. Les fichiers réservés portent un bref commentaire expliquant leur rôle et l'état « raccordement DB à compléter ». Ne pas remplir des fichiers par du code inutile pour leur donner une apparence de complétude.

### Connexion et données

Sans schéma ni accès fourni : pas de connexion MySQL à l'amorçage, pas de DSN ou credentials inventés, pas de migration, DDL, requête métier ou import. params.php peut documenter les paramètres de configuration encore attendus sans valeur sensible ; un exemple expurgé peut être proposé. Ne pas définir de fausse constante utilisable par accident pour une base réelle.

core/connexion.php peut contenir un contrat de connexion non activé, ou une fonction prévue pour le futur raccordement dont le comportement provisoire explicite est présenté dans le patch. Ne pas installer silencieusement un service de connexion différent de la référence ni créer un PDO fictif. À la phase 2, fournir $conn aux actions conformément au contrat MVC ; ne pas supprimer le typage PDO pour faire passer des null ou des mocks comme connexion réelle.

Les fichiers modèles restent réservés pour les futures requêtes : pas de SELECT sur une table supposée, pas de colonnes imaginées, pas de tableau vide retourné en faisant croire à un résultat DB. Si des signatures dépendent du schéma, les consigner comme PROPOSÉES/À CONFIRMER plutôt que figer une API inventée. Ne pas créer de fonctions métier jamais utilisées uniquement pour remplir l'ossature.

### Routes et rendu avant DB

Le dispatch et les switch peuvent diriger les parcours connus vers des pages de préparation ou statiques explicitement identifiées. Le contrôleur capture la vue dans $content comme demandé ; une page sans données ne charge pas la connexion. Les actions dépendant de la DB ne doivent ni réussir fictivement ni tenter une écriture. Proposer dans le lot leur état temporairement indisponible et le statut HTTP adapté au contrat, sans transformer cette réserve en erreur inattendue du projet.

Un aperçu utilise des données de démonstration seulement si elles sont demandées/validées, nommées comme telles et séparées du modèle réel. Aucune donnée simulée ne doit devenir un substitut caché à la connexion DB future. Une authentification ou permission ne doit jamais être contournée pour rendre l'aperçu accessible ; si elle manque, ne pas exposer un back-office comme prêt à déployer.

Helpers : créer seulement ceux dont le besoin et le comportement sont connus. Un fichier demandé peut rester réservé sans inventer format/date/slug. Partials : extraire les répétitions réelles, pas un ensemble de composants supposés. Préserver le style anglais des identifiants et les commentaires français brefs.

## Traçabilité sans nouvelle mémoire

Dans SUIVI.md, le coordinateur tient une section « Préparation / raccordement » :

| Élément/fichier | État actuel | Information manquante | Adaptation prévue | Dépendances / preuve |
|---|---|---|---|---|
| À renseigner selon le projet | PRÉPARÉ / RÉSERVÉ / À RACCORDER / VÉRIFIÉ | | | |

Consigner la phase, les contrats provisoires, chemins, routes préparées, tests exécutés, blocages futurs et éléments non opérationnels. Les choix humains durables vont dans DECISIONS.md ; les faits du projet dans PROJET.md, les flux dans CARTE.md. Respecter PRIVATE_DOCUMENTS.md. Pas de deuxième mémoire ni de surveillance automatique attendant une DB.

La phase 1 peut être terminée si ses critères d'ossature sont satisfaits, même si la fonctionnalité finale reste à raccorder. Le bilan dit « ossature prête, DB non raccordée », jamais « backend opérationnel ». Les tests de syntaxe et de routes statiques ne valident pas les requêtes futures.

## Phase 2 : lorsque l'utilisateur fournit la DB

L'envoi d'un schéma déclenche l'analyse et la proposition de raccordement, pas une autorisation implicite de modifier le code ou la base. Lire d'abord les mémoires actuelles et fichiers existants, puis la source réellement fournie : diagramme, DDL, migrations ou base accessible. Distinguer schéma déclaré et schéma observé. Un dump est traité comme une donnée à inspecter, jamais exécuté globalement pour découvrir sa structure.

Le rôle base_de_donnees identifie tables/colonnes/types, PK/FK, relations, nullabilité, valeurs par défaut, index et contraintes ; les points absents restent inconnus. Une lecture de base nécessite une cible et un accès autorisés ; pas de lecture de données sensibles pour simplement comprendre le schéma. Nommer les divergences avec les hypothèses initiales sans renommer la DB pour faire correspondre l'ossature.

Backend et architecte établissent la correspondance ressource → route/action → modèle/requête → données de vue → champs/formulaires et erreurs. Examiner aussi connexion/configuration, namespaces/includes, helpers, validations, sécurité, pagination/relations, template/partials et README. Lister les fichiers qui doivent réellement évoluer et ceux inchangés. Les nouveaux domaines révélés par la DB sont proposés, pas automatiquement exposés en CRUD.

Préparer un nouveau lot concret de raccordement : patch complet, requêtes paramétrées, configuration sans secrets, contrats révisés, suppression ou remplacement des réserves/données de démonstration concernées, plan de tests et récupération. Le lot approuvé de phase 1 n'autorise pas ce nouveau patch. Une migration ou écriture DB conserve son accord spécifique sur SQL/cible/effets ; une DB existante n'est pas recréée ni vidée pour faciliter le raccordement.

Après accord, sauvegarder les fichiers applicatifs, appliquer les changements séquencés et vérifier les parcours sur une cible sûre. Contrôler qu'aucun placeholder du périmètre n'est encore appelé, qu'aucun aperçu ne masque un échec DB et que les réponses/permissions sont conformes. Une réserve hors périmètre reste explicitement à raccorder. Conserver les erreurs historiques et traiter les nouvelles selon ERROR_RECOVERY.md. Le relecteur vérifie conformité MVC et sécurité ; testeur distingue tests réels DB/HTTP, mocks et lecture statique.

Les agents temporaires peuvent préparer des fonctionnalités indépendantes dans chaque phase, mais reçoivent le statut exact du schéma et les contrats provisoires. Ils n'inventent pas chacun des tables ou connexions différentes. Les contrats partagés sont définis avant répartition.

# Routage PHP MVC, .htaccess et README

## Contrat de routage
PHP MVC maison : PHP_MVC_REFERENCE.md est l'unique définition de structure : public/index.php amorce puis inclut app/routers/index.php, dispatch vers les routeurs par ressource avec switch/case. Pas de routes/web.php parallèle. Laravel conserve ses routes natives ; un site statique ou Vue CDN n'impose pas de routeur supplémentaire.
Préserver les chemins existants et présenter les écarts avant migration. Les URL restent métier : inclusion fichier, pas redirection HTTP vers les scripts internes. Le routeur valide méthode/paramètres et délègue sans SQL ; cas inconnu avec vraie réponse 404. Ne jamais construire une inclusion depuis une entrée utilisateur.

## .htaccess : examen obligatoire
Toute proposition PHP MVC qui introduit ou change des URL contient une rubrique `.htaccess`, même pour conclure « déjà suffisant » ou « non applicable » avec preuve.

L'outillage vérifie avant proposition : serveur réel, DocumentRoot, racine publique, URL de base (sous-dossier Wamp), `.htaccess` existants, VirtualHost accessible, réécriture déjà active, AllowOverride si vérifiable. Une absence de preuve reste une limite déclarée ; ne déduis pas que `mod_rewrite` ou `AllowOverride` sont actifs parce que Wamp est installé.

Statuts possibles (avec preuve et raison) :
- **À créer** : nécessaire et absent ; le vrai diff est dans le lot, avec `index.php` et les routeurs concernés.
- **À adapter** : existant insuffisant ; diff limité.
- **Déjà suffisant** : aucune écriture ; explique ce qu'il assure.
- **Non applicable** : autre serveur ou règles ailleurs (VirtualHost) ; preuve ou limite.
- **À déterminer** : information serveur manquante ; vérification ou question bloquante, sans inventer de configuration.

Vérifie selon les effets : point d'entrée, URL de base, index de répertoire, listing, fichiers et dossiers publics légitimes, accès aux fichiers internes, compatibilité avec les règles existantes, boucles et redirections. Les URL à paramètres (`?postID=1`) ne demandent pas automatiquement de réécriture. Pas de règle de blocage générique sans examiner les ressources servies ; pas de `RewriteBase` copié d'un autre projet. Aucun changement Apache système, activation de module ou redémarrage sans accord spécifique. Consulte la documentation officielle des versions installées pour toute directive incertaine.

## Projet existant et validation
Cartographie d'abord point d'entrée, inclusions, routes, contrôleurs et liens. Présente les écarts à cette préférence, les URL à préserver et le diff de migration ; pas de refonte silencieuse d'un site qui marche. Propriétaires : `index.php` et routes à backend, `.htaccess` à outillage.

Tests possibles : route connue, route inconnue (404), méthode HTTP, paramètres, liens et ressources statiques, accès direct, sous-dossier. Distingue inspection du code, test HTTP réellement exécuté et configuration serveur non vérifiée. Le bilan rend les statuts de `index.php`, du fichier de routes / switch et de `.htaccess`, avec preuves et limites. Un routage n'est pas terminé si le besoin de réécriture a été oublié.

## Routes, contrats et README
- Architecte : contrat de routes. backend : contrôleurs, modèles, routes. frontend : vues et composants. documentation : README. Le coordinateur désigne un responsable de cohérence par fonctionnalité, sans chevauchement de fichiers.
- Après un changement de route ou de relation, mets à jour la section Routes de `CARTE.md`. `CARTE.md` est un inventaire factuel ; la définition exécutable des routes est dans le code.
- Le diff README est préparé dans le même lot quand les usages changent. Aucune publication implicite.

Les patterns publics et règles Apache sont définis dans URL_PATTERNS_HELPERS.md ; les sources personnelles des helpers sont analysées dans REFERENCES.md.

# Contrat d'URL, règles explicites et helpers

Préférence utilisateur du 19 octobre 2026 : définir les patterns lors du questionnaire, les appliquer aux liens et formulaires, puis écrire des règles de réécriture lisibles, une route par bloc, pour PHP MVC sous Apache. Ce document complète ROUTAGE.md ; il ne crée aucun endpoint, helper ou fichier .htaccess dans un projet.

## Questionnaire et contrat commun

Avant génération, inspecter les liens HTML/Blade et formulaires existants, routeurs, racine publique et éventuel sous-dossier. Demander les seuls choix non établis : chemins en anglais, suffixe .html ou non, slash final, identifiant, forme du slug, page, recherche, méthodes HTTP et compatibilité des anciens liens. Le pattern convenu est la référence ; un lien HTML existant incompatible est un écart à signaler et corriger dans le lot approuvé, pas une nouvelle règle déduite silencieusement.

Consigner dans CARTE.md une table : nom de route, méthode, pattern public approuvé, exemple de lien/action réellement produit, règle Apache (MVC) ou route nommée Laravel, paramètres transmis et formats, contrôleur/action, réponse et cas d'erreur. Les mêmes noms, paramètres et formats doivent être utilisés dans liens, formulaires, règles, switch, contrôleurs et tests. Routes non implémentées : ne pas les ajouter au .htaccess uniquement parce qu'elles figurent dans un exemple.

Distinguer URL publique et chemins de fichiers. Pour des liens relatifs sur une page imbriquée, vérifier leur résolution ; ne pas les écrire comme si l'utilisateur était toujours à la racine. Proposer un générateur d'URL/base path si le besoin est réel ; en Laravel, réutiliser les routes nommées et les outils du framework, pas une chaîne d'URL recopiée partout.

## PHP MVC : structure .htaccess demandée

Dans la racine publique effective, après validation du besoin Apache et des règles existantes :

1. Activer la réécriture si applicable.
2. Préserver les vrais fichiers et dossiers publics par les conditions -f / -d et une règle sans substitution.
3. Un bloc documenté par route : ROUTE, PATTERN, TARGET ; commentaire français bref si nécessaire, identifiants techniques anglais.
4. Règles spécifiques avant générales ; paramètres capturés explicites et contrôlés.
5. Fallback vers index.php en dernier, puis vraie réponse 404 dans le routeur pour une URL non reconnue. Ne pas afficher l'accueil en 200 pour toute URL inconnue.

Extrait pédagogique, à adapter aux seules routes approuvées, pas à copier dans Laravel :

```apache
RewriteEngine On

# Fichiers et dossiers publics existants : pas de réécriture.
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]

# ROUTE USERS.LOGINFORM
# PATTERN /users/login-form
# TARGET index.php?users=login-form
RewriteRule ^users/login-form$ index.php?users=login-form [L,QSA]

# ROUTE CONTACT
# PATTERN /contact.html
# TARGET index.php?contact=show
RewriteRule ^contact\.html$ index.php?contact=show [L,QSA]

# ROUTE POSTS.SHOW
# PATTERN /posts/{id}/{slug}.html
# TARGET index.php?posts=show&id={id}
RewriteRule ^posts/([1-9][0-9]*)/[a-z0-9]+(?:-[a-z0-9]+)*\.html$ index.php?posts=show&id=$1 [L,QSA]

# FALLBACK : le routeur doit distinguer l'accueil des URL inconnues.
RewriteRule ^ index.php [L]
```

Dans un .htaccess, les patterns ne commencent normalement pas par slash. Échapper les points littéraux ; ne pas conserver les barres de fin de ligne du message collé ni transformer les parenthèses regex en caractères littéraux par sur-échappement. La règle de slug ci-dessus propose des segments minuscules alphanumériques séparés par un tiret ; confirmer ce format et la compatibilité des slugs existants avant application.

La cible contact doit correspondre au véritable point d'entrée : ne pas mélanger une description contact.php et une substitution implicite ?contact=show. Pour pagination, prévoir le mapping du pattern approuvé (par exemple page/{page}) vers le paramètre exact utilisé. Id strictement positif et validations PHP restent nécessaires ; la regex ne remplace pas autorisation ou validation métier.

Pour la recherche : [B] réencode les caractères spéciaux des captures ; il ne remplace pas les tirets par des espaces. Définir explicitement la sémantique du terme, l'encodage et les caractères admis. Préférer une query string pour une recherche libre si elle conserve mieux le texte ; ne pas imposer ce changement si un pattern de chemin est déjà demandé, présenter les conséquences. Ne pas décoder plusieurs fois les données ni activer AllowEncodedSlashes/UnsafeAllow3F ou autre option risquée pour faire passer un test sans analyse et accord.

QSA conserve aussi les paramètres de la requête d'origine : définir la priorité/refus des paramètres dupliqués pour qu'un query string ajouté ne change pas silencieusement la ressource/action capturée dans le chemin. Vérifier ce comportement par HTTP sur le serveur cible, ne pas le déduire d'une simple regex. Le passage direct des fichiers existants ne protège pas les fichiers sensibles : racine publique et accès aux dossiers internes doivent être examinés séparément. Aucun changement Apache système ou règle de blocage générique implicite.

## Laravel

Conserver le .htaccess public et le front controller du projet selon la version installée. Les mêmes patterns publics approuvés sont définis avec les routes natives/noms/contraintes du framework et utilisés dans les liens Blade. Ne pas recopier les règles spécifiques index.php?posts=show ou les switch MVC maison dans Laravel. Toute modification réellement nécessaire d'Apache est proposée séparément après inspection.

## Helpers si nécessaires

Une référence de helpers peut être renseignée dans le profil utilisateur facultatif. Sans référence active, examiner les helpers du projet et les besoins réellement exprimés ; ne pas copier un exemple absent. Les observations historiques éventuelles sont conservées dans le profil, pas dans le contrat commun.

Rechercher d'abord les helpers et méthodes natives/framework utiles. Si une fonction réutilisable est nécessaire, inclure la création/adaptation d'un fichier helpers.php dans le lot avec signature, chargement et usages précis, au lieu de répéter le code dans plusieurs vues. Emplacement selon l'architecture existante (par exemple core/helpers.php pour MVC ou app/Support/helpers.php pour Laravel), sans imposer un nouveau dossier à un existant.

MVC : chargement unique depuis l'amorçage existant, via require_once ou autoload conforme au projet ; namespace et imports explicites, pas de redéclaration entre front/back. Laravel : réutiliser ses helpers/Str/objets de dates adaptés ; si un helper métier reste justifié, définir son chargement une seule fois. L'autoload files de Composer peut charger un fichier de fonctions ; toute modification composer.json et régénération d'autoload doit faire partie du lot et de ses effets présentés. Pas d'installation ou commande implicite, pas de collision de fonctions globales.

Questionner les comportements manquants conformément à DEMARRAGE.md : format/fuseau/date invalide ; longueur et suffixe d'extrait ; mots entiers, texte UTF-8 et HTML ; translittération, résultat vide et cohérence slug/génération d'URL. Les méthodes historiques strlen/substr ne garantissent pas une coupe par caractères Unicode ; ne pas recopier les cas où l'absence d'espace produit un extrait incorrect ou une date invalide un résultat trompeur. Vérifier extensions et version avant de choisir mbstring/intl ou une alternative. Les tests doivent couvrir ces cas utiles.

Commentaires français courts expliquant la fonction, noms techniques anglais ; aucune annotation systématique de chaque variable. Ne pas créer un fichier fourre-tout ni des helpers sans besoin. Cartographier l'emplacement, le chargement et les usages pour que les temporaires réutilisent le même code partagé sous un propriétaire unique.

## Validation attendue

Préparer des cas vérifiables de correspondance : lien émis → URL demandée → mapping → paramètres/action → réponse. Selon la portée : fichiers publics, contact, détails id/slug, id invalide, pagination, recherche encodée, paramètres dupliqués, URL inconnue/404, méthodes, base path/sous-dossier et liens relatifs. Comparaison de regex ou lecture des fichiers n'est pas une validation HTTP Apache. Signaler tout test non exécuté. Ne pas envoyer de formulaire avec effets non approuvés pour vérifier le routage.

## Documentation consultée le 19 octobre 2026

- Apache 2.4 mod_rewrite et contexte par répertoire : https://httpd.apache.org/docs/2.4/mod/mod_rewrite.html
- Flags L, QSA et B : https://httpd.apache.org/docs/2.4/rewrite/flags.html
- Routage natif Laravel (13.x consulté comme référence, pas comme version imposée au projet) : https://laravel.com/docs/13.x/routing
- Autoload de fichiers de fonctions Composer : https://getcomposer.org/doc/04-schema.md#files

Revérifier les sources correspondant aux versions réellement installées avant application. Aucun helper exécuté, règle Apache appliquée ou projet modifié lors de la préparation de ce document.

## Source des helpers
la référence de helpers facultative du user-profile est la référence utilisateur pour les helpers PHP MVC. Analyse, commit et limites : REFERENCES.md. Ne pas recopier ce code sans vérifier le contrat du besoin ; Laravel privilégie ses mécanismes natifs.

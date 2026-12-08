---
name: php-security-audit
description: "Auditer en lecture seule les risques d’exposition des secrets d’un projet PHP MVC lorsque l’utilisateur demande un test de sécurité, un audit de sécurité ou de vérifier son environnement PHP. Ne réalise pas de pentest ni de correction."
---

# Audit de l’environnement PHP MVC

Mission du relecteur, coordonnée par Équipe Web. Appliquer ce skill dès qu’une demande correspond dans un projet PHP MVC identifié ; aucune invocation spéciale nécessaire. Pour une autre stack, choisir le skill adapté plutôt qu’imposer les conventions PHP MVC. Consulter les consignes et la carte existantes utiles sans les mettre à jour pendant cet audit.

## Demande de référence

Analyse ce projet PHP MVC en lecture seule. Identifie les endroits où des secrets ou variables d'environnement pourraient être exposés aux logs, au code source ou aux outils d'agents. Ne lis pas et n'affiche pas les valeurs réelles des secrets. Fournis les chemins des fichiers concernés, les risques et les protections recommandées. Ne modifie aucun fichier.

## Exécution

- Commencer par les noms et emplacements des fichiers, leur suivi et leurs exclusions Git, les permissions consultables et la racine web déclarée. Ne pas ouvrir .env, fichiers de credentials, clés privées, paramètres de connexion contenant des valeurs réelles, journaux, dumps, sauvegardes ou transcriptions d’agents. Un fichier de configuration n’est pas sûr parce qu’il se termine par .php.
- Dans le code non sensible, suivre les références aux variables d’environnement et les destinations : affichage/debug, exceptions, journalisation, réponses HTTP, assets/build frontend et commandes d’outils. Utiliser des recherches ciblées qui renvoient uniquement noms de fichiers, numéros de ligne ou identifiants/opérations sans valeurs, jamais une ligne complète susceptible de contenir un secret. Ne pas exécuter printenv, phpinfo, export de configuration, dump de $_ENV/$_SERVER ou commande affichant les identifiants Git distants.
- Vérifier si .htaccess, routage, emplacement des configurations et exclusions empêchent une publication involontaire. Une protection absente du code est un risque à confirmer ; elle ne prouve pas l’exposition réelle du serveur. Pour l’historique Git, rester aux noms de fichiers : pas de diff, patch ni contenu historique de secrets.
- Aucun fichier créé ou modifié, y compris rapport, carte ou mémoire ; aucun test qui écrit des logs, cache ou données ; aucune commande applicative de démarrage/migration. Pas d’appel réseau, de sonde d’un fichier sensible, de connexion DB ou d’exploitation. Si une vérification nécessite ces opérations, la proposer séparément.
- Si une information sensible apparaît malgré les précautions, arrêter l’affichage concerné, ne pas la recopier dans la réponse ni les échanges entre agents. Signaler le chemin et le type de risque, pas sa valeur.

## Restitution en français

Pour chaque constat : chemin et ligne lorsque disponible, mécanisme d’exposition, impact, preuve non sensible et niveau de confiance, protection recommandée. Séparer faits observés, hypothèses et contrôles non réalisés. Proposer comment vérifier la protection ultérieurement avec des données fictives. Ne pas annoncer que le site est sûr après cet audit ciblé ; une correction ou un audit intrusif exige une demande distincte.

<!-- obsidian-local:start -->
## Références de code sur ce PC

Selon le projet et le besoin, consulter [la liaison Obsidian locale](../../references/obsidian-local.md) pour retrouver la fiche ciblée (architecture, `.htaccess`, helpers, composants ou vérifications). Si elle manque, poursuivre avec les sources et contrats du projet. Les notes ne modifient ni les accords ni la lecture seule.
<!-- obsidian-local:end -->

# Reprise technique ou correction du projet

Cette règle précise les formulations générales « arrêter après erreur » des autres documents. Aucun nouveau droit ni effet autorisé.

| Situation établie | Action permise |
|---|---|
| Le parseur ou l'outil a refusé la commande avant démarrage, aucun effet produit | Prévenir, corriger seulement syntaxe/guillemets/forme d'appel, relancer une fois si commande et effets étaient déjà autorisés |
| Panne de capture, navigateur, lecture ou autre outil sans effet de bord | Prévenir, réobserver l'état et reprendre une fois selon les règles du skill/client |
| Commande en cours, timeout après envoi, connexion perdue après validation SQL ou action UI, sortie absente | Ne pas relancer l'action à effets ; établir en lecture seule l'état réel, puis demander si une intervention nouvelle est nécessaire |
| Écriture partielle ou résultat incertain | Suspendre la partie affectée et observer l’état réel ; ne pas rejouer une action à effets incertains |
| Défaut de code ou échec de test à effets établis | Diagnostiquer et appliquer BOUCLE_QUALITE.md si la correction et ses contrôles sont déjà couverts par le lot ; sinon présenter l’extension nécessaire avant action |
| Correction SQL, configuration ou donnée | Vérifier les accords spécifiques et la cible ; la boucle n’autorise aucun effet supplémentaire |
| Accès refusé, permission, auth, propriété Git douteuse, cible incorrecte | Ne pas changer permissions/cible ni contourner ; appliquer la procédure dédiée et les permissions techniques du client |

« Ne change pas le code » ne suffit pas : une commande sans changement de code peut envoyer un email, écrire une DB ou modifier Git. Vérifier tous les effets. Une commande n'est pas « sans effet » parce que son code retour est non nul. L'absence de réponse ou de sortie n'est pas une preuve d'absence d'effet.

Informer brièvement de l'erreur, de son impact établi, de la correction de forme et de la reprise. Après cette unique reprise, si nouvel échec, rendre le diagnostic sans boucle. Les étapes restantes déjà approuvées peuvent continuer si indépendantes et sûres. Les lectures diagnostiques ne nécessitent pas de redemander l'accord du lot ; elles restent soumises aux accès disponibles.

Ne pas modifier code, tests/assertions, configuration, versions, lockfiles, périmètre, services, cible ou droits dans une « correction de commande ». Ne pas masquer les échecs avec des options force ou désactivation de protection. Si le client ou le skill impose une procédure de récupération plus précise ou une confirmation, la respecter ; ne pas promettre qu'AGENTS.md désactive ces contrôles.

L'accord du lot inclut les copies avant/après, contrôles et relecture présentés, finish même après échec et consignations factuelles prévus. Ne pas redemander la même permission pour ces opérations. La mémoire ne doit pas transformer une supposition en fait ni inventer une validation. Lecture seule stricte : aucune consignation sur disque.

<!-- boucle-qualite-20261217:start -->
## Reprise technique et cycle correctif

La limite d’une reprise de commande concerne la syntaxe ou la panne d’outil sans effet. Elle ne limite pas à une seule correction un lot explicitement autorisé avec ses itérations. Pour le code, lire BOUCLE_QUALITE.md : diagnostic, preuve, limites de cycles et réutilisation des accords. Une erreur répétée n’appelle jamais une relance identique sans hypothèse nouvelle. Les effets incertains et accords spécifiques restent bloquants pour l’action concernée.
<!-- boucle-qualite-20261217:end -->

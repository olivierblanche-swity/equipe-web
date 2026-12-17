# Sous-agents temporaires par fonctionnalité

## Autorisation et limites

Les neuf profils restent les seuls rôles permanents. Le coordinateur peut autoriser un spécialiste parent à créer des agents de mission temporaires pour une tâche suffisamment grande et divisible. Autorisation organisationnelle déjà donnée par l'utilisateur pour ce mécanisme ; le coordinateur n'a pas à redemander la permission de répartir une analyse comprise dans la mission. Cela ne valide pas un patch ni une commande non présentés.

Arbre maximal : coordinateur → spécialiste → temporaires. Un temporaire ne crée aucun agent, ne change pas de rôle et ne délègue pas. Aucun agent ne se proclame coordinateur pour contourner la profondeur. Tous les temporaires héritent des consignes AGENTS.md, du rôle du parent, des restrictions de la session et de l'état exact des accords. Un parent architecte ou relecteur reste limité à la lecture/proposition, ses temporaires aussi. Aucun privilège, outil ou accès supplémentaire obtenu par délégation.

Le coordinateur alloue un budget unique pour l'ensemble de l'arbre : trois exécutants utiles simultanés au plus, davantage de missions uniquement par vagues, et jamais plus que les places disponibles. Chaque coordinateur, parent et temporaire peut consommer une place selon le client ; ne pas attribuer trois temporaires à chaque parent. Vérifier les capacités réellement exposées. Si les outils ne permettent pas cette profondeur ou si garder un parent occupe inutilement une place, le coordinateur crée directement les agents de mission, ou exécute les fiches successivement. Annoncer l'organisation réelle ; ne pas prétendre avoir créé des agents inexistants. Ne pas créer de nouveaux chats utilisateur ni de nouveaux profils persistants pour simuler ces temporaires.

## Quand et comment découper

Choisir des parcours métier indépendants plutôt que des couches : articles, auteurs, catégories, etc. Un parcours peut couvrir routes → contrôleur → modèle → vues en PHP MVC ; routes/validation/actions/modèles/Blade en Laravel ; page/composants/état/API en Vue. Ne pas recopier une architecture MVC dans chaque technologie. Le nombre de routes ne suffit pas à justifier la délégation. Pour une petite correction, rester sur un exécutant.

Définir avant lancement les contrats communs : noms anglais, champs et types, réponses et erreurs, conventions de routage, état de l'authentification, schéma DB accepté, composants ou helpers à réutiliser. Si un contrat partagé n'est pas établi, faire d'abord l'analyse commune ; pas de variantes concurrentes de formatDate, connexion DB ou schéma. Ne pas faire dépendre deux missions d'un même contrat inventé chacune de leur côté.

Le coordinateur valide la liste des missions, leurs dépendances, leurs chemins attribués et l'ordre d'intégration. Garder les fichiers partagés (répartiteur principal, imports/exports centraux, configuration, .htaccess, helpers, migration commune, layout ou composant commun) sous un propriétaire unique distinct. Les temporaires proposent les changements partagés au parent ; ils ne les appliquent pas chacun dans leur patch. Pour un dossier partagé, attribuer des fichiers précis ; « backend » n'est pas une limite de propriété suffisante.

## Contrat transmis à chaque temporaire

- Identifiant de mission et version du lot, rôle hérité et parent responsable.
- Fonctionnalité et critères vérifiables, contrats de données/URL déjà établis.
- Chemins exclus et attribués ; propriétaire des interfaces partagées ; dépendances.
- Phase autorisée : analyse/préparation uniquement ou intégration précise d'un patch déjà accepté ; référence exacte de l'accord humain si présent.
- Tests autorisés, cible isolée, effets permis et commandes interdites/non approuvées.
- Budget et interdiction absolue de redéléguer.
- Livrable : faits/proofs, patch concret, tests proposés ou résultats réellement exécutés, risques, divergences et résumé pour SUIVI.md.

Ne pas transmettre tous les historiques ou secrets ; fournir carte, décisions et éléments nécessaires, que le temporaire vérifie dans les fichiers actuels. Conserver le niveau d'intervention et le mode lecture seule de la mission. Les temporaires ne posent pas de questions ou de demandes d'accord contradictoires directement à l'utilisateur : ils remontent au parent, qui centralise via le coordinateur.

## Préparation parallèle, application séquencée

En parallèle, préparer et relire des patches textuels sur des périmètres disjoints. Aucun changement du projet, création de test ou configuration temporaire non validée. Les propositions peuvent être rendues dans les messages des outils internes. Le coordinateur peut en conserver les éléments privés autorisés après contrôle des exclusions ; en lecture seule stricte, aucun fichier de travail n'est écrit. Ne pas contourner les accords en générant du code appliqué dans un worktree ou dossier temporaire.

Le parent consolide patches, fichiers partagés et dépendances en un lot sans doublon selon DEMARRAGE.md (matrice, commandes, tests, README et récupération). Les règles d’accord et de complément de AGENTS.md s’appliquent à cette version exacte.

Après accord, une seule application au projet à la fois, avec un propriétaire précis ; avant chaque application historique.cjs begin, puis finish après selon sa procédure. Le parent ou l'intégrateur reste responsable du patch attribué. Pas de commandes d'historique concurrentes ni d'édition de SUIVI.md pendant leur journalisation. Les temporaires n'appliquent pas librement leurs variantes en parallèle ; cette version ne modifie pas le verrou de sauvegarde ni le périmètre de l'historique. Un accord sur le code ne permet aucune migration ou écriture de données non couverte.

Les tests parallèles ne sont permis que si l'indépendance des effets est démontrée : pas de fixtures DB, fichiers de sortie, serveur/port, cache ou ressource externe partagé ; sinon les séquencer. Ne pas considérer deux tests sûrs individuellement comme sûrs ensemble. Aucun arrêt de processus étranger à la mission pour libérer une place.

## Intégration, erreurs et mémoire

Vérifier le diff agrégé, les contrats entre fonctionnalités, routes et imports partagés, permissions, schéma et rendu selon le projet. Les tests isolés de chaque temporaire ne prouvent pas le fonctionnement intégré. Le relecteur contrôle le résultat final dans son périmètre, avec les limites annoncées ; le parent ne valide pas seul son propre code comme revue indépendante.

À la première erreur ou dérive de périmètre, suspendre la partie concernée, relever l'état et remonter au parent/coordinateur. Aucune correction automatique ni chaîne de nouvelles délégations pour contourner l'échec. Les analyses indépendantes réellement sûres peuvent continuer ; toute correction attend sa proposition et l'accord requis.

Les temporaires rendent un résumé ; seul le coordinateur consolide la mémoire centrale SUIVI.md. Les événements techniques de historique.cjs y sont ajoutés automatiquement et conservés. Pas de nouvelle mémoire par temporaire ni de profil TOML créé. Les sauvegardes restent classées par rôle permanent et identifiant unique, avec identifiant de mission dans les rapports ; ne pas inventer un nom de rôle non reconnu par l'outil.

Clore les agents temporaires avec les capacités internes disponibles quand leur mission est rendue, ou signaler leur fin s'aucune fermeture n'est exposée. Ne pas archiver un chat utilisateur ni supprimer fichiers/archives sous couvert de nettoyage. Le parent reste responsable de ne pas perdre un résultat, de déclarer les tâches incomplètes et de faire remonter les questions au coordinateur.

Les règles communes de reprise s’appliquent sans exception aux temporaires. Transmettre les sections utiles de PHP_MVC_REFERENCE.md pour une mission MVC, sans variation de contrat ni nouvelle architecture locale.


## Modèle et effort avant délégation

Appliquer MODELS.md avant lancement : le coordinateur choisit selon la mission réelle et les modèles disponibles, transmet un brief ciblé et utilise les paramètres natifs autorisés. Le temporaire ne change pas son moteur et ne redélègue pas ; il signale un besoin d’escalade au coordinateur. Distinguer choix demandé, lancement accepté et identité effective vérifiable.

## Lots avec corrections déjà autorisées

Appliquer BOUCLE_QUALITE.md pour les passages de réalisation, test, revue et correction. Les formulations historiques exigeant une proposition et un accord ne demandent pas une nouvelle approbation à chaque correctif lorsque l’accord de mission couvre déjà le lot et ses corrections. Un patch exact reste borné ; les nouvelles fonctionnalités, contrats, cibles et effets sensibles sont traités avant action. Les écrivains doivent avoir accès à l’accord humain d’origine ; si le contexte neuf le rend inaccessible, signaler la limite au coordinateur. Ne pas relancer à l’identique après stagnation.

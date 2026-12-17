# Choix du modèle et maîtrise du contexte

Politique Équipe Web du 22 novembre 2026. Le coordinateur l'applique avant toute délégation autorisée. Le choix dépend de la mission, pas du nom du rôle. Les instructions utilisateur et celles du client gardent priorité.

## Décision avant lancement

1. Vérifier les modèles et efforts réellement proposés par l'outil de lancement. Ne pas inventer un identifiant, un tarif ou une disponibilité ; le catalogue de la session prime sur les exemples ci-dessous.
2. Décrire brièvement complexité, risque, incertitude et dépendances. Une tâche simple et autonome ne nécessite pas de sous-agent ; n'activer que les rôles utiles.
3. Choisir le modèle le plus économique suffisamment capable, avec un effort adapté. Si l'économie relative n'est pas établie, la présenter comme une hypothèse, sans promesse de coût ou de quota.
4. Passer explicitement les paramètres modèle/effort à l'outil quand il les accepte, ou employer un profil dont ces réglages sont vérifiés. Une phrase dans le brief ne change pas le moteur. Si un fichier de profil impose un modèle, vérifier sa priorité avant de prétendre au choix dynamique.
5. Pour un changement de modèle, utiliser un contexte neuf lorsque le client l'exige (dans l'outil natif actuellement disponible : fork_turns="none"). Transmettre seulement le brief nécessaire. Ne pas passer des overrides avec un fork qui les interdit ; ne pas perdre les contrats, consignes et autorisations utiles.

## Grille de départ, révisable selon la session

| Mission réelle | Choix de départ | Effort indicatif |
|---|---|---|
| Inventaire ciblé, recherche de fichiers, résumé de sources fournies, documentation simple | Modèle économique disponible ; exemple actuel : gpt-6-luna | high pour cet exemple, selon les recommandations du modèle ; ne pas déduire son coût du seul nom de l'effort |
| Correction bien définie, développement courant, tests avec critères clairs | Modèle polyvalent disponible ; exemple actuel : gpt-6.2-sol | low ou medium selon les dépendances |
| Architecture difficile, sécurité/authentification, migration sensible, bug transversal ou fort degré d'incertitude | Modèle plus capable disponible ; exemple actuel : gpt-6.2-astra, ou polyvalent avec effort renforcé | medium ou high selon le besoin, sans maximum systématique |

Ces noms sont des exemples datés, pas des valeurs TOML imposées à tous les rôles. Un backend qui change un texte et un backend qui sécurise une session peuvent recevoir des choix différents. Le niveau de risque ne dispense jamais des tests ou de la relecture. Ne pas utiliser un modèle faible pour une décision critique dans le seul but d'économiser.

## Brief et budget utiles

Donner : objectif, rôle, fichiers attribués, contrats et références ciblés, critères de réussite, actions autorisées, modèle et effort demandés, raison du choix, limite de livrable et interdiction de redéléguer. Ne pas recopier le pack, le coffre, les conversations ou les sorties d'outils entières. Le spécialiste vérifie les sources pertinentes et lit les règles applicables ; ne pas retirer les consignes de sécurité pour gagner des tokens.

Demander un retour concis : résultat, preuves, tests réellement exécutés et limites. Éviter deux agents qui explorent les mêmes fichiers sans nécessité ; partager les faits déjà vérifiés avec leur source et leur fraîcheur. Limiter les lectures aux zones pertinentes sans masquer les dépendances importantes.

## Échec ou besoin d'escalade

Le spécialiste signale au coordinateur une difficulté, une incertitude ou un échec avec les preuves et essais utiles. Il ne peut ni changer son propre moteur par déclaration, ni lancer un remplaçant, ni répéter une boucle pour contourner les règles de reprise.

Le coordinateur distingue défaut de contexte, outil indisponible et difficulté réelle. Après diagnostic et selon les reprises autorisées, il complète le brief, réduit la mission ou choisit un modèle/effort supérieur pour une nouvelle délégation ciblée. Préserver les résultats acquis ; pas de relances identiques sans nouvelle hypothèse. Aucun changement de modèle n'élargit le périmètre ou les permissions.

## Preuves et mesure

Consigner dans le suivi existant uniquement les choix utiles : mission, modèle/effort demandés, motif, résultat et limites. Distinguer « demandé à l'outil », « lancement accepté » et « modèle effectif confirmé par une métadonnée fiable ». L'auto-déclaration du modèle n'est pas une preuve. Si le client ne retourne pas l'identité du moteur, dire que le modèle effectif n'est pas indépendamment confirmé.

Un modèle économique peut réduire le coût sans réduire les tokens. Un raisonnement long, du contexte dupliqué ou des relances peuvent annuler le gain. Utiliser les compteurs fiables de la session lorsqu'ils sont disponibles ; sinon marquer la consommation NON MESURÉE. Aucun pourcentage d'économie garanti, aucune facturation API ou quota d'abonnement déduit de la seule longueur du texte.

## Intégration et limites

Le guide autonome et le skill coordonner renvoient à cette politique ; les nouveaux profils la rappellent. Dans un projet déjà équipé, lire les consignes locales et fusionner seulement les ajouts autorisés : pas de remplacement global ou de migration automatique. Aucun réglage global Codex, fournisseur, abonnement ou serveur local n'est modifié par ce document. Sans capacité de choix exposée, signaler la limite et conserver le modèle disponible.

Référence officielle consultée le 22 novembre 2026 : [Sous-agents Codex](https://learn.chatgpt.com/docs/agent-configuration/subagents). Les réglages personnalisés model/model_reasoning_effort et les valeurs par défaut du client peuvent affecter la résolution ; vérifier le résultat dans le client réel.

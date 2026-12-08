# Architecte et relecteur : lecture seule réelle

Les rôles ne modifient aucun fichier, même documentaire. L’architecte remet au coordinateur ses propositions de contrats et de carte ; le coordinateur les consigne dans le lot approuvé. Le relecteur remet ses constats sans corriger le diff.

Les clients actuels font hériter les permissions de la session parente aux sous-agents. Ajouter sandbox_mode dans un fichier de rôle ne crée pas une isolation technique distincte. Le champ ancien du relecteur a donc été retiré ; aucune protection supplémentaire n’est annoncée sur la seule base du TOML.

Pour une garantie technique, ouvrir la phase d’architecture ou de revue dans une session parente configurée en lecture seule, avec le profil :read-only ou le mode legacy --sandbox read-only réellement disponible dans le client. Vérifier les permissions effectives de cette session avant délégation. Ne pas combiner les anciens réglages sandbox_mode avec les nouveaux profils de permissions et ne pas modifier globalement la configuration utilisateur pour une mission.

Dans une session mixte autorisée à écrire, le rôle reste limité par ses instructions ; annoncer que l’isolation technique séparée n’est pas fournie. Ne pas prétendre qu’un test de prompt démontre une sandbox. Aucun nouveau sous-agent ni nouvelle session n’est lancé implicitement pour vérifier cette capacité.

Source officielle consultée le 2 novembre 2026 : https://learn.chatgpt.com/docs/agent-configuration/subagents . L’application réelle dépend du client, de sa version et des règles administrées ; aucun test de délégation réelle n’est annoncé par la livraison du pack.

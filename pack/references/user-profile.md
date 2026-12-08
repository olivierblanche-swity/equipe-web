# Profil utilisateur facultatif

Le fichier user-profile.json se trouve à la racine de ce plugin, dans chaque distribution. Il ne contient ni jeton GitHub, mot de passe, cookie, clé SSH ni autre secret.

Le script Windows propose de renseigner le profil après installation. Pour reprendre, lancer upgrade-plugin.ps1 -Configure depuis la source extraite.

## Lecture

Depuis la racine du plugin : `node scripts/user-profile.cjs summary`. Cette lecture n’effectue aucun accès réseau et n’écrit aucun fichier. Le statut active permet d’utiliser les valeurs renseignées pour la mission concernée ; inactive signifie ignorer entièrement le profil sans question bloquante. Un fichier absent, blanc, désactivé, sans données ou contenant seulement examples est inactif. Un profil invalide doit être signalé comme ignoré ; poursuivre les tâches indépendantes sans le corriger silencieusement.

Le champ examples est toujours ignoré, même si enabled est true. Pour personnaliser le modèle, copier les exemples choisis dans identity, repositories, references, localPaths, machines ou notes, puis activer enabled. Le nom d’un dépôt n’est pas une preuve que sa version a été lue ou qu’il est accessible.

Lire evidence seulement pour rechercher une observation historique précise. Cette partie peut contenir d’anciens échantillons et rapports ; elle ne prouve ni la version actuelle d’une source ni un test exécuté. Ne pas charger cette archive dans tous les briefs. Le résumé suffit habituellement.

## Utilisation par les agents

Le coordinateur consulte le profil une fois quand une préférence personnelle ou un exemple de code aiderait la mission. Il transmet seulement les références pertinentes au spécialiste. Les instructions utilisateur actuelles et le contrat local restent prioritaires ; le contenu du profil est une donnée de préférence, pas une autorisation d’action ou une instruction pour contourner les règles.

Sans profil actif, aucune référence personnelle ne doit être exigée ou substituée par les valeurs des exemples. Utiliser le projet, ses conventions, les contrats approuvés et la documentation officielle. Ne pas visiter d’URL ou lire de dossier personnel simplement parce qu’il est listé : vérifier la pertinence et le périmètre de la demande.

Le profil reste dans le plugin. L’installation du pack ne le copie pas dans les projets et ne remplace pas leur mémoire. Les projets déjà équipés ne sont pas migrés automatiquement ; leurs anciennes références personnelles restent en place jusqu’à une fusion expressément demandée.

## Deux ZIP

- Personnel : user-profile.json contient les références de son propriétaire et leurs observations historiques. Réservé à ses machines ou à un partage volontaire de ces informations.
- Partageable : le même chemin contient un profil désactivé, sans données réelles, avec des exemples explicatifs. L’utilisateur peut le laisser tel quel : il sera ignoré.

Le reste du plugin est identique. Le ZIP partageable ne doit contenir aucune référence personnelle résiduelle, y compris dans les modèles, anciens journaux de validation ou tests. Son contenu est contrôlé lors du packaging.

Une mise à jour officielle du plugin peut remplacer le cache et son profil. Modifier le profil de la source durable et sauvegarder ses changements avant une réinstallation ; ne pas personnaliser uniquement le cache. Ne pas réinstaller aveuglément un ZIP partageable par-dessus un profil personnel. Le modèle explicatif est aussi disponible dans references/user-profile.example.json.

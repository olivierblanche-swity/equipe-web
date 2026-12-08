# Installation du pack dans un projet

Le plugin distribue les modèles et quatre workflows. Le script installe AGENTS.md et les fichiers .codex du pack, pas LISEZMOI.md ni le .gitignore du modèle. Il ne modifie jamais les paramètres globaux de Codex et ne télécharge rien. Node 18+ et Git doivent déjà être disponibles.

Depuis le dossier du plugin, sous PowerShell :

```powershell
node .\scripts\installer.cjs plan --target 'C:\chemin\vers\projet'
```

Utiliser la racine Git réelle, existante, sans lien/jonction. Le plan est imprimé en JSON. Il ne crée rien dans la cible. ADD = fichier absent, SAME = identique, CONFLICT = différent. Le plan comprend les empreintes exactes des modèles et des fichiers déjà présents. Il ne constitue pas à lui seul le diff lisible et l’accord exigés par le pack.

Si MISSING_IGNORE apparaît, proposer un diff du .gitignore qui fusionne les exclusions suivantes à sa structure existante, sans supprimer ses autres règles :

```gitignore
/.codex/
/AGENTS.md
```

Après l’accord sur cette modification, la réaliser avec la sauvegarde requise par les règles en place, puis refaire plan. Un fichier privé déjà suivi requiert une intervention Git distincte approuvée ; l’installateur ne le retire pas de l’index. Les fichiers différents ou profils supplémentaires nécessitent une migration manuelle ciblée. Aucun --force n’est disponible.

Après présentation du lot et accord humain sur son périmètre, utiliser le jeton du plan prêt :

```powershell
node .\scripts\installer.cjs apply --target 'C:\chemin\vers\projet' --token 'JETON_DU_PLAN' --approval 'Référence au message approuvant le lot présenté'
```

La référence d’accord est déclarative, non authentifiée par le script. Elle ne doit contenir aucun secret ni donnée personnelle. Le jeton lie les modèles, états des fichiers, exclusions observées et cible ; il ne remplace pas l’autorisation humaine. Un plan périmé ou bloqué est refusé.

Apply ajoute uniquement les fichiers absents par création exclusive et vérifie leurs octets. Il ne remplace pas un fichier existant, n’édite pas .gitignore, ne crée pas de dépôt, ne fait ni commit ni push. Le modèle historique.cjs est installé sous .codex/outils/ pour conserver sa racine de calcul. Les modèles de mémoire restent vierges.

L’installation n’est pas une transaction atomique. Après une erreur, conserver la liste partial.created et partial.createdDirectories affichée sur stderr, observer l’état et préparer la récupération appropriée avant toute nouvelle action. Ne pas supprimer automatiquement les fichiers créés. Pour revenir en arrière, présenter la liste exacte des ajouts et leurs empreintes actuelles ; attendre l’accord requis et préserver toute personnalisation intervenue. Un succès affiche created et unchanged sur stdout ; le workflow peut en conserver une preuve expurgée si autorisé.

Arrêter les éditions concurrentes sur les fichiers du pack pendant apply. Les contrôles ne constituent pas un verrou contre un processus extérieur qui change les fichiers, règles Git ou liens entre deux opérations.

Après installation : vérifier la découverte des neuf profils et le protocole .codex/AGENT_VALIDATION.md dans le client utilisé. Le plugin n’augmente pas les capacités de délégation ou de sandbox du client.

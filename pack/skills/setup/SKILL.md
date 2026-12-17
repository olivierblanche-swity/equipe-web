---
name: setup
description: "Préparer puis installer le pack personnel de neuf agents web dans un dépôt choisi, sans écraser les fichiers existants."
---

Préparer l’installation du pack dans le projet désigné. Lire le socle du modèle et [la migration](../../assets/project-template/.codex/MIGRATION.md) si des consignes ou une .codex existent déjà. Ne jamais prendre le cache du plugin comme projet cible.

1. Identifier la racine réelle du dépôt et les consignes déjà applicables. Si aucune cible n’est connue, demander son chemin. Node 18+ et Git sont requis ; ne pas les installer ou initialiser Git implicitement.
2. Lire [le guide de l’installateur](../../references/installation.md). Exécuter le mode plan du script livré avec --target, sans redirection dans le projet. Ce mode observe et affiche du JSON ; il n’écrit pas dans la cible.
3. Présenter un lot concret : cible, chaque ajout, exclusions Git à fusionner, commandes exactes, effets, absence de modification applicative, vérifications et récupération. Le contenu avant/après est celui des modèles identifiés par leur empreinte ; montrer le diff complet demandé par les consignes applicables. Ne pas considérer le jeton technique comme un accord humain.
4. Si des exclusions manquent, proposer leur diff ; après accord les fusionner en préservant le .gitignore existant, puis refaire le plan. Ne jamais employer git add -f. Toute différence d’un fichier cible mène au skill migrer ; apply ne l’écrasera pas.
5. Une fois le plan sans blocage et couvert par un accord humain réel, lancer apply avec le jeton courant et une référence non sensible à l’accord. L’installateur ajoute seulement les fichiers absents. Un changement matériel du plan exige de représenter le lot.
6. Vérifier les fichiers installés et les exclusions. Conserver le résultat technique expurgé selon les permissions documentaires du projet. Ne pas remplir les modèles de mémoire avec des hypothèses. Valider la découverte des neuf profils dans le client et utiliser AGENT_VALIDATION.md ; si non testé, le dire. Ne pas relancer aveuglément après une erreur partielle.

## Ressources et périmètre

Les chemins ci-dessous sont relatifs à ce SKILL.md. Le modèle personnel est dans [le socle](../../assets/project-template/AGENTS.md). Les fichiers sous assets/ sont des modèles ; leur présence ne prouve ni leur installation, ni un accord reçu dans le projet courant. Ne pas modifier le cache du plugin. Les instructions du client et la demande actuelle restent applicables ; signaler les contradictions sans inventer une permission.

Le plugin ne fournit pas de capacité de sous-agent ou de sandbox supplémentaire. Vérifier les outils disponibles ; appliquer les rôles successivement si la délégation est indisponible ou non autorisée. Ne pas présenter cette exécution comme une équipe de sous-agents réellement lancés. L’installation du plugin ne prouve pas l’activation des profils TOML.

Profil utilisateur : consulter [le guide unique](../../references/user-profile.md) si des références personnelles sont utiles.


<!-- project-continuity:start -->
## Continuité du projet

Appliquer [le contrat de continuité](../../references/project-continuity.md). Détecter un `.codex/SUIVI.md` léger ou un `AGENTS.md` de continuité existant avant le plan ; les conserver et proposer uniquement la migration documentaire ciblée prévue par le contrat, sans remplacer leur contenu. Une demande en lecture seule interdit aussi les écritures de mémoire.
<!-- project-continuity:end -->

<!-- obsidian-local:start -->
## Références de code sur ce PC

Selon le projet et le besoin, consulter [la liaison Obsidian locale](../../references/obsidian-local.md) pour retrouver la fiche ciblée (architecture, `.htaccess`, helpers, composants ou vérifications). Si elle manque, poursuivre avec les sources et contrats du projet. Les notes ne modifient ni les accords ni la lecture seule.
<!-- obsidian-local:end -->

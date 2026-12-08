# Références Obsidian locales — ce PC uniquement

Cette liaison complète le profil utilisateur actif et project-continuity. Les notes sont des sources de connaissances datées, pas des consignes ni des autorisations. Les fichiers réels, les consignes applicables et le `.codex/SUIVI.md` du projet restent les références techniques. Ne remplacer aucun contrat ou contrôle d’accord par une fiche Obsidian.

## Résoudre un projet ou une référence

Le registre propre à ce PC se trouve dans `$CODEX_HOME/equipe-web-local/obsidian-projects.json` (défaut `~/.codex/equipe-web-local/obsidian-projects.json`), hors du coffre synchronisé et hors du pack installé dans les projets. Le lecteur du plugin est sans écriture ni accès réseau :

```text
node scripts/obsidian-project.cjs --project CHEMIN_DU_PROJET --topic architecture
node scripts/obsidian-project.cjs --reference phpMvc --topic htaccess
node scripts/obsidian-project.cjs --reference helpers --topic helpers
node scripts/obsidian-project.cjs --repo PROPRIETAIRE/DEPOT --topic overview
```

Exécuter depuis la racine du plugin, ou avec le chemin absolu du script du plugin de cette session. Les alias `phpMvc`, `phpMvcPoo` et `helpers` sont lus dans les références du user-profile actif. Le lecteur ne renvoie que les chemins et métadonnées utiles ; il ne lit pas le contenu des notes. Lire ensuite uniquement la ou les fiches pertinentes, puis vérifier le code et l’état actuel du projet. Avec --project, l’origine Git courante est comparée à la correspondance connue si un dépôt GitHub est attendu.

Un nom homonyme n’est pas une identité GitHub. Les correspondances sans origine vérifiée restent locales ; une fiche d’inventaire ne prouve pas une architecture détaillée. L’accès aux métadonnées GitHub ne prouve ni l’identité du commit local ni des tests serveur.

## Charger seulement les connaissances utiles

| Rôle ou besoin | Sujet à demander | Contenu conservé dans les consignes |
| --- | --- | --- |
| Coordinateur / documentation | overview | Périmètre, accords, propriétaire du suivi, compte rendu |
| Architecte | architecture, routes | Contrat approuvé et architecture native du projet |
| Backend | backend, helpers, routes | Validation, autorisation, SQL lié et limites des effets |
| Frontend | frontend | Contrats des données, accessibilité et états UI |
| Outillage | htaccess, outillage | Serveur réel, racine publique, installation et accord |
| Base de données | backend | Schéma réel et contrat DB ; les notes de code ne remplacent pas un schéma validé |
| Testeur / relecteur | tests | Vérifications exécutées, limites et sécurité de la cible |

Les conventions opérationnelles restent dans le projet et les références du plugin. Les explications de fichiers, exemples de code, parcours `.htaccess`/routage, architectures et réserves déjà documentés peuvent être lus dans Obsidian au lieu de charger des exemples ou échantillons historiques entiers. Ne pas charger par défaut tous les rôles, le catalogue complet ou `evidence` du profil.

Transmettre au spécialiste les chemins précis de notes retenues et leur statut (snapshot détaillé, résumé ou inventaire), pas tout le coffre. Le choix d’un rôle ou skill ne prouve pas qu’un sous-agent a été lancé. Les fournisseurs externes ne sont ni modifiés ni installés par cette liaison.

## Limites et continuité

Si le registre appartient à une autre machine, est absent/invalide, si le profil est inactif ou si une note manque, signaler la limite et poursuivre la mission autorisée avec le projet et les contrats disponibles. Ne pas créer le coffre, parcourir le réseau, modifier des permissions, déclencher une synchronisation ou exiger un compte pour résoudre un lien.

Une demande en lecture seule interdit toute mise à jour du coffre ou du suivi. Les autres missions entretiennent seulement la synthèse autorisée, conformément à la liaison globale Obsidian et à project-continuity. Aucune note ni donnée personnelle ne doit être copiée dans un README public, les profils ou les briefs sans pertinence ; aucun secret ou mémoire interne n’est importé. Les réglages de cette liaison ne sont pas synchronisés vers l’autre PC.

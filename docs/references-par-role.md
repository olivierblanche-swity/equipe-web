# Sélectionner les références par rôle

Cette grille partage la logique du coffre, sans publier sa bibliothèque ni ses projets personnels.

| Rôle | Références à sélectionner selon la mission |
| --- | --- |
| Coordinateur | Besoin, suivi actuel, décisions, brief et [lead dev](../complements/lead-dev/SKILL.md) si pertinent |
| Architecte | Architecture réelle, carte, contrats et contraintes |
| Backend | PHP, framework réel, API, validation et autorisation |
| Base de données | Schéma réel, SQL, contraintes, transactions et migrations |
| Frontend | JavaScript, framework réel, UI/UX, accessibilité et design existant |
| Testeur | Critères, scénarios, commandes du projet et cas limites |
| Relecteur | Diff ou périmètre, critères qualité et sécurité transversale |
| Outillage | Versions et configuration locales, build et environnement réel |
| Documentation | Public, formats existants, sources et traçabilité |

Le catalogue `pack/references/skill-routing.json` est un inventaire historique de candidats, pas une preuve d’installation ni un catalogue à jour. Pour l’interroger :

```text
node pack/scripts/route-skills.cjs --role frontend --query vue
```

Résoudre les candidats dans le catalogue réellement exposé par le client, lire les instructions utiles et vérifier leurs prérequis. Ne pas réinstaller un plugin uniquement pour lire une procédure déjà accessible. Les bibliothèques externes ne sont pas copiées par ce dépôt.

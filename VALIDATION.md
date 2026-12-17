# Vérifications de l’édition publique

Contrôles exécutés le 8 décembre 2026 sur la copie préparée pour publication. Ils ne modifient pas le coffre d’origine ni les projets applicatifs existants.

| Contrôle | Résultat et périmètre |
| --- | --- |
| Installation du pack | **11 scénarios réussis** sur des dépôts fictifs isolés : plan sans écriture, refus sans accord/avec jeton incorrect, plan périmé, installation exacte des neuf profils, idempotence, préservation des personnalisations, refus des exclusions manquantes, fichiers privés suivis, profils supplémentaires et modèles altérés |
| Coordination entre PC et profils | **15 tests réussis** : attribution et retours simulés, refus des chemins et états invalides, préservation du projet et profil exemple inactif |
| Sauvegarde et récupération | **140 commandes de test réussies** sur des dépôts fictifs : modification/ajout/suppression/binaire, octets exacts, récupération, refus des chemins hors racine, secrets et conflits |
| Syntaxe des utilitaires | **12 fichiers CJS** contrôlés avec `node --check`, sans erreur, dont le vérificateur de cette édition |
| Format des skills | **10 skills** du pack et des compléments validés avec le validateur officiel de skill-creator |
| Liens des procédures | Liens Markdown locaux des guides, skills et références du pack contrôlés ; aucune cible manquante détectée sur ce périmètre |
| Distribution de fichiers | Aucun dossier dashboard, hook ou skill dashboard livré ; renvois opérationnels retirés ; aucun exécutable précompilé ni plugin.json ; anciens scripts d’installation/mise à jour du plugin exclus |
| Profils et données personnelles | Neuf profils TOML ; exemple personnel désactivé ; registres privés et configurations locales exclus ; contrôle des fichiers sortants contre secrets probables et chemins de l’auteur |
| Relecture des fichiers publiés | Les 152 fichiers ont été contrôlés : mentions nominatives et lien vers un autre dépôt personnel retirés des textes publics ; aucun email, chemin personnel, nom de machine privée ou secret probable détecté. Les exemples génériques et attributions tierces sont conservés. Le compte propriétaire GitHub et les métadonnées des commits sont distincts du contenu des fichiers. |
| Intégrité | Manifeste du modèle recalculé après adaptation ; manifeste de l’édition publique contrôlé avant publication |

## Limites

- Tests de jonctions Windows non exécutés : privilège indisponible pendant les suites de l’installateur et de sauvegarde.
- Pas de mission réelle exécutée avec neuf agents ; découverte des profils dans chaque client à vérifier avec le protocole fourni.
- Le mode entre PC est testé par des états fictifs, pas par l’exécution sur deux ordinateurs.
- Pas de nouveau test de génération Qwen, d’interface Obsidian ou de revue Goldfish indépendante.
- Aucun serveur, application web ou service de production déployé. Aucun gain de coût, de temps ou de tokens mesuré.
- Les procédures EGM tierces sont conservées avec leur licence ; leur protocole complet n’est pas validé par ces suites du pack.

## Rejouer les contrôles utiles

Depuis la racine du dépôt, après avoir choisi un répertoire temporaire existant, distinct des projets réels :

```text
node scripts/verify.cjs
node pack/tests/installer.test.cjs CHEMIN_ABSOLU_DU_DOSSIER_TEMPORAIRE
node --test pack/tests/deux-pc.test.cjs pack/tests/user-profile.test.cjs
node pack/assets/project-template/.codex/outils/tests/historique.test.cjs
```

Les suites créent leurs dépôts fictifs ; la dernière utilise le répertoire temporaire du système, ou `CODEX_HISTORY_TEST_DIR` si ce répertoire existant est explicitement défini. Ne pas les lancer contre un projet réel. Le vérificateur d’empreintes est en lecture seule et ne constitue pas un audit de sécurité complet.

## Checklist de publication adaptée

La grille locale de 20 points avant publication a été consultée. Cette livraison est un dépôt de sources et documents, sans site ou application déployé.

- **03 — secrets :** vérification des fichiers sortants, exemples désactivés et configurations personnelles exclues.
- **16 — liens :** vérification des liens locaux du README et des procédures du périmètre personnel.
- **01–02, 04–15 et 17–20 : non applicables à cette livraison**, qui n’ajoute ni service de collecte, formulaire, paiement, frontend, cookies ou hébergement applicatif. La configuration et les obligations propres à GitHub ne sont pas auditées ici.

## Mise à jour du 17 décembre 2026 — boucle et installation

Les profils sont reliés à une procédure commune de boucle de qualité. Le dossier de modèles est renommé `pack/assets/project-template` ; installateur, tests et liens sont adaptés.

Un essai local distinct, non embarqué dans ce dépôt, a exécuté des sous-agents d’analyse, test, réalisation et revue : 102 tests passent dès la première réalisation ; un défaut de seuil injecté volontairement produit quatre échecs ; revue indépendante, correction, retest et seconde revue aboutissent à 102/102. Contrat et tests inchangés par empreintes. Cet essai ne valide ni le chargement natif automatique des profils, ni l’arrêt à trois cycles, ni tous les clients. Voir [le détail de la méthode](docs/boucle-qualite.md).

Contrôles rejoués sur cette édition : 11 scénarios installateur, 15 tests coordination/profils et 140 commandes de sauvegarde/récupération réussis ; 12 fichiers CJS syntaxiquement valides, neuf profils TOML parsés et 92 liens Markdown locaux du périmètre personnel résolus. Empreintes du modèle et de la distribution vérifiées ; recherche de données privées et secrets probables dans les fichiers sortants effectuée. Les exemples de chemins génériques des sources tierces ont été distingués des chemins personnels. Test de jonction Windows non exécuté faute de privilège. Une annexe de provenance absente du complément lead-dev a été rétablie avec ses références publiques. Aucun nouveau test navigateur, autre PC ou chargement natif automatique des profils.

## Politique générique de sélection — 17 décembre 2026

Les exemples de noms et d’efforts fixes sont retirés de la politique commune. Le coordinateur choisit selon capacité, risque, incertitude et options du client, avec conservation du paramètre hérité si la sélection n’est pas exposée ou autorisée. Cette modification de consignes ne constitue pas un essai de changement de moteur : identité et effort effectifs restent à vérifier lors d’une délégation réelle. Contrôles exécutés sur cette mise à jour : politiques portables identiques, neuf profils TOML parsés par distribution, 93 liens locaux résolus, recherche ciblée de noms de modèles et efforts d’exemple supprimés, empreintes et contrôle ciblé de confidentialité réussis. Les 11 scénarios installateur passent ; jonctions non testées faute de privilège. Aucun réglage actif ni autre projet modifié.

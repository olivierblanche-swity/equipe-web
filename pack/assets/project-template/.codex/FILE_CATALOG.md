# Fichiers livrés, générés et hérités

## Livrés dans ce pack
AGENTS.md, LISEZMOI.md et .gitignore ; neuf profils dans .codex/agents/ ; documents de procédures/références (dont MODELS.md pour le choix par mission) et modèles PROJET.md, DECISIONS.md, CARTE.md, SUIVI.md, DESIGN.md ; outils/historique.cjs, sa suite, sa fixture v14 et VALIDATION.md. Un modèle livré n'est pas une preuve qu'il a été renseigné pour le projet cible.

## Créés à la demande : absence normale dans le pack vierge

| Chemin logique | Créateur et condition |
|---|---|
| .codex/archives/follow-up/YYYY-MM/<id>.md | Coordinateur, entrées closes seulement, après contrôles MEMORY.md ; archives figées et indexées dans SUIVI.md |
| .codex/INVENTAIRE.tsv | Architecte/cartographie, si un inventaire complet volumineux doit être séparé du résumé CARTE.md |
| .codex/BACKEND_SCHEMAS/ | base_de_donnees, pour un besoin réel de conception privée après contrôle des exclusions |
| .codex/BACKEND_SCHEMAS/VALIDATIONS.md | Agents, pour consigner les accords de schéma réellement reçus ; pas un fichier automatiquement rempli par l'outil |
| .codex/equipe/<role>/historique/<id>/ | historique.cjs après begin autorisé, avec manifestes et copies before/after suivant la phase |
| MANIFESTE.json, ECHEC.txt selon cas | historique.cjs ; ne pas modifier manuellement les manifestes ou copies |
| PROPOSITION.md, ACCORD.md, DIFF.patch, TESTS.md, RESULTAT.md dans une archive | Agents après ou autour de l'opération selon outils/README.md ; historique.cjs ne rédige pas ces documents de compte rendu |
| .codex/private-history/<id>/ | Procédure documentaire PRIVATE_DOCUMENTS.md, sans copie récursive ni secret ; pas historique.cjs |
| .codex/archives-consignes/v14/agents/ | Migration explicitement approuvée seulement, conservation des anciennes fiches |

## Hérités : non livrés comme mémoire active
Les anciens MEMOIRE.md et JOURNAL.md par rôle peuvent exister dans un projet migré. Les conserver comme archives en lecture seule selon MIGRATION.md ; ne pas les recréer ni les entretenir dans un projet neuf. La fixture v14 de tests peut générer un journal dans un dépôt isolé de démonstration ; ce n'est pas un deuxième suivi du projet.

GUIDE_UTILISATION.md n'est plus livré : LISEZMOI.md est le guide actuel. Ne pas interpréter la mention de ce remplacement comme un lien cassé à réparer.

Les sources applicatives, .htaccess, helpers.php, configurations DB et README.md du projet cible sont proposés selon sa stack et ses besoins ; leur mention dans une arborescence pédagogique ne signifie pas qu'ils doivent être embarqués dans le pack d'agents. Les valeurs secrètes et dumps ne sont jamais générés comme exemples privés.

Une référence à un fichier généré doit être marquée prévu/absent tant qu'il n'existe pas. Ne pas annoncer son contenu, son accord ou son test comme observé avant création réelle.

AGENT_VALIDATION.md : protocole livré de validation comportementale, résultats à produire sur le client réel ; aucun succès implicite.

<!-- boucle-qualite-20261217:start -->
## Boucle de qualité livrée

.codex/BOUCLE_QUALITE.md est la procédure commune de réalisation, test, revue, correction et retest. Les neuf profils y renvoient selon leur rôle. Les constats et preuves vont dans le suivi existant, pas dans une nouvelle mémoire par agent. La procédure n’installe aucun moteur de relance et ne prouve pas son exécution sur le client.
<!-- boucle-qualite-20261217:end -->

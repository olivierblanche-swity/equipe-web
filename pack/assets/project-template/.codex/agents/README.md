# Équipe Web : agents et compétences

La structure des neuf profils TOML reste inchangée. Le coordinateur choisit les compétences pertinentes, vérifie leur disponibilité dans le catalogue de la session, puis transmet leur nom et leur emplacement au spécialiste. Un skill disponible ne constitue pas un agent actif.

| Agent | Travail | Exemples de compétences |
|---|---|---|
| Coordinateur | Répartir et suivre | contrats, impact, orchestration |
| Architecte | Proposer la structure | architecture, style existant, API |
| Backend | Code serveur | PHP MVC, Laravel, API |
| Base de données | Schémas et SQL | MySQL, migrations, index |
| Frontend | Interfaces et UX | Impeccable, Taste, Figma, Vue, accessibilité |
| Testeur | Vérifier les parcours | E2E, API, tests Laravel, bureau Windows |
| Relecteur | Relire et auditer | sécurité, vulnérabilités, qualité |
| Outillage | Préparer les outils | Vite, Git, dépendances |
| Documentation | Expliquer le projet | README, documentation, SEO |

Le plugin centralise 484 candidats dans references/skill-routing.json. Depuis le dossier du plugin : node scripts/route-skills.cjs --role frontend --query vue. Ce catalogue n’est ni chargé intégralement dans chaque agent ni une promesse que les fournisseurs sont installés. Toute nouvelle compétence exposée dans la session peut aussi être choisie, même absente de cet inventaire.

ECC, Impeccable, Taste, Brag et les connecteurs restent chez leurs auteurs. L’installateur les propose séparément et un par un ; refus et absence de connexion sont respectés. Les skills locaux non fournis se résolvent dans le catalogue de la session ou se remplacent par la documentation officielle pertinente. Aucun compte, permission, abonnement, commit ou push implicite.

Les accords, le style, les responsabilités et la mémoire de projet existants gardent leur priorité. Le coordinateur ajoute dans le brief seulement les compétences utiles à la tâche ; les agents ne lisent pas toute la bibliothèque.

EGM : fournisseur facultatif pour relire les conceptions avec des reviewers temporaires à contexte neuf. Le coordinateur propose, l’architecte prépare, le relecteur examine ; les neuf profils restent inchangés. Voir references/egm.md.

Agent Reach : documentation effectue les recherches et lectures publiques ciblées ; le coordinateur transmet les sources aux spécialistes. Fournisseur facultatif, aucune connexion de compte implicite. Voir references/agent-reach.md.

Audits PHP MVC inclus : demander « fais un test de sécurité » active php-security-audit (relecteur, risques d’exposition des secrets) ; « vérifie l’architecture du site » active php-mvc-architecture-review (architecte, refactoring POO minimal). Aucun fichier ni test à effets de bord pendant ces audits. Les consignes détaillées restent dans les deux skills du plugin, pas dans les neuf profils.

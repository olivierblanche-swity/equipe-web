# Pack Codex hybride v29 — installation et usage

Neuf rôles permanents, des consignes communes dans AGENTS.md et une mémoire active dans .codex/SUIVI.md. Les procédures détaillées sont chargées selon la mission. Les capacités réelles (sous-agents, applications, permissions) dépendent du client utilisé : les profils ne les installent pas.

## Installation
Projet neuf : copier AGENTS.md et .codex/ à la racine, fusionner /.codex/ et /AGENTS.md dans le .gitignore existant. Vérifier que ces fichiers sont ignorés et non suivis avant d'y écrire. Node 18+ et un dépôt Git sont requis pour l'historique standard ; ne pas installer ni initialiser silencieusement. Vérifier le besoin de Git au niveau du projet parent avant git init.
Projet déjà équipé : lire .codex/MIGRATION.md, préparer une fusion et préserver décisions, mémoires, schémas, personnalisation et archives. Aucun remplacement global de .codex. La création du pack ne l'installe dans aucun projet.

## Messages utiles
- « Vérifie Git au démarrage. » Diagnostic du statut/accès/exclusions puis accord avant correction éventuelle ; aucune autorisation implicite de coder.
- « Inspecte en lecture seule, puis propose le remplissage de PROJET.md et le lot pour [objectif]. » Aucune écriture avant l'accord sur le lot.
- « Prépare l'ossature PHP MVC selon la référence MVC facultative du user-profile sans DB ; je fournirai le schéma ensuite. » Parties indépendantes et réserves explicites, puis raccordement dans un nouveau lot.
- « Analyse seulement ce parcours en lecture seule, sans enregistrer de rapport. » Résultats dans le chat, aucune écriture dans la mémoire.

## Répartition des neuf rôles
coordinateur : cadrage, accords, intégration et mémoire ; architecte : architecture/carte/contrats ; backend : MVC/API ; base_de_donnees : schéma et requêtes ; frontend : vues/UI ; testeur : tests ; relecteur : revue et sécurité en lecture seule ; outillage : versions/installations/Apache ; documentation : README public.
Les temporaires par fonctionnalité sont encadrés par TEMPORARY_AGENTS.md, sans cascade, dans le budget global et les places réellement disponibles. Préparation indépendante parallèle, application et historique séquencés. Pas d'accélération garantie.

## Où lire les règles
| Besoin | Document sous .codex/ |
|---|---|
| Questions, utilitaires, lot concret | DEMARRAGE.md |
| Preuves, niveaux, impact, lecture seule | PILOTAGE.md |
| Architecture PHP MVC imposée | PHP_MVC_REFERENCE.md |
| URL, .htaccess et helpers | URL_PATTERNS_HELPERS.md et ROUTAGE.md |
| Nommage anglais et commentaires utiles | CODE.md ; exceptions/accords dans DECISIONS.md |
| API/SQL/Workbench | BACKEND.md |
| Préparation avant DB | BACKEND_PREPARATION.md |
| Reprise technique sans nouvel accord si sûre | ERROR_RECOVERY.md |
| Copies documentaires et faux positifs | PRIVATE_DOCUMENTS.md |
| Git, exclusions et propriété | GIT_SETUP.md |
| Contrôle d'une application | ORDINATEUR.md et skill disponible |
| Références personnelles | REFERENCES.md et ECHANTILLON.json |
| Fichiers volontairement absents/générés | FILE_CATALOG.md |
| Historique de fichiers, limites et tests | outils/README.md et outils/VALIDATION.md |

## Accords et limites
Un lot concret approuvé couvre ses fichiers, commandes/effets, sauvegardes, contrôles présentés, finalisations et consignations factuelles. Correction du projet, extension, restauration, commit et push conservent leurs accords requis. Une erreur de syntaxe d'appel sans effet établi permet un signalement et une reprise limitée, pas une réexécution d'écriture incertaine.
L'historique ne restaure pas MySQL, les dépendances, ACL ou services distants. Les anciens rôles restent reconnus pour les archives, sans devenir des profils actifs. Les documents privés utilisent leur procédure propre ; le filtre de secrets n'est pas désactivé.
Les tests d'historique utilisent des dépôts isolés : node .codex/outils/tests/historique.test.cjs. Lire les effets et prérequis dans outils/README.md. Une syntaxe de profil valide n'est pas une preuve de comportement dans VS Code. La demande de sandbox lecture seule du relecteur doit être prise en charge par le client ; diagnostiquer un refus sans retirer silencieusement la protection.


## Contexte et continuité
Le coordinateur lit l’état courant puis envoie des briefs ciblés. Les spécialistes lisent leurs règles communes, leur fiche et les seules procédures déclenchées par la mission. Les archives ne sont jamais chargées en bloc.
L’architecte propose les contrats ; tu les approuves ; le backend les réalise. Le frontend sépare conception UX/produit et implémentation, sans nouveau rôle permanent.
SUIVI.md garde les travaux ouverts. MEMORY.md définit l’archivage mensuel des entrées closes, avec copies vérifiées et index, sans purge. Ce pack ne lance aucun archivage dans tes projets existants.
Exemple : « Examine le suivi et archive uniquement les lots clos selon MEMORY.md, sans perdre les accords ni les résultats. »

## Améliorations v29

Contrôle Git des destinations exactes de l’historique et de ses temporaires ; protection contre les instructions externes et faux accords ; nommage FK unifié ; mémoire rédigée par le coordinateur ; ordre de création des archives corrigé. Voir .codex/AGENT_VALIDATION.md pour les scénarios à exécuter dans le client réel. La création de ce ZIP ne l’installe dans aucun projet. Pour migrer, fusionner uniquement les changements utiles selon MIGRATION.md et conserver les mémoires et historiques existants.

# Démarrage : cadrage, questions utiles, lot de validation

## Principe
Le coordinateur inspecte d'abord, en lecture seule : demande, `PROJET.md`, `DECISIONS.md`, `CARTE.md`, fichiers pertinents. Les spécialistes lui remontent leurs questions. Pas de scan complet répété si la carte est valide.
Présente brièvement ce qui est établi, puis regroupe les SEULES questions nécessaires à cette mission (réponses courtes possibles, choix simples). Ne redemande pas une préférence déjà reçue. Si rien ne manque, dis-le et prépare directement le lot. Mission complexe : deux groupes ciblés plutôt qu'un long formulaire. Une réponse de cadrage n'est pas un accord sur un patch non présenté. En attendant une réponse bloquante, continue les lectures indépendantes sans appliquer d'hypothèse sur la partie bloquée. Détail non bloquant : hypothèse explicite validée avec le lot.
Ne demande jamais de mot de passe ou de token dans le chat.

## Questions à sélectionner
| Thème | À établir |
|---|---|
| Objectif | Résultat attendu, ossature ou fonctionnalité opérationnelle, critères de réussite |
| Périmètre | Site public, back-office, API ; zones à préserver |
| Existant | Neuf ou existant, URL et comportements à conserver, changements en cours |
| Architecture | Stack réelle ; PHP MVC maison : `index.php` + routes en `switch` (`ROUTAGE.md`) |
| URL | Paramètres (`?postID=1`) ou chemins (`/articles/1`), liens, compatibilité |
| Serveur | Serveur, adresse locale, VirtualHost ou sous-dossier, racine publique (vérifie avant de demander) |
| Données | Statiques, fixtures ou DB ; schéma, environnement isolé, droits de lecture et écriture |
| Interface | Écran attendu, référence visuelle, états vide / chargement / erreur, appareils |
| Utilitaires | Helpers existants ; besoins de `formatDate`, `truncate`, prix, slug (voir ci-dessous) |
| Tests | Vérifications possibles, cible HTTP, navigateur, commandes sûres |
| Livraison | README à adapter, périmètre du lot, exclusions ; commit et push séparés |

## Fonctions utilitaires

Rechercher d’abord helpers, fonctions natives et framework. Si un comportement nécessaire reste inconnu, regrouper la question avec le cadrage, sans répéter une décision :
- `formatDate` : format affiché et d’entrée, langue, fuseau, date absente/invalide. Ne pas convertir un fuseau absent de la source.
- `truncate` : longueur en caractères/mots, mots entiers, suffixe, texte/HTML, vide. Ne pas couper du HTML arbitrairement ni confondre troncature et échappement.
- Prix/devise/slug : seulement selon le besoin ; détails Unicode et chargement dans URL_PATTERNS_HELPERS.md.

Consigner le choix humain dans DECISIONS.md. Le lot précise signature/types/retour, cas limites, emplacement, chargement et appels, avec un propriétaire backend ou frontend unique. Aucun helper systématique, fichier fourre-tout ou dépendance pour quelques lignes.

## Modèle de lot normal (hors micro-changement admissible de PILOTAGE.md)
- Identifiant et version : CHG-NNN-vN
- Niveau et justification : RAPIDE / NORMALE / IMPORTANTE / CRITIQUE (PILOTAGE.md)
- Matrice : zone/fichiers → impact et risque → tests nécessaires → documentation ; une ligne suffit pour une tâche simple. Distinguer effets directs, indirects et inconnus.
- Objectif et critères d'acceptation observables :
- Responsable du parcours (route, contrôleur, modèle, vue) et propriétaires par fichier :
- Délégation temporaire éventuelle : fonctionnalités, contrats, chemins exclus/partagés, parent responsable, budget global, ordre d’intégration et accord applicable (TEMPORARY_AGENTS.md). Ne pas déléguer par défaut une petite tâche.
- État initial, changements utilisateur à préserver, décisions locales applicables :
- **Cadrage** : faits vérifiés, questions posées et réponses, hypothèses proposées. PHP/Apache : statut `.htaccess` avec preuve ; utilitaires concernés.
- **Proposition** : vrai diff avant/après pour routes, contrôleur, modèle ou données, vue ou composant, tests, README. Explique les parties sans changement ; liste ajouts et suppressions. Pas de liste d'intentions à la place du diff.
- Commandes exactes, répertoire, versions, effets :
- Cible HTTP et DB non sensibles, preuve d'isolation, écritures nécessaires :
- Tests existants sûrs à lancer, tests nouveaux proposés, résultat initial connu :
- Sauvegarde fichiers (`historique.cjs`), procédure DB séparée, plan de récupération, conditions d'arrêt :
- **Accord** : un accord couvre le lot complet si patch, commandes, cibles et effets ont été présentés ; pas de redemande par fichier couvert. Extension ou correction après erreur = nouvel accord. Commit et push séparés.
- **Après application** : référence de sauvegarde finalisée, critères vérifiés avec preuves, tests exécutés et non exécutés, relecture, `CARTE.md` / `SUIVI.md` mis à jour, README inchangé (justifié) ou modifié, état final (terminé / partiel / en attente).

## Contrôle avant clôture

Appliquer le contrôle de cohérence de PILOTAGE.md (section 4) au lot approuvé, au diff final et aux documents concernés. Déclarer liens/tests non vérifiés ; toute correction complémentaire suit les accords de AGENTS.md. En lecture seule, bilan dans le chat uniquement.

## Message prêt à copier
> Inspecte le projet en lecture seule et applique .codex/DEMARRAGE.md. Résume ce que tu as vérifié, puis pose en une fois les questions manquantes utiles à ma demande. Vérifie le besoin de .htaccess et le routage attendu. Ne modifie rien avant de m'avoir présenté le lot concret et reçu mon accord. Ma demande : [objectif].

## Vérification Git à la demande
L'utilisateur peut commencer par « Vérifie Git au démarrage ». Appliquer GIT_SETUP.md : diagnostic seul, proposition et accord distinct avant correction. S'il n'y a rien à corriger, attendre la tâche. Ce contrôle n'autorise pas les changements applicatifs ; leur lot est validé ensuite.

## Contrat URL et fonctions d’aide

Pour les URL et helpers concernés, lire URL_PATTERNS_HELPERS.md : patterns approuvés confrontés aux liens/formulaires existants, table des contrats dans CARTE.md, emplacement/chargement/usages des helpers. Transmettre ce même contrat aux sous-agents ; aucune variante concurrente.

## Vérification préalable PHP MVC
Lire PHP_MVC_REFERENCE.md et comparer les chemins et le flux du projet à la référence MVC facultative du user-profile. Ne pas redemander le style déjà imposé. Demander seulement les écarts réels non établis (nom constante.php/constantes.php existant, nom protections.php/protection.php existant et règles d’accès/authentification, zones front/back, actions demandées). Le lot liste index/routeurs/switch/controllers/models/views/$content/partials/core/config et tout écart à approuver.

Si des informations manquent pour une phase future, appliquer BACKEND_PREPARATION.md : ossature et raccordement séparés, aucun schéma inventé.

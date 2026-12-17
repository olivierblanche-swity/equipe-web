# Sauvegarde et restauration des fichiers

## Renforcement des protections

L’outil vérifie l’exclusion Git de SUIVI.md, du verrou et de chaque destination exacte de manifeste, copie et temporaire avant son écriture. Une réinclusion ciblée provoque un refus, même si la sonde générale reste ignorée. La procédure documentaire manuelle applique les mêmes contrôles à ses propres destinations selon PRIVATE_DOCUMENTS.md. Ce contrôle ne bloque pas une modification concurrente des règles Git par un autre processus ; l’usage reste local et séquentiel.

Un refus peut laisser le dossier d’opération créé ou une opération PREPARED à examiner ; ne pas le supprimer ni relancer automatiquement pour masquer l’échec. Les copies déjà validées restent conservées.

Outil local Node.js 18 ou plus récent, sans paquet npm à installer. Il n'installe pas Node : s'il manque, signaler le blocage et demander l'accord avant toute installation.
Exécuter après validation du patch, depuis la racine du dépôt (le script retrouve également sa racine depuis son emplacement).

## 1. Sauvegarder avant de modifier
    node .codex/outils/historique.cjs begin --role frontend --id CHG-001-v1 --approval "Message utilisateur approuvant CHG-001-v1" --file resources/views/home.blade.php --file resources/css/app.css

Répéter --file pour chaque fichier, y compris les futurs ajouts et les suppressions. Pour un déplacement, inclure ancien et nouveau chemins. Utiliser des chemins relatifs avec /. Le script vérifie les exclusions Git, refuse les fichiers déjà suivis dans .codex ou AGENTS.md, les chemins hors racine, les liens et plusieurs catégories de secrets. Il conserve les octets et empreintes avant puis marque PREPARED. Aucun fichier applicatif n'est modifié par begin.
La référence --approval doit correspondre à un accord humain réellement reçu; le script ne peut pas authentifier cet accord. La proposition, le patch et ACCORD.md restent à enregistrer par les agents dans le même dossier d'historique (conserver la proposition dans un dossier distinct du coordinateur avant begin ; ajouter les pièces à cette archive seulement après begin). begin exige un identifiant de dossier encore inexistant.

## 2. Appliquer puis archiver après
Appliquer uniquement le patch approuvé. Puis, même si les tests échouent :

    node .codex/outils/historique.cjs finish --role frontend --id CHG-001-v1

finish copie les états après, contrôle les copies et marque FINALIZED. Les agents ajoutent DIFF.patch, TESTS.md, RESULTAT.md, la référence de proposition et l'accord. Ils transmettent les résultats au coordinateur pour SUIVI.md avec les propositions de carte de l’architecte ; le coordinateur met CARTE.md à jour selon les permissions documentaires applicables. L'outil ajoute ses événements techniques à SUIVI.md, sans remplacer le compte rendu métier. Aucune écriture simultanée de ce fichier.

## 3. Préparer le retour arrière
    node .codex/outils/historique.cjs plan --role frontend --id CHG-001-v1

Le résultat décrit les opérations, les conflits et un jeton. Présenter ce plan et le diff inverse à l'utilisateur. Si des changements plus récents sont détectés, l'application automatique est refusée : proposer une restauration sélective ou une fusion avec nouvel accord. Aucun paramètre de forçage n'est fourni.

## 4. Restaurer après nouvel accord
    node .codex/outils/historique.cjs restore --role frontend --id CHG-001-v1 --approval "Message approuvant le plan de restauration" --confirm JETON_RETOURNE_PAR_PLAN

Le script revérifie le plan et les copies puis crée une nouvelle sauvegarde de l'état présent avant de restaurer les fichiers. Il restitue les octets originaux, recrée les suppressions et supprime les ajouts approuvés. Les dossiers éventuellement devenus vides sont conservés. La restauration elle-même est une opération FINALIZED dont l'identifiant est affiché : on peut donc préparer son annulation par la même commande plan.

## Limites et conduite à tenir
- Usage local séquentiel : arrêter les agents qui écrivent et les outils qui régénèrent les fichiers concernés pendant l'opération. Aucun verrou système ne peut empêcher un éditeur extérieur d'écrire.
- Seuls les fichiers ordinaires sont couverts; liens symboliques, jonctions, dépendances et dumps de données sont refusés. Les fichiers .sql de code source sans données sensibles peuvent être sauvegardés; les chemins et signatures de dumps reconnus restent refusés, sans garantie de détection exhaustive. Le mode standard de fichier est conservé, pas les ACL Windows, propriétaires, attributs spéciaux ni les dates.
- Les filtres de secrets sont conservateurs et peuvent refuser du code de démonstration. Ils ne garantissent pas la détection de tous les secrets ou de toutes les données personnelles : vérifier les fichiers avant sauvegarde. Ne pas contourner un refus; demander une procédure adaptée.
- L'outil ne crée pas le patch, la carte ni le suivi et n'exécute pas les tests. Les agents réalisent ces étapes. Les copies sont des fichiers locaux non chiffrés, exclus de Git.
- Une opération multi-fichiers n'est pas une transaction atomique. En cas d'interruption ou d'échec partiel : ne pas poursuivre automatiquement; conserver les dossiers, inspecter le manifeste et ECHEC.txt s'il existe, présenter l'état réel et demander un nouvel accord. Une opération PREPARED reste récupérable via ses copies before mais n'est pas restaurable automatiquement avant finalisation et vérification de l'état après.
- Ne pas modifier manuellement les copies ni le manifeste. Les empreintes détectent une altération des copies par rapport au manifeste; elles ne protègent pas contre quelqu'un qui modifie aussi le manifeste.
- Après déplacement du projet sur une autre machine ou vers un autre chemin, l'outil refuse les anciens manifestes liés à leur racine d'origine. Prévoir une récupération manuelle contrôlée; ne pas réécrire le manifeste pour contourner ce refus.
- Aucun retour arrière automatique de MySQL, service distant ou déploiement. Prévoir une procédure dédiée. Ce dossier local ne remplace pas une sauvegarde indépendante du disque.


## Tests de l'outil
Depuis la racine :

    node .codex/outils/tests/historique.test.cjs

Les tests créent des dépôts isolés dans le dossier temporaire du système, sans accès aux fichiers applicatifs ni réseau; leur chemin est affiché. Ils y laissent les petits dépôts pour inspection. Résultat attendu : PASS. Le test des jonctions peut être déclaré non exécuté si Windows refuse leur création. Si le sandbox interdit à Git de créer un dépôt dans le dossier temporaire, définir CODEX_HISTORY_TEST_DIR vers un dossier de travail autorisé existant, puis relancer uniquement ces tests; aucune permission supplémentaire ni désactivation de protection n'est nécessaire.

## Verrou et opérations interrompues
Le script utilise .codex/equipe/.historique.lock pour sérialiser ses commandes. Il refuse aussi un nouveau begin sur des fichiers réservés par une opération PREPARED. Si un verrou subsiste après interruption, vérifier qu'aucun processus de l'outil ne tourne, inspecter les opérations PREPARING/PREPARED et présenter le diagnostic. Supprimer le verrou seulement après accord; cela ne résout pas une sauvegarde incomplète. Ne jamais supprimer un manifeste en attente pour débloquer artificiellement le travail.

## Procédure complète pour un changement (rappel)
1. Le coordinateur présente un lot CHG-NNN-vN ou une proposition MICRO-NNN admissible selon PILOTAGE.md, puis attend l'accord humain. Les deux conservent la sauvegarde avant/après.
2. Chaque exécutant utilise une archive neuve (ex. CHG-001-v1-backend) ; ne pas écrire dans son dossier avant `begin` (l'identifiant ne doit pas exister).
3. `begin` avec TOUS les chemins touchés (ajouts, suppressions, les deux chemins d'un déplacement). Pas deux opérations simultanées, pas de fichier réservé par une opération PREPARED.
4. Appliquer uniquement le patch approuvé, lancer les tests sûrs, puis `finish` même si les tests échouent.
5. Ajouter à l'archive : PROPOSITION.md, ACCORD.md, DIFF.patch (textes non sensibles), TESTS.md, RESULTAT.md. Le coordinateur intègre les résultats dans SUIVI.md ; l’architecte actualise CARTE.md dans le périmètre autorisé.
6. Après erreur : nouvel identifiant et nouvel accord ; aucune sauvegarde précédente n'est écrasée.
7. Retour arrière : `plan`, présenter le diff inverse et les conflits, accord sur CE plan, puis `restore`. Pour une proposition multi-rôles, analyser toutes les archives avant de restaurer.

Les rôles valides sont : coordinateur, architecte, base_de_donnees, backend, frontend, testeur, relecteur, outillage, documentation. Vérifier avant usage que `/.codex/` et `/AGENTS.md` sont ignorés par Git (l'outil le contrôle et refuse sinon).


## Compatibilité hybride v15
Neuf rôles actifs, mais tous les noms de rôles v14 restent reconnus pour finish/plan/restore et la détection des réservations PREPARED. Les commandes begin sous ces noms restent techniquement possibles pour la récupération ; utiliser les neuf rôles pour les nouvelles missions. Aucun manifeste, chemin, root, rôle ou identifiant ancien n’est réécrit. Une restauration exige toujours le plan actuel et l’accord. Les anciens journaux sont conservés ; les nouveaux événements techniques vont seulement dans SUIVI.md. Lire ../MIGRATION.md avant installation.

## Périmètre clarifié v19
historique.cjs accepte les fichiers applicatifs ordinaires ; son refus de .codex reste intentionnel. Pour les documents privés factuels et les consignes/profils après accord spécifique, lire ../PRIVATE_DOCUMENTS.md. Ne pas désactiver safe() pour les sauvegarder. Le journal automatique SUIVI.md reste l’événement technique normal de l’outil, distinct d’une modification explicite de ce document.
Faux positif de secrets : ne pas supprimer le filtre ni remplacer une valeur pour forcer son passage. Appliquer ../PRIVATE_DOCUMENTS.md : diagnostic expurgé, revue du fichier exact, procédure ciblée approuvée avant toute copie/application. Aucun drapeau de contournement ajouté.
Git est requis pour la procédure standard. Vérifier ../GIT_SETUP.md avant la première écriture ; pas de git init, safe.directory global, safe.directory=* ou changement d’ACL automatique.

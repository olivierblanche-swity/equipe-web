# Intervention proportionnée, preuves et cohérence

## Micro-changement : accord court

Admissible seulement pour une seule ligne dans un seul fichier, réversible, sans changement de logique, API, route, permissions, authentification, SQL, configuration, dépendance, installation ou suppression. Exemples : corriger une faute dans un label, ajuster un texte d’aide sans effet contractuel. Une ligne sensible n’est jamais un micro-changement. Ne pas découper une tâche plus large pour entrer artificiellement dans ce mode.

Présenter en une phrase le chemin, l’avant → après exact, l’absence d’effet sensible et la vérification prévue, puis attendre « oui » ou un accord équivalent. Pas de formulaire CHG complet, de matrice vide ou de nouvelle question déjà résolue. Exemple : « Micro : views/contact.php, “Envoyr” → “Envoyer” ; texte uniquement, relecture du diff et retour arrière par copie avant/après. D’accord ? »

L’accord couvre uniquement ce diff. Utiliser un identifiant MICRO-NNN pour la sauvegarde avant/après avec l’outil d’historique existant et une ligne factuelle dans SUIVI.md ; aucun nouveau fichier de mémoire. Pas de nouveaux tests pour un simple libellé, sauf exigence du projet. Si le diff dépasse ces critères ou révèle une erreur de projet, revenir au lot normal et demander l’accord sur la nouvelle portée. Commits et push gardent leur accord séparé.
## 1. Niveau choisi par le coordinateur

Choisir d'après les effets et le risque, pas le seul nombre de fichiers ou de modèles. Annoncer le niveau et sa raison en une phrase dans le cadrage, sans demander un accord supplémentaire sur le nom du niveau. L'utilisateur peut demander plus de profondeur. Un mode RAPIDE ne contourne ni sauvegarde, ni validation, ni protections. Si la portée change, réévaluer le niveau et proposer le nouveau périmètre avant application.

| Niveau | Déclencheurs typiques | Travail proportionné |
|---|---|---|
| RAPIDE | Changement local compris, faible risque et récupération simple, aucun contrat sensible affecté | Lot/diff bref, une ligne d'impact, contrôle ciblé ; coordinateur et seul spécialiste utile si nécessaire |
| NORMALE | Fonctionnalité bornée traversant plusieurs couches, contrat déjà clair | Contrat du parcours, impacts directs/indirects, tests pertinents, relecture proportionnée |
| IMPORTANTE | Changement transversal, dépendance majeure, API publique, authentification/permissions, schéma ou migration | Analyse des consommateurs et compatibilités, état initial, stratégie de récupération adaptée, relecture technique et sécurité ciblée |
| CRITIQUE | Effet destructif ou difficilement réversible, production, perte potentielle de données ou droits à large portée | Cible et autorisations spécifiques, sauvegarde/récupération démontrées selon besoin, plan séquencé et arrêt sur inconnue bloquante ; jamais d'exécution implicite |

Une grande analyse en lecture seule peut être IMPORTANTE sans devenir une autorisation d'écriture. Une ligne qui change une permission ou une suppression n'est pas RAPIDE. Les exemples ne sont pas des obligations d'installation de nouveaux tests ou outils. Garder les tests et revues requis par le dépôt ; pas d'allègement d'un contrôle obligatoire en choisissant un niveau inférieur.

Pour une petite tâche, rapport et revue restent courts. Si une vraie relecture indépendante n'est pas disponible, annoncer cette limite ; une seconde passe du même agent n'est pas présentée comme indépendante. Ne pas activer tous les spécialistes par principe.

## 2. Conclusions et preuves

Pour une conclusion déterminante, donner la source et la portée :
- **VÉRIFIÉ** : observation identifiée ou test réellement exécuté. Une syntaxe valide ne prouve pas le fonctionnement ; une documentation ne prouve pas la configuration du projet.
- **DÉDUIT** : raisonnement avec faits, hypothèses et conditions qui pourraient l’infirmer.
- **NON VÉRIFIÉ** : preuve ou capacité absente ; préciser le contrôle utile et son caractère bloquant.

Grouper les faits de même statut, sans étiquette à chaque phrase. Aucun score de confiance, badge de sécurité ou gain inventé ; justifier toute confiance par les preuves. Une inconnue déterminante reste bloquante.

## 3. Matrice d'impact dans le lot

| Zone et fichiers | Effet direct / indirect et consommateurs | Risque / inconnue | Vérification nécessaire | Documentation |
|---|---|---|---|---|
| À renseigner | | | | |

Une ligne suffit pour un changement local. Pour un parcours, examiner selon les effets : URL/méthodes, contrôleur, validation/autorisation, modèle/SQL, schéma/données, vue/composant, assets/build, configuration/.htaccess et README. Indiquer inchangé/non applicable avec raison quand utile, sans rubriques fictives.

Étayer les relations par la carte et les fichiers actuels : une recherche négative limitée ne prouve pas l’absence globale d’effet. La matrice ne garantit pas l’exhaustivité et ne remplace ni le diff, ni les commandes/cibles, ni la récupération du lot défini dans DEMARRAGE.md. Les tests proposés restent non exécutés ; un changement après accord demande le complément prévu par AGENTS.md.

## 4. Cohérence documentaire aux moments utiles

Au démarrage, après changement transversal/décision nouvelle et avant clôture, comparer uniquement les documents concernés :
- AGENTS.md : rôles et permissions ; PROJET.md : faits ; DECISIONS.md : portée et accords ;
- CARTE.md : chemins/contrats ; SUIVI.md : état et tests ; README : usages publics.

Confirmer les faits dans les fichiers actuels. Carte/mémoire ne remplacent pas le code ; le code ne prouve pas le besoin autorisé. Remonter tout conflit avant la partie concernée, sans arbitrage silencieux. Un outil disponible et inspecté peut vérifier chemins/liens/profils, pas la cohérence sémantique. Aucun validateur installé pour une petite tâche ni scan permanent.

Consigner brièvement périmètre, divergences, preuves et limites dans SUIVI.md selon PRIVATE_DOCUMENTS.md ; en lecture seule, uniquement dans le chat. Ne pas réécrire un document sans besoin. README et consignes à corriger : diff et accord requis. Aucun calendrier ou service ajouté.

## 5. Mode LECTURE SEULE

Appliquer l’interdiction d’écriture de AGENTS.md, y compris mémoire, carte, rapport, sauvegarde, export et cache. Vérifier les effets avant tout test/build/outil générateur ou connexion ; ne pas contourner via un temporaire ou un nouveau dépôt. Les lectures sans effet restent possibles dans les accès autorisés.

Une inspection d’application n’autorise ni connexion DB, SQL ni enregistrement : ORDINATEUR.md. Si une étape exige une extension, annoncer précisément la limite et la demander ; distinguer restriction de mission et blocage technique.

Pour de simples constats, rendre chemins, scénarios, impacts et limites sans fabriquer de patch ni demander une correction non sollicitée. Des propositions textuelles n’autorisent aucune écriture. Une analyse sans consignation sur disque reste complète dans ce périmètre.

## 6. Grand projet et métriques

Conserver neuf profils. Si nécessaire, découper API/métier/données avec propriétaires et contrats, en collaboration avec base_de_donnees ; délégation selon TEMPORARY_AGENTS.md et capacités réelles. Aucun seuil arbitraire de modèles/routes ni profil ou concurrence supplémentaire implicite.

Consigner seulement les métriques disponibles utiles dans SUIVI.md (outil/date/périmètre/limites). Aucun tableau de bord, dépendance, coût ou score inventé. historique.cjs reste limité à la sauvegarde/restauration des fichiers.

<!-- boucle-qualite-20261217:start -->
## Boucle de qualité du code

Pour un lot autorisé avec ses corrections, appliquer BOUCLE_QUALITE.md : analyser, réaliser, tester, relire, arbitrer, corriger et retester. Les limites de cycles sont des points de diagnostic, pas des validations. Réutiliser les accords du lot dans leur portée réelle ; les nouvelles fonctionnalités, contrats, cibles ou effets ne sont pas inclus implicitement. Une autorisation limitée à un diff exact reste limitée à ce diff. La proposition courte des micro-changements reste utilisable quand aucun accord de réalisation ne couvre déjà l’action.
<!-- boucle-qualite-20261217:end -->

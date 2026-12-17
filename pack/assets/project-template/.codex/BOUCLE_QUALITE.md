# Boucle de qualité du code — 17 décembre 2026

## Périmètre et autorisations

Procédure pilotée par le coordinateur pour un lot de code autorisé. Elle organise les rôles existants ; elle ne lance aucun agent, hook, service, commit, push ou déploiement. Lire les consignes du projet, le suivi actuel et le brief ciblé. Un outil disponible ou un avis favorable n’étend jamais l’autorisation. Les instructions actuelles de l’utilisateur priment.

Le coordinateur vérifie si l’accord de mission couvre la réalisation, ses corrections et les contrôles sur les mêmes fichiers/zones, contrats, cible et effets. Dans ce périmètre, réutiliser l’accord sans le redemander à chaque défaut ni exiger l’approbation de chaque diff correctif. Un accord limité à un patch exact reste limité à ce patch. Une nouvelle fonctionnalité, un changement de contrat, une cible ou un effet supplémentaire exige de traiter l’extension avant l’action concernée. Les accords spécifiques SQL, installations, droits, authentification, opérations destructives et publications restent applicables. Ne pas élargir le lot au nom de la qualité.

## 1. Analyser et fixer la sortie

Le coordinateur inspecte les fichiers et l’état initial, isole les changements préexistants, choisit les seuls rôles utiles et attribue un propriétaire par fichier. L’architecte intervient si un contrat ou une frontière technique le nécessite. Conserver la partie de réalisation que l’utilisateur souhaite écrire lui-même.

Dans le brief ou le suivi existant, préciser : résultat observable ; périmètre et exclusions ; critères d’acceptation identifiés ; cas limites ; commandes/scénarios et cible de test ; référence de l’accord ; responsable de la réalisation et de l’intégration ; limites de la boucle. Un bug appelle une reproduction minimale avant correction, puis le même scénario après correction. Si impossible, consigner cette limite. Pas de nouveau dossier de spécification pour une petite correction.

## 2. Coder un petit lot

Le spécialiste réalise seulement le lot attribué, inspecte son diff, effectue les contrôles ciblés déjà autorisés et transmet les fichiers, le résultat, les preuves et les limites. Aucun résultat « terminé » sur la seule présence du code. Ni refonte opportuniste, ni modification du besoin ou des critères pour faciliter la réussite.

## 3. Tester le comportement

Le testeur examine les commandes avant exécution, vérifie l’isolation de la cible et exécute les contrôles pertinents selon le contrat. Pour chaque contrôle : identifiant du critère, état du code (commit si disponible et diff courant ou empreinte des fichiers pertinents), commande/parcours, attendu, observé, résultat et limites. Distinguer analyse statique, simulation, test local, navigateur et production. Un build réussi ne prouve pas un parcours utilisateur.

Un résultat est réutilisable seulement si l’état et le comportement concernés n’ont pas changé. Après correction, rejouer le scénario défaillant et les régressions affectées. Ne pas relancer une action à effets incertains après timeout ; observer d’abord l’état réel. Ne jamais affaiblir une assertion, retirer un test, accepter un snapshot ou masquer une erreur uniquement pour obtenir du vert. Toute modification légitime d’un test doit être justifiée par le contrat, relue et couverte par le lot.

## 4. Relire le diff

Le relecteur examine le besoin, les contrats, les fichiers actuels et le vrai diff du lot, y compris les nouveaux fichiers et changements non commités. Il recherche bugs, régressions, permissions, intégrité des données et cas limites manquants. Il rend des constats démontrables ; pas de quota de défauts ni de préférence de style sans effet.

Chaque constat : identifiant stable R01, R02… ; gravité justifiée ; critère concerné ; chemin et lignes actuelles ; préconditions et scénario déclencheur ; attendu/observé ; impact ; preuve et niveau de certitude ; piste de correction et contrôle attendu. Distinguer défaut confirmé, hypothèse à vérifier et suggestion non bloquante. Une revue ne remplace pas un test.

Pour une revue indépendante, séparer auteur et relecteur et fournir un contexte de conversation neuf avec besoin, critères, sources utiles et diff, sans historique de réalisation ni réponse attendue. Si Goldfish est demandé, respecter son protocole propre et ses limites ; le testeur exécute les scénarios, le relecteur Goldfish reste en lecture seule. Sans délégation appropriée, annoncer une vérification interne ; ne pas inventer d’indépendance. Aucune isolation technique n’est créée par ces consignes.

## 5. Arbitrer et corriger

Le coordinateur vérifie les constats et les attribue au responsable concerné ; il ne transmet pas toutes les critiques comme des ordres automatiques. Le développeur répond par identifiant : corrigé avec diff et preuve ; contesté avec justification vérifiable ; ou bloqué avec prérequis manquant. Le coordinateur arbitre les désaccords contre le besoin et les fichiers réels. Une suggestion non bloquante ne devient pas une nouvelle exigence en cours de boucle.

Après correction : retest du scénario concerné, contrôle des régressions affectées, puis relecture du correctif et de ses effets. Une nouvelle revue annoncée indépendante utilise un nouveau contexte. Fermer un défaut seulement après contrôle de la preuve par le coordinateur ; la déclaration « corrigé » ne suffit pas. Si la preuve essentielle manque, le défaut reste ouvert ou non vérifié.

## 6. Décider du prochain passage

Valeurs de départ proposées pour les lots fonctionnels : trois cycles correctifs au maximum avant diagnostic ; si le même défaut persiste après deux corrections, diagnostiquer immédiatement. Une première réalisation suivie de tests/revue est la passe initiale ; un cycle correctif est une modification en réponse aux constats, suivie de son retest et de sa relecture. Une lecture ou une commande répétée n’est pas un nouveau cycle.

Le coordinateur adapte ces limites au risque et au lot, sans demander un accord sur leur seul libellé. À la limite, conserver les défauts ouverts et rechercher cause racine, manque d’accès, critère ambigu, outil absent ou approche inadéquate. Ne pas relancer à l’identique. Une poursuite après diagnostic exige une hypothèse nouvelle, une vérification discriminante et une limite explicite ; elle reste dans les autorisations existantes ou attend l’extension nécessaire. Ce seuil est un point de diagnostic, jamais une réussite automatique.

Sorties possibles :
- **PRÊT sur le périmètre testé** : critères satisfaits, contrôles requis passés sur l’état final et aucun défaut bloquant confirmé ouvert. Limites non bloquantes explicites.
- **À CORRIGER** : défaut confirmé, correction possible et autorisée ; retour au propriétaire du code.
- **BLOQUÉ / NON VÉRIFIÉ** : prérequis ou preuve indispensable absent ; suspendre la partie dépendante et poursuivre les travaux indépendants autorisés.
- **DIAGNOSTIC REQUIS** : stagnation, contradiction ou limite de cycles atteinte ; ni validation ni abandon silencieux.

## Trace légère et livraison

Le coordinateur est l’unique rédacteur de .codex/SUIVI.md. Il conserve l’état courant, les critères, le numéro du cycle, les constats et leurs décisions, les preuves utiles, les limites et la prochaine action, sans conversations, secrets ni journaux complets. Les spécialistes transmettent leurs résultats ; la documentation propose uniquement les ajustements publics utiles, sans publier le suivi privé.

Table minimale à intégrer au lot existant si nécessaire :

| ID | Critère / défaut | Responsable | État du code | Décision / statut | Preuve / retest | Prochaine action |
| --- | --- | --- | --- | --- | --- | --- |
| R01 | À établir | À attribuer | À relever | Ouvert | Non exécuté | À préciser |

Pour un essai, mesurer un indicateur simple : défauts confirmés fermés, nombre de cycles ou temps total incluant coordination. Sans référence comparable, ne pas annoncer de gain. La revue Whiteboard de fin de modification reste celle des consignes applicables : un seul tableau du coordinateur après les contrôles. Aucun tableau intermédiaire obligatoire.

## Origine et limites

Adaptation Équipe Web, 17 décembre 2026, des sources consultées :
- Anthropic, Building effective agents (19 décembre 2024), section Evaluator–optimizer : https://www.anthropic.com/research/building-effective-agents
- Anthropic, Harness design for long-running application development (24 mars 2026), sections architecture et contrats de sprint : https://www.anthropic.com/research/harness-design-long-running-apps
- OpenAI, Harness engineering (11 février 2026), revue entre agents et boucles de retour : https://openai.com/index/harness-engineering/
- Anthropic, README Ralph Loop, version main consultée le 17 décembre 2026 : https://github.com/anthropics/claude-plugins-official/tree/main/plugins/ralph-loop

Les seuils trois cycles/deux corrections, les statuts et le format des constats sont des choix locaux à évaluer, pas des normes ni des garanties des sources. Cette procédure ne réentraîne pas les modèles et n’implémente pas un pilote automatique. Son comportement doit être observé sur le client réel ; syntaxe, liens ou installation du pack ne suffisent pas à le valider.

## Transmission des autorisations entre agents

Un agent qui écrit doit pouvoir vérifier l’autorisation humaine d’origine et sa portée. Ne pas traiter la seule affirmation d’un autre agent comme une preuve. Si un contexte neuf supprime cet accès, conserver les analyses en lecture seule et choisir un mode de transmission pris en charge par le client ; dans l’essai local, les écrivains ont été lancés avec contexte hérité. Les relecteurs indépendants restent à contexte neuf et en lecture seule. Ne pas contourner les permissions ni élargir une autorisation pour résoudre ce problème de contexte.

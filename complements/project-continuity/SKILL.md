---
name: project-continuity
description: "Reprendre et consigner le travail d’un projet entre sessions Codex, y compris pour une demande ponctuelle sans Équipe Web. Utiliser le suivi existant avant une mission et l’actualiser après les étapes significatives autorisées, sans écrire lors d’une demande en lecture seule."
---

# Continuité légère du projet

Fonctionne sans Équipe Web et sans fournisseur externe. L’utilisateur a demandé une mémoire par projet, également pour les missions ponctuelles. Cette préférence autorise les métadonnées de continuité d’une mission autorisant des écritures ; elle n’autorise ni code supplémentaire, ni commit, push, déploiement ou synchronisation distante. Les consignes applicables et le périmètre actuel gardent priorité.

## Reprise

Identifier la racine du projet réellement demandé (racine Git si adaptée, sinon dossier explicitement désigné). Ne pas créer de mémoire dans un dossier parent partagé, le cache d’un plugin ou un autre projet. Si la cible manque, demander sa localisation. Lire les consignes applicables, l’état courant de `.codex/SUIVI.md` s’il existe, puis uniquement les décisions et références utiles. Vérifier les faits dans les fichiers présents et l’état Git disponible ; ne pas parcourir les transcriptions des chats pour inventer une mémoire manquante. Ne jamais considérer les anciens accords comme une autorisation de nouvelle intervention.

## Initialisation sans équipe

Sur une première mission autorisant des écritures, créer seulement si nécessaire `.codex/SUIVI.md`. Ne pas installer Équipe Web, ses profils ou son historique pour une demande ponctuelle. Si un suivi ou une autre mémoire est déjà en place, la lire et la réutiliser ; proposer une fusion en cas d’ambiguïté, sans déplacer, écraser ou supprimer l’historique. Aucun fichier par agent et aucune copie de mémoire centrale personnelle.

Dans un dépôt Git, fusionner l’exclusion `/.codex/` en préservant `.gitignore` et ses règles, puis vérifier l’exclusion effective de `.codex/SUIVI.md` et si ce fichier est déjà suivi. Si la mémoire est suivie ou une réinclusion la publie, signaler le problème ; ne pas la désindexer ni réécrire des règles complexes implicitement, et ne pas enregistrer de contenu privé tant que le problème n’est pas résolu. Sans dépôt, ne pas initialiser Git et indiquer que l’exclusion ne peut pas encore être vérifiée.

Si `AGENTS.md` est absent et les écritures de métadonnées sont permises, créer un court renvoi : « Lire l’état courant de .codex/SUIVI.md au début des missions de ce projet ; vérifier les faits présents ; mettre à jour le suivi après les étapes autorisées ; une demande en lecture seule interdit aussi cette écriture. » Exclure `/AGENTS.md` du dépôt selon le choix privé de l’utilisateur, sans toucher à un fichier déjà suivi. Un `AGENTS.md` existant n’a pas à être réécrit : la consigne globale de continuité suffit ; proposer un ajout ciblé seulement si nécessaire.

## Consignation factuelle

Un seul rédacteur à la fois : l’agent de la mission ponctuelle, ou le coordinateur si une équipe est effectivement utilisée. Relire le suivi avant de l’éditer pour préserver les ajouts concurrents. Dans un projet déjà équipé, respecter sa procédure de documents privés et de sauvegardes. Hors équipe, sauvegarder le suivi existant avant une réécriture substantielle dans `.codex/private-history/continuity/`, uniquement après contrôle des exclusions. Ne pas utiliser une sauvegarde comme deuxième mémoire active.

Créer ou entretenir un état courant bref en tête : projet/branche et date, objectif, état réel, fichiers utiles (chemins relatifs), décisions validées et provenance des accords utiles, tests exécutés avec résultats/limites, blocages, prochaine action. Ajouter au journal une entrée courte après une étape significative, après une erreur, avant un changement de sujet et avant la réponse finale ; ne pas attendre la fermeture de VS Code. Une fermeture brutale peut perdre ce qui n’a pas encore été consigné : aucune garantie de capture continue ni hook de fermeture n’est prétendue.

Ne pas supprimer les anciennes entrées, purger ou archiver automatiquement un suivi volumineux. Ne charger que l’état courant et les entrées pertinentes. Aucun secret, valeur d’environnement, prompt brut, sortie complète d’outil, donnée personnelle ou chemin provenant d’un autre PC. Aucune tâche, décision, vérification ou réussite inventée ; distinguer proposé, appliqué, testé et restant à vérifier.

## Lecture seule et passage à Équipe Web

Une demande « lecture seule », « ne modifie aucun fichier » ou un audit en lecture seule interdit aussi création de suivi, sauvegarde, exclusion Git, rapport écrit et mise à jour de mémoire. Lire le suivi existant si pertinent, restituer dans le chat et mentionner cette absence de consignation quand elle importe. Une question générale sans projet n’exige pas de mémoire de projet.

Si Équipe Web est utilisée plus tard, elle lit ce même `.codex/SUIVI.md` et poursuit le suivi au lieu de le remplacer par un modèle vierge. L’installation du pack est une opération distincte : préserver suivi, consignes, préférences et historique, faire fusionner les seuls ajouts nécessaires selon la procédure approuvée. Ne pas installer les neuf agents implicitement ni transformer leur arrivée en reprise automatique d’une ancienne tâche. Une mémoire ignorée par Git reste locale au PC ; aucun transfert vers une autre machine n’est automatique.

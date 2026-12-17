# Boucle de qualité du code

Le coordinateur pilote le parcours **analyser → coder → tester → relire → corriger → retester**. Seuls les rôles utiles interviennent ; une consigne écrite ne lance pas un moteur de relance.

## Avant de coder

Définir un résultat observable, les critères d’acceptation, les fichiers attribués, les exclusions, la cible de test et les preuves attendues. Relever l’état initial et reproduire le bug si possible. Réutiliser le suivi existant plutôt que créer une mémoire par agent.

## Pendant la boucle

1. Le développeur réalise un petit lot et remet son diff, ses contrôles et ses limites.
2. Le testeur vérifie les comportements du contrat sur une cible adaptée, en rattachant les résultats à l’état du code.
3. Le relecteur examine le diff, les contrats et les risques. Chaque défaut a un identifiant, un emplacement, un scénario, un impact et une preuve ; hypothèses et suggestions restent distinctes.
4. Le coordinateur vérifie les constats et les attribue. Le développeur répond : corrigé avec preuve, contesté avec justification ou bloqué.
5. Après correction, rejouer le scénario défaillant et les régressions concernées, puis relire les effets. Ne jamais affaiblir un test uniquement pour réussir.

L’accord couvrant le lot et ses corrections est réutilisé dans les mêmes limites. Un accord sur patch exact reste limité à ce patch ; une nouvelle fonctionnalité, cible ou action sensible nécessite de résoudre l’extension avant l’action concernée.

## Décider quand arrêter

Réglages de départ : diagnostic après trois cycles correctifs ou si le même défaut persiste après deux corrections. Adapter au lot ; ces nombres ne sont pas des normes. Après diagnostic, une poursuite exige une hypothèse nouvelle, une vérification discriminante et une limite explicite.

Sorties : PRÊT sur le périmètre testé, À CORRIGER, BLOQUÉ / NON VÉRIFIÉ ou DIAGNOSTIC REQUIS. Une déclaration de réussite et un avis favorable ne remplacent pas une preuve ; aucun commit, push ou déploiement implicite.

## Contexte des sous-agents

L’auteur et le relecteur sont distincts pour une revue indépendante ; le relecteur reçoit un contexte neuf avec besoin, critères et sources utiles. Les écrivains doivent pouvoir vérifier l’autorisation humaine d’origine : si le contexte neuf l’efface, utiliser un mode de transmission réellement pris en charge, ou signaler le blocage. Sans délégation disponible, appliquer les rôles successivement et annoncer la limite.

## Essai observé

Le 17 décembre 2026, un calculateur JavaScript local a été traité par sous-agents réels : analyse, tests indépendants, réalisation et deux revues en contextes neufs. La première réalisation passait 102 tests. Un défaut contrôlé de seuil a ensuite produit quatre échecs ; le relecteur l’a identifié, le développeur l’a corrigé et les 102 tests ont repassé, sans modifier la suite ni le contrat.

Ce défaut a été injecté pour tester la reprise ; il ne s’agissait pas d’une erreur spontanée du développeur. Un cycle correctif est démontré sur cet exercice, pas une fiabilité universelle, un gain de productivité ou le chargement natif automatique des profils. La limite de stagnation n’a pas été exercée. L’exercice et les historiques privés ne sont pas publiés dans cette distribution.

Voir la [procédure complète](../pack/assets/project-template/.codex/BOUCLE_QUALITE.md), les [briefs](briefs-et-transmissions.md), le [mode Goldfish](goldfish.md) et les [vérifications](../VALIDATION.md).

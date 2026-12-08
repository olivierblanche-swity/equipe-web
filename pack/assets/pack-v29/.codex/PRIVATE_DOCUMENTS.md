# Documents privés et faux positifs de sauvegarde

historique.cjs reste obligatoire pour les sources applicatives qu'il accepte. Il refuse volontairement .codex et les contenus potentiellement secrets. La procédure ci-dessous est une exception explicite pour les documents privés, pas un contournement général.

## Documents privés

Après contrôle effectif que .codex et AGENTS.md sont ignorés et non suivis, peuvent être consignés les faits autorisés dans SUIVI.md, CARTE.md, PROJET.md, DESIGN.md et les documents de conception BACKEND_SCHEMAS/. Un lot approuvé inclut ses comptes rendus factuels. DECISIONS.md ne reçoit une décision humaine que si elle a réellement été reçue ; nouvelle règle, profil TOML, script ou consigne exige un accord spécifique sur le diff.

Avant édition d'un de ces fichiers, le coordinateur séquence une copie locale privée sous `.codex/private-history/<identifiant-unique>/before/`, avec chemin relatif exact et empreinte SHA-256 du fichier, ou indication d'absence pour un ajout. Après édition, conserver l'état after et ses empreintes, le diff non sensible, la raison, la référence de l'accord applicable ou permission documentaire, le statut et les limites. Ne pas recopier .codex récursivement ni inclure historique/ ou private-history/. Un fichier source ciblé seulement, pas une archive globale qui pourrait contenir des secrets. Ne pas écraser un identifiant existant.

Cette procédure est réalisée avec les outils de fichiers disponibles ; aucun nouvel outil automatique n'est annoncé. Vérifier racine/chemins et absence de liens, fichier ordinaire, contenu sans secret ni donnée personnelle avant copie. Interdire toute copie de dump, .env réel, clé, credential, dépendance ou journal sensible. Si cette vérification est impossible, suspendre et proposer une sauvegarde adaptée. Ne pas afficher de valeurs sensibles pour prouver le diagnostic.

Ne pas éditer SUIVI.md pendant qu'historique.cjs y journalise : relire son état le plus récent, préserver tous les ajouts. Les copies documentaires restent des preuves privées, pas une seconde mémoire active. Leur restauration n'est pas gérée par historique.cjs : présenter copie, empreintes, diff inverse et modifications ultérieures ; attendre un accord distinct avant récupération manuelle. Ne jamais promettre de restauration atomique ni modifier une copie/empreinte pour résoudre un conflit.

Cette exception concerne l'édition explicite de documents privés, y compris profils/consignes uniquement après accord spécifique. Le journal technique automatique de historique.cjs fonctionne normalement sans copie documentaire distincte à chaque événement. En lecture seule stricte, aucune copie ou édition n'est permise.

## Faux positifs de secrets sur sources applicatives

Un filtre peut confondre un identifiant ou une expression de code avec une valeur secrète. Le refus est conservé comme fait. Lire le contexte utile sans exposer les valeurs ; déterminer s'il s'agit d'un vrai secret, d'un exemple ou d'un faux positif étayé. Pas d'option globale ignore/force, pas de suppression du filtre, pas de déplacement/renommage pour lui échapper, pas de changement artificiel du code pour rendre la sauvegarde acceptable.

Si un faux positif est établi, proposer à l'utilisateur une procédure exceptionnelle limitée au fichier exact et à son empreinte actuelle, avec copies before/after privées hors racine publique du site, contrôle de contenu et méthode de restauration. Une autorisation ciblée et une permission d'écriture sur l'emplacement choisi sont nécessaires avant copie et application ; la détection d'un faux positif n'accorde pas cette autorisation par elle-même. Ne pas utiliser private-history/ sous un dossier servi par Apache pour une source sensible. Si un vrai secret est présent, ne pas le copier en clair : préparer une méthode adaptée approuvée.

Cette version ne change pas le filtre : son affinement automatique nécessite des exemples expurgés et des tests de non-régression de vrais secrets. L'exception documentaire ci-dessus n'autorise pas à copier une source applicative refusée sans la revue et l'accord de cette section.

## Contrôle des destinations v29

Avant chaque écriture, contrôler avec git check-ignore --no-index le chemin exact du document, de chaque copie before/after, de son manifeste éventuel et de tout temporaire utilisé. Vérifier aussi qu’aucun de ces chemins n’est déjà suivi. Un seul chemin sonde ignoré ne prouve pas l’exclusion des autres ; une réinclusion Git peut exposer une destination précise. Refus ou résultat incertain : ne pas copier, signaler le chemin sans contenu sensible et proposer la correction. Le coordinateur reste seul rédacteur explicite de SUIVI.md ; les spécialistes transmettent leurs faits.

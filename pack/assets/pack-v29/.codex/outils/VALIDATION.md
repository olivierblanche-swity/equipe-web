# Validation du pack v29 — 28 octobre 2026

Évolution depuis v27 : destinations privées exactes et temporaires contrôlés, provenance des instructions et accords, nommage FK harmonisé, rédacteur unique du suivi et préparation des archives clarifiée. Neuf rôles et contrat PHP MVC conservés. Aucun projet utilisateur modifié ni pack installé.

Contrôles exécutés : neuf profils analysés avec tomllib ; syntaxe Node de l’outil et de la suite vérifiée ; diff relu par l’agent auteur (relecture non indépendante).

Suite historique : PASS, 140 commandes contrôlées, Node v24.22.1, dépôts isolés dans work/. Nouveaux scénarios : exclusion limitée à equipe, réinclusion du manifeste, copie before, temporaire de manifeste et copie after. Vérification des refus et de la préservation des sources ; le cas after conserve PREPARED. La suite inclut la compatibilité d’une archive créée par la fixture v14. Jonctions : NON EXÉCUTÉ, privilège Windows indisponible.

Limites : profils non testés dans le client réel ; suivre AGENT_VALIDATION.md. Aucun PHP applicatif, accès MySQL ou contrôle d’accès backend exécuté. Les règles de provenance restent des consignes à évaluer, sans garantie technique de blocage universel. Le filtre de secrets reste conservateur. Format de manifeste version 1 inchangé.

ZIP vérifié après création : intégrité et égalité des octets de chaque entrée avec les sources, fichiers cachés inclus. L’archive v27 originale est préservée.

# veila-site — État technique

## Règle permanente de conduite des missions

1. **Avant d’écrire du code**, recenser les dépendances de la mission et vérifier les accès nécessaires à chaque environnement. Contrôler les sessions, les clés API et leurs autorisations effectives, les services activés (dont Stripe Connect si utilisé), les quotas gratuits restants et leur renouvellement, les domaines, le DNS, le HTTPS et les variables d’environnement. Distinguer ce qui est vérifié de ce qui reste inaccessible.
2. **Avant de commencer les travaux**, réunir en une seule demande toutes les interventions nécessaires de la personne responsable, notamment les connexions, validations et codes. Préparer les pages concernées et signaler les étapes qui ne se débloquent qu’en cours de parcours. Ne demander aucune intervention qui peut être réalisée de manière autonome.
3. **Dès qu’une clé secrète apparaît**, l’enregistrer immédiatement dans les variables d’environnement sécurisées du bon projet et du bon environnement, avant toute autre action. Préparer la destination avant de générer la clé et vérifier l’enregistrement sans afficher sa valeur. Ne jamais copier un secret dans le dépôt, les journaux, les échanges ou la documentation.
4. **En parallèle**, mener toutes les tâches indépendantes, y compris les contrôles préalables. Respecter les dépendances et attendre les validations nécessaires avant les opérations concernées.
5. **Priorité absolue au SEO et au GEO dès le cahier des charges.** Pour chaque projet, définir avant la conception les publics, leurs recherches et questions, les pages à rendre visibles dans les moteurs de recherche et les réponses des IA, et les espaces à protéger. Prévoir dès l’architecture les URL, le contenu HTML accessible, le maillage, les métadonnées, les données structurées pertinentes, les performances mobiles et les règles d’exploration. Définir des critères de recette par phase, les vérifier avant publication et suivre les résultats après lancement. Consigner dans ETAT_TECHNIQUE.md les preuves, les points bloquants et les mesures indisponibles. Ne jamais exposer de données privées ou de versions de test pour gagner en visibilité.

## Référencement et publication du 17 décembre 2026

La vitrine de veille à domicile veila.fr répond en HTTPS avec canonique et contenu lisible. Le contenu santé et les situations de vulnérabilité ont été exclus de la campagne Avigora. Préserver les données de suivi hors index.

Les positions, les citations dans les réponses des IA et les performances mobiles réelles restent à mesurer après publication. Vérifier les URL publiques et les exclusions à chaque livraison.

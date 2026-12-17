# veila-site — État technique

## Règle permanente de conduite des missions

1. **Avant d’écrire du code**, recenser les dépendances de la mission et vérifier les accès nécessaires à chaque environnement. Contrôler les sessions, les clés API et leurs autorisations effectives, les services activés (dont Stripe Connect si utilisé), les quotas gratuits restants et leur renouvellement, les domaines, le DNS, le HTTPS et les variables d’environnement. Distinguer ce qui est vérifié de ce qui reste inaccessible.
2. **Avant de commencer les travaux**, réunir en une seule demande toutes les interventions nécessaires de la personne responsable, notamment les connexions, validations et codes. Préparer les pages concernées et signaler les étapes qui ne se débloquent qu’en cours de parcours. Ne demander aucune intervention qui peut être réalisée de manière autonome.
3. **Dès qu’une clé secrète apparaît**, l’enregistrer immédiatement dans les variables d’environnement sécurisées du bon projet et du bon environnement, avant toute autre action. Préparer la destination avant de générer la clé et vérifier l’enregistrement sans afficher sa valeur. Ne jamais copier un secret dans le dépôt, les journaux, les échanges ou la documentation.
4. **En parallèle**, mener toutes les tâches indépendantes, y compris les contrôles préalables. Respecter les dépendances et attendre les validations nécessaires avant les opérations concernées.

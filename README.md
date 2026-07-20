# minion-test-repo

Un dépôt bac à sable pour tester la plateforme d'agents autonomes en arrière-plan
(Slack → agent de codage autonome → Pull Request).

Mentionnez le bot dans Slack avec une tâche et il ouvrira une Pull Request dans ce dépôt.

## Commandes disponibles

Le `Makefile` fournit les cibles suivantes :

- `make deps` — installe les dépendances (aucune pour le moment)
- `make build` — construit le projet (aucune étape pour le moment)
- `make lint` — exécute le linter
- `make test` — exécute les tests

# Dataform en pratique : le projet d'exemple

Le projet qui accompagne la série LinkedIn **« Dataform en pratique »** de [Rached BEN HASSINE](https://rachedbenhassine.net).

Un petit projet Dataform sur BigQuery, autour de commandes et de ventes, qui met en œuvre les techniques présentées dans les carrousels.

## Ce que contient le projet

| Fichier | Ce qu'il montre | Épisode |
|---|---|---|
| `definitions/staging/commandes.sqlx` | `partitionBy`, `partitionExpirationDays`, `clusterBy`, `requirePartitionFilter` | 2 |
| `definitions/incremental/commandes_a_jour.sqlx` | Table incrémentale avec `uniqueKey` et `updatePartitionFilter` | 2 |
| `definitions/incremental/ventes_jour.sqlx` | Filtre calculé dans `pre_operations` | 2 |
| `definitions/marts/ventes.sqlx` | Agrégation partitionnée, avec assertions | 2 |
| `includes/constantes.js`, `includes/utils.js` | Constantes et fonctions JavaScript réutilisables | 3 |
| `definitions/marts/ventes_par_pays.js` | Une vue par pays, générée par une boucle JavaScript | 3 |
| `scripts/donnees_exemple.sql` | Crée la table source avec des données fictives | — |

## Le graphe des tables

```
raw.commandes_brutes ──┬──> commandes ──> ventes ──┬──> ventes_jour
                       │                           └──> ventes_fr, ventes_be, ventes_ch, ventes_ca
                       └──> commandes_a_jour
```

## Prérequis

- Un projet Google Cloud avec BigQuery activé
- Dataform dans la console Google Cloud, **ou** la CLI : `npm install -g @dataform/cli`

## Démarrer

1. **Remplacez `mon-projet-gcp`** par votre projet dans `workflow_settings.yaml` et dans `scripts/donnees_exemple.sql`.
2. **Créez les données d'exemple** : lancez `scripts/donnees_exemple.sql` dans la console BigQuery.
3. **Compilez et exécutez** :

   - Dans la console : créez un dépôt Dataform relié à ce dépôt GitHub, ouvrez un espace de travail, puis cliquez sur « Démarrer l'exécution ».
   - En ligne de commande :

     ```bash
     dataform init-creds   # une seule fois, crée .df-credentials.json
     dataform compile      # vérifie le projet sans rien exécuter
     dataform run          # crée les tables dans BigQuery
     ```

## À observer dans BigQuery

- **Le partitionnement :** comparez les octets traités d'une requête sur `dataform.commandes` avec et sans filtre de date. Sans filtre, BigQuery la refuse : c'est `requirePartitionFilter`.
- **L'incrémental :** relancez `dataform run`. `commandes_a_jour` et `ventes_jour` ne traitent que les nouvelles lignes.
- **Le JavaScript :** ajoutez un pays dans `includes/constantes.js` et recompilez. Une nouvelle vue apparaît sans écrire de SQL.

## Coût

Les données d'exemple font quelques mégaoctets : les exécutions restent dans le quota gratuit de BigQuery (1 To de requêtes par mois). Pour tout supprimer : effacez les datasets `raw`, `dataform` et `dataform_assertions`.

Retrouvez la série sur [LinkedIn](https://linkedin.com/in/rachedbenhassine).

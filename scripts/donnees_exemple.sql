-- Données d'exemple : environ 50 000 commandes sur les 90 derniers jours.
-- À lancer une fois dans la console BigQuery, avant le premier « dataform run ».
-- Remplacez mon-projet-gcp par votre projet (le même que dans workflow_settings.yaml).

CREATE SCHEMA IF NOT EXISTS `mon-projet-gcp.raw`
OPTIONS (location = "EU");

CREATE OR REPLACE TABLE `mon-projet-gcp.raw.commandes_brutes` AS
WITH base AS (
  SELECT
    n AS commande_id,
    CAST(1 + MOD(n * 7919, 5000) AS INT64) AS client_id,
    ["fr", "be", "ch", "ca"][OFFSET(MOD(n, 4))] AS pays,
    ROUND(5 + RAND() * 195, 2) AS montant,
    TIMESTAMP_SUB(CURRENT_TIMESTAMP(), INTERVAL CAST(RAND() * 90 * 24 * 60 AS INT64) MINUTE) AS commande_ts
  FROM UNNEST(GENERATE_ARRAY(1, 50000)) AS n
)
SELECT
  *,
  -- Chaque commande est mise à jour dans les 2 jours qui suivent
  TIMESTAMP_ADD(commande_ts, INTERVAL CAST(RAND() * 48 * 60 AS INT64) MINUTE) AS maj_le
FROM base;

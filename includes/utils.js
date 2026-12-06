// Épisode 3 : des fonctions qui génèrent du SQL, pour ne pas le copier-coller.

/**
 * Filtre sur les n derniers jours.
 * Exemple : ${utils.derniers_jours("DATE(commande_ts)", 30)}
 */
function derniers_jours(colonne, n) {
  return `${colonne} >= DATE_SUB(CURRENT_DATE(), INTERVAL ${n} DAY)`;
}

module.exports = { derniers_jours };

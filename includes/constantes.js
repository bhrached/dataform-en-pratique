// Épisode 3 : des constantes partagées par tout le projet.
// Dans un fichier .sqlx, on les utilise avec ${constantes.NOM}.

const RETENTION_JOURS = 365;

// Un pays = une vue générée automatiquement (voir definitions/marts/ventes_par_pays.js)
const PAYS = ["FR", "BE", "CH", "CA"];

module.exports = { RETENTION_JOURS, PAYS };

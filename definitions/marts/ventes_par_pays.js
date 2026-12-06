// Épisode 3 : générer plusieurs vues avec une boucle JavaScript.
// Une vue par pays de la liste constantes.PAYS : ventes_fr, ventes_be…

constantes.PAYS.forEach((pays) => {
  publish(`ventes_${pays.toLowerCase()}`, {
    type: "view",
    description: `Ventes quotidiennes pour le pays ${pays}`,
  }).query(
    (ctx) => `
      SELECT jour, nb_commandes, chiffre_affaires
      FROM ${ctx.ref("ventes")}
      WHERE pays = '${pays}'
    `
  );
});

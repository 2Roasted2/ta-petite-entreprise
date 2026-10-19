export const CATEGORIES = ['Tops', 'Leggings', 'Outerwear', 'Accessoires'];

// Les tailles ne sont pas stockées en base (on reste à 6 colonnes) :
// on les affiche selon la catégorie.
const TAILLES = {
  Tops: ['XS', 'S', 'M', 'L', 'XL'],
  Leggings: ['XS', 'S', 'M', 'L'],
  Outerwear: ['S', 'M', 'L', 'XL'],
  Accessoires: ['Taille unique'],
};

export function taillesDe(produit) {
  return TAILLES[produit.categorie] || [];
}

// 39.95 → "39,95 €"
export function formatPrix(prix) {
  return Number(prix).toFixed(2).replace('.', ',') + ' €';
}

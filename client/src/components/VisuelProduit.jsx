import { IconeCategorie } from './Icones.jsx';

// L'image du produit, ou l'icône de sa catégorie s'il n'en a pas
export default function VisuelProduit({ produit, petit = false }) {
  if (produit.image_url) {
    return <img src={produit.image_url} alt={petit ? '' : produit.nom} />;
  }
  return petit ? (
    <IconeCategorie categorie={produit.categorie} taille={40} epaisseur={1.5} />
  ) : (
    <IconeCategorie categorie={produit.categorie} />
  );
}

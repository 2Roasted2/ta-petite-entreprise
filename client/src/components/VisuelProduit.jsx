import { useState } from 'react';
import { IconeCategorie } from './Icones.jsx';

// L'image du produit, ou l'icône de sa catégorie s'il n'en a pas
// (ou si l'image ne se charge pas : lien cassé, site en panne…)
export default function VisuelProduit({ produit, petit = false }) {
  const [imageCassee, setImageCassee] = useState(false);

  if (produit.image_url && !imageCassee) {
    return <img src={produit.image_url} alt={petit ? '' : produit.nom} onError={() => setImageCassee(true)} />;
  }
  return petit ? (
    <IconeCategorie categorie={produit.categorie} taille={40} epaisseur={1.5} />
  ) : (
    <IconeCategorie categorie={produit.categorie} />
  );
}

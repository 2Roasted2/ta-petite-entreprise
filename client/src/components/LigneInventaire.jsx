import { formatPrix } from '../produits.js';
import { IconePoubelle } from './Icones.jsx';
import VisuelProduit from './VisuelProduit.jsx';

// Une ligne de l'inventaire côté manager : interrupteur dispo + bouton supprimer
export default function LigneInventaire({ produit, onBasculer, onSupprimer }) {
  return (
    <li className="ligne">
      <div className="ligne-infos">
        <div className={produit.dispo ? 'vignette' : 'vignette indispo'}>
          <VisuelProduit produit={produit} petit />
        </div>
        <div className="ligne-texte">
          <span className="ligne-nom">{produit.nom}</span>
          <span className="texte-doux">
            {produit.categorie} · {formatPrix(produit.prix)}
          </span>
        </div>
      </div>

      <div className="ligne-actions">
        <button
          type="button"
          role="switch"
          aria-checked={produit.dispo}
          aria-label={`Disponibilité de ${produit.nom}`}
          className={produit.dispo ? 'interrupteur actif' : 'interrupteur'}
          onClick={() => onBasculer(produit)}
        >
          <span className="interrupteur-piste" aria-hidden="true">
            <span className="interrupteur-rond" />
          </span>
          {produit.dispo ? 'Disponible' : 'Pas dispo'}
        </button>
        <button
          type="button"
          className="bouton-supprimer"
          aria-label={`Supprimer ${produit.nom}`}
          onClick={() => onSupprimer(produit)}
        >
          <IconePoubelle /> Supprimer
        </button>
      </div>
    </li>
  );
}

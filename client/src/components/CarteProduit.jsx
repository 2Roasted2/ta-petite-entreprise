import { formatPrix, taillesDe } from '../produits.js';
import { IconeCheck, IconeCroix } from './Icones.jsx';
import VisuelProduit from './VisuelProduit.jsx';

// Une carte du catalogue. Un produit indisponible est affiché en grisé.
export default function CarteProduit({ produit, onAjouterPanier }) {
  const dispo = produit.dispo;

  return (
    <article
      className={dispo ? 'carte' : 'carte indispo'}
      aria-label={dispo ? undefined : `${produit.nom} — rupture de stock`}
    >
      <div className="carte-visuel">
        <div className="carte-image">
          <VisuelProduit produit={produit} />
        </div>
        <div className="carte-badges">
          {!dispo && <span className="badge badge-noir">Rupture de stock</span>}
          <span className="badge">{produit.categorie}</span>
        </div>
      </div>

      <div className="carte-corps">
        <div>
          <h3>{produit.nom}</h3>
          {produit.description && <p className="texte-doux">{produit.description}</p>}
        </div>

        <ul className="tailles" aria-label={dispo ? 'Tailles disponibles' : 'Tailles (indisponibles)'}>
          {taillesDe(produit).map((taille) => (
            <li key={taille}>{taille}</li>
          ))}
        </ul>

        <p className="prix">{formatPrix(produit.prix)}</p>

        {dispo ? (
          <p className="stock en-stock">
            <IconeCheck /> En stock
          </p>
        ) : (
          <p className="stock">
            <IconeCroix /> Indisponible pour le moment
          </p>
        )}

        {dispo ? (
          <button type="button" className="bouton bouton-noir" onClick={() => onAjouterPanier(produit)}>
            Ajouter au Panier
          </button>
        ) : (
          <button type="button" className="bouton bouton-gris" disabled>
            Indisponible
          </button>
        )}
      </div>
    </article>
  );
}

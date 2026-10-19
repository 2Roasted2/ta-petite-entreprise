import { useEffect, useState } from 'react';
import { getProduits } from '../api.js';
import { CATEGORIES } from '../produits.js';
import CarteProduit from '../components/CarteProduit.jsx';
import { IconeCheck } from '../components/Icones.jsx';

const FILTRES = ['Tous', ...CATEGORIES];

export default function PageClient({ onAjouterPanier }) {
  const [produits, setProduits] = useState([]);
  const [filtre, setFiltre] = useState('Tous');
  const [message, setMessage] = useState('');
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    getProduits()
      .then(setProduits)
      .catch((e) => setErreur(e.message));
  }, []);

  const affiches = filtre === 'Tous' ? produits : produits.filter((p) => p.categorie === filtre);
  const nbDispo = produits.filter((p) => p.dispo).length;

  function ajouterPanier(produit) {
    onAjouterPanier();
    setMessage(`« ${produit.nom} » ajouté au panier.`);
  }

  return (
    <>
      <section className="hero" aria-labelledby="hero-titre">
        <span className="hero-badge">
          <span className="point-vert" aria-hidden="true" />
          Nouvelle Collection Performance • Livraison 24/48h
        </span>
        <h1 id="hero-titre">Va plus loin que la ligne d'arrivée</h1>
        <p>Des pièces techniques pensées pour l'effort : respirantes, légères, prêtes pour chaque séance.</p>
        <a href="#catalogue" className="bouton bouton-blanc">
          Voir la Collection
        </a>
      </section>

      <section id="catalogue" className="section" aria-labelledby="catalogue-titre">
        <div className="section-entete">
          <div>
            <h2 id="catalogue-titre">Le Catalogue</h2>
            <p className="texte-doux">
              {produits.length} articles · {nbDispo} disponibles
            </p>
          </div>
          <div className="filtres" role="group" aria-label="Filtrer par catégorie">
            {FILTRES.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filtre === f}
                className={filtre === f ? 'puce actif' : 'puce'}
                onClick={() => setFiltre(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {erreur && <p className="erreur">{erreur}</p>}

        {!erreur && affiches.length === 0 && (
          <div className="vide">
            <p>Aucun article dans cette catégorie</p>
            <p className="texte-doux">Ajoutez-en un depuis la Vue Manager.</p>
          </div>
        )}

        <div className="grille">
          {affiches.map((produit) => (
            <CarteProduit key={produit.id} produit={produit} onAjouterPanier={ajouterPanier} />
          ))}
          {/* cases vides pour que la dernière ligne garde la même largeur de cartes */}
          <div className="carte-fantome" aria-hidden="true" />
          <div className="carte-fantome" aria-hidden="true" />
        </div>

        {message && (
          <p className="succes" role="status">
            <IconeCheck taille={16} /> {message}
          </p>
        )}
      </section>
    </>
  );
}

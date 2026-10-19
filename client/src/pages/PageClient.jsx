import { useEffect, useState } from 'react';
import { getProduits } from '../api.js';
import { CATEGORIES } from '../produits.js';
import CarteProduit from '../components/CarteProduit.jsx';
import { IconeCheck } from '../components/Icones.jsx';
import titreVisuel from '../assets/titre-sport-pour-tous.jpg';

const FILTRES = ['Tous', ...CATEGORIES];

export default function PageClient({ onAjouterPanier, onVoirReduction }) {
  const [produits, setProduits] = useState([]);
  const [filtre, setFiltre] = useState('Tous');
  const [message, setMessage] = useState('');
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    getProduits()
      .then(setProduits)
      .catch((e) => setErreur(e.message))
      .finally(() => setChargement(false));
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
          Livraison en 24/48 ans • Satisfait ou… tant pis
        </span>
        <h1 id="hero-titre" className="titre-visuel">
          <img src={titreVisuel} alt="Sport pour tous" width="2000" height="479" />
        </h1>
        <p>Des pièces techniques pensées pour l'effort : respirantes, légères, prêtes pour chaque séance.</p>
        <div className="hero-actions">
          <a href="#catalogue" className="bouton bouton-blanc">
            Voir la Collection
          </a>
          <button type="button" className="bouton bouton-promo" onClick={onVoirReduction}>
            -90% : clique ici !
          </button>
        </div>
      </section>

      <section id="catalogue" className="section" aria-labelledby="catalogue-titre">
        <div className="section-entete">
          <div>
            <h2 id="catalogue-titre">Le Catalogue</h2>
            <p className="texte-doux">
              {chargement
                ? 'Chargement…'
                : erreur
                  ? 'Catalogue indisponible'
                  : `${produits.length} articles · ${nbDispo} disponibles`}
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

        {!chargement && !erreur && affiches.length === 0 && (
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

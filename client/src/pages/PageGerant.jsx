import { useEffect, useState } from 'react';
import { getProduits, ajouterProduit, modifierProduit, supprimerProduit } from '../api.js';
import { CATEGORIES } from '../produits.js';
import LigneInventaire from '../components/LigneInventaire.jsx';
import { IconeAlerte, IconeCheck, IconePlus } from '../components/Icones.jsx';

const FORMULAIRE_VIDE = { nom: '', categorie: 'Tops', prix: '', description: '', image_url: '' };

export default function PageGerant() {
  const [produits, setProduits] = useState([]);
  const [form, setForm] = useState(FORMULAIRE_VIDE);
  const [erreur, setErreur] = useState('');
  const [message, setMessage] = useState('');
  const [dernierSupprime, setDernierSupprime] = useState(null);
  const [chargement, setChargement] = useState(true);
  const [horsLigne, setHorsLigne] = useState(false); // la liste n'a pas pu être chargée

  function charger() {
    getProduits()
      .then((liste) => {
        setProduits(liste);
        setHorsLigne(false);
      })
      .catch((e) => {
        setErreur(e.message);
        setHorsLigne(true);
      })
      .finally(() => setChargement(false));
  }

  useEffect(charger, []);

  // Met à jour un seul champ du formulaire, en gardant les autres
  function changer(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErreur('');
    setMessage('');
  }

  async function ajouter(e) {
    e.preventDefault();
    try {
      // On envoie le formulaire tel quel : c'est le serveur qui valide (400 si invalide)
      const prix = form.prix === '' ? NaN : Number(form.prix.replace(',', '.'));
      const nouveau = await ajouterProduit({
        nom: form.nom.trim(),
        categorie: form.categorie,
        prix,
        description: form.description.trim() || null,
        image_url: form.image_url.trim() || null,
        dispo: true,
      });
      setForm(FORMULAIRE_VIDE);
      setMessage(`« ${nouveau.nom} » est en ligne dans la Vue Client.`);
      charger();
    } catch (err) {
      setErreur(err.message);
    }
  }

  async function basculerDispo(produit) {
    try {
      await modifierProduit(produit.id, { dispo: !produit.dispo });
      setErreur('');
      charger();
    } catch (err) {
      setErreur(err.message);
    }
  }

  async function supprimer(produit) {
    try {
      await supprimerProduit(produit.id);
      setDernierSupprime(produit);
      setErreur('');
      charger();
    } catch (err) {
      setErreur(err.message);
    }
  }

  // "Annuler" : on recrée le produit supprimé (il aura un nouvel id)
  async function annulerSuppression() {
    const { nom, prix, categorie, description, image_url, dispo } = dernierSupprime;
    try {
      await ajouterProduit({ nom, prix: Number(prix), categorie, description, image_url, dispo });
      setDernierSupprime(null);
      charger();
    } catch (err) {
      setErreur(err.message);
    }
  }

  const nbDispo = produits.filter((p) => p.dispo).length;
  // pendant le chargement ou si l'API ne répond pas, on n'affiche pas de faux zéros
  const stat = (valeur) => (chargement ? '…' : horsLigne ? '–' : valeur);

  return (
    <section className="section manager" aria-labelledby="manager-titre">
      <div className="section-entete">
        <div>
          <p className="texte-doux">Back-office</p>
          <h1 id="manager-titre">Gestion du Stock</h1>
        </div>
        <dl className="stats">
          <div>
            <dt>Articles</dt>
            <dd>{stat(produits.length)}</dd>
          </div>
          <div>
            <dt>Disponibles</dt>
            <dd className="vert">{stat(nbDispo)}</dd>
          </div>
          <div>
            <dt>En rupture</dt>
            <dd>{stat(produits.length - nbDispo)}</dd>
          </div>
        </dl>
      </div>

      <div className="manager-colonnes">
        <form className="formulaire" onSubmit={ajouter} aria-labelledby="form-titre">
          <h2 id="form-titre">Ajouter un vêtement</h2>

          <div className="champ">
            <label htmlFor="f-nom">Nom du produit</label>
            <input
              id="f-nom"
              name="nom"
              placeholder="Ex. Short Running 2-en-1"
              value={form.nom}
              onChange={changer}
            />
          </div>

          <div className="champs-ligne">
            <div className="champ">
              <label htmlFor="f-categorie">Catégorie</label>
              <select id="f-categorie" name="categorie" value={form.categorie} onChange={changer}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="champ">
              <label htmlFor="f-prix">Prix (€)</label>
              <input
                id="f-prix"
                name="prix"
                inputMode="decimal"
                placeholder="49,95"
                value={form.prix}
                onChange={changer}
              />
            </div>
          </div>

          <div className="champ">
            <label htmlFor="f-description">Description</label>
            <textarea
              id="f-description"
              name="description"
              rows="3"
              placeholder="Matière, coupe, usage…"
              value={form.description}
              onChange={changer}
            />
          </div>

          <div className="champ">
            <label htmlFor="f-image">
              URL de l'image <span className="texte-doux">(optionnel)</span>
            </label>
            <input
              id="f-image"
              name="image_url"
              type="url"
              placeholder="https://…/visuel-produit.jpg"
              value={form.image_url}
              onChange={changer}
            />
          </div>

          {erreur && (
            <p className="erreur" role="alert">
              <IconeAlerte /> {erreur}
            </p>
          )}
          {message && (
            <p className="succes" role="status">
              <IconeCheck taille={18} /> {message}
            </p>
          )}

          <button type="submit" className="bouton bouton-noir">
            <IconePlus /> Ajouter au Catalogue
          </button>
        </form>

        <div className="inventaire">
          <div className="inventaire-entete">
            <h2>Inventaire</h2>
            <p className="texte-doux">Les changements s'appliquent immédiatement à la boutique.</p>
          </div>

          {dernierSupprime && (
            <div className="bandeau" role="status">
              <span>« {dernierSupprime.nom} » a été retiré du catalogue.</span>
              <button type="button" className="bouton-petit" onClick={annulerSuppression}>
                Annuler
              </button>
            </div>
          )}

          {!chargement && !horsLigne && produits.length === 0 && (
            <p className="texte-doux inventaire-vide">
              Le catalogue est vide. Ajoutez un premier article avec le formulaire.
            </p>
          )}

          <ul className="lignes">
            {produits.map((produit) => (
              <LigneInventaire
                key={produit.id}
                produit={produit}
                onBasculer={basculerDispo}
                onSupprimer={supprimer}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

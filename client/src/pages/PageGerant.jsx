import { useEffect, useState } from 'react';
import { getPlats, ajouterPlat, modifierPlat, supprimerPlat } from '../api.js';
import CartePlat from '../components/CartePlat.jsx';

const FORMULAIRE_VIDE = { nom: '', prix: '', categorie: '', image_url: '' };

export default function PageGerant() {
  const [plats, setPlats] = useState([]);
  const [form, setForm] = useState(FORMULAIRE_VIDE);
  const [erreur, setErreur] = useState('');

  function charger() {
    getPlats()
      .then(setPlats)
      .catch((e) => setErreur(e.message));
  }

  useEffect(charger, []);

  // Met à jour un seul champ du formulaire, en gardant les autres
  function changer(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function ajouter(e) {
    e.preventDefault();
    setErreur('');
    try {
      await ajouterPlat({ ...form, prix: Number(form.prix), dispo: true });
      setForm(FORMULAIRE_VIDE);
      charger();
    } catch (err) {
      setErreur(err.message);
    }
  }

  async function basculerDispo(plat) {
    try {
      await modifierPlat(plat.id, { dispo: !plat.dispo });
      charger();
    } catch (err) {
      setErreur(err.message);
    }
  }

  async function supprimer(plat) {
    if (!confirm(`Supprimer "${plat.nom}" ?`)) return;
    try {
      await supprimerPlat(plat.id);
      charger();
    } catch (err) {
      setErreur(err.message);
    }
  }

  return (
    <section>
      <h2>Espace gérant</h2>

      <form className="formulaire" onSubmit={ajouter}>
        <input name="nom" placeholder="Nom du plat" value={form.nom} onChange={changer} />
        <input
          name="prix"
          type="number"
          step="0.01"
          placeholder="Prix (€)"
          value={form.prix}
          onChange={changer}
        />
        <input
          name="categorie"
          placeholder="Catégorie (burger, dessert…)"
          value={form.categorie}
          onChange={changer}
        />
        <input
          name="image_url"
          placeholder="URL de l'image"
          value={form.image_url}
          onChange={changer}
        />
        <button type="submit">Ajouter</button>
      </form>

      {erreur && <p className="erreur">{erreur}</p>}

      <div className="grille">
        {plats.map((plat) => (
          <CartePlat key={plat.id} plat={plat}>
            <div className="actions">
              <button onClick={() => basculerDispo(plat)}>
                {plat.dispo ? 'Rendre indispo' : 'Rendre dispo'}
              </button>
              <button className="danger" onClick={() => supprimer(plat)}>
                Supprimer
              </button>
            </div>
          </CartePlat>
        ))}
      </div>
    </section>
  );
}

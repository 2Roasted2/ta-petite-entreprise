import express from 'express';
import cors from 'cors';
import { supabase } from './supabase.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const CATEGORIES = ['Tops', 'Leggings', 'Outerwear', 'Accessoires'];

// Vérifie le corps d'une requête POST / PUT.
// partiel = true pour un PUT : on ne vérifie que les champs envoyés.
function valider(produit, partiel = false) {
  if (!partiel || produit.nom !== undefined) {
    if (typeof produit.nom !== 'string' || produit.nom.trim() === '') {
      return 'Indiquez le nom du produit.';
    }
  }
  if (!partiel || produit.prix !== undefined) {
    if (typeof produit.prix !== 'number' || Number.isNaN(produit.prix) || produit.prix < 0) {
      return 'Indiquez un prix valide en euros.';
    }
  }
  if (produit.categorie !== undefined && !CATEGORIES.includes(produit.categorie)) {
    return 'Catégorie inconnue.';
  }
  if (produit.dispo !== undefined && typeof produit.dispo !== 'boolean') {
    return 'dispo doit être true ou false.';
  }
  return null;
}

// On ne garde que les colonnes de la table (évite d'envoyer n'importe quoi à Supabase)
function nettoyer({ nom, prix, categorie, description, image_url, dispo }) {
  const produit = { nom, prix, categorie, description, image_url, dispo };
  Object.keys(produit).forEach((cle) => produit[cle] === undefined && delete produit[cle]);
  return produit;
}

// GET /produits — lister (les plus récents en premier)
app.get('/produits', async (req, res) => {
  const { data, error } = await supabase
    .from('produits')
    .select('*')
    .order('id', { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.status(200).json(data);
});

// POST /produits — ajouter
app.post('/produits', async (req, res) => {
  const erreur = valider(req.body);
  if (erreur) return res.status(400).json({ error: erreur });

  const { data, error } = await supabase
    .from('produits')
    .insert(nettoyer(req.body))
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// PUT /produits/:id — modifier
app.put('/produits/:id', async (req, res) => {
  const erreur = valider(req.body, true);
  if (erreur) return res.status(400).json({ error: erreur });

  const { data, error } = await supabase
    .from('produits')
    .update(nettoyer(req.body))
    .eq('id', req.params.id)
    .select();
  if (error) return res.status(500).json({ error: error.message });
  if (data.length === 0) return res.status(404).json({ error: 'Produit introuvable' });
  res.status(200).json(data[0]);
});

// DELETE /produits/:id — supprimer
app.delete('/produits/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('produits')
    .delete()
    .eq('id', req.params.id)
    .select();
  if (error) return res.status(500).json({ error: error.message });
  if (data.length === 0) return res.status(404).json({ error: 'Produit introuvable' });
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`🛍️  API abibas sur http://localhost:${PORT}`);
});

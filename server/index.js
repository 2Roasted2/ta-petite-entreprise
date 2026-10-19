import express from 'express';
import cors from 'cors';
import { supabase } from './supabase.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const CATEGORIES = ['Tops', 'Leggings', 'Outerwear', 'Accessoires'];
const PRIX_MAX = 99999.99; // la colonne est en numeric(7, 2)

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
    if (produit.prix > PRIX_MAX) {
      return `Le prix ne peut pas dépasser ${PRIX_MAX} €.`;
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
  const produit = { nom: typeof nom === 'string' ? nom.trim() : nom, prix, categorie, description, image_url, dispo };
  Object.keys(produit).forEach((cle) => produit[cle] === undefined && delete produit[cle]);
  return produit;
}

// Sans "Content-Type: application/json", req.body est undefined : on part d'un objet vide
app.use((req, res, next) => {
  req.body ??= {};
  next();
});

// Un id qui n'est pas un nombre ne peut correspondre à aucun produit
app.param('id', (req, res, next, id) => {
  if (!/^\d+$/.test(id)) return res.status(404).json({ error: 'Produit introuvable' });
  next();
});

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

  const champs = nettoyer(req.body);
  if (Object.keys(champs).length === 0) {
    return res.status(400).json({ error: 'Aucun champ à modifier.' });
  }

  const { data, error } = await supabase
    .from('produits')
    .update(champs)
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

// Route inconnue : réponse JSON plutôt que la page HTML d'Express
app.use((req, res) => {
  res.status(404).json({ error: 'Route introuvable' });
});

// JSON mal formé (ou toute autre erreur) : réponse JSON propre
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Le corps de la requête doit être du JSON valide.' });
  }
  console.error(err);
  res.status(500).json({ error: 'Erreur interne du serveur.' });
});

app.listen(PORT, () => {
  console.log(`🛍️  API abibas sur http://localhost:${PORT}`);
});

import express from 'express';
import cors from 'cors';
import { supabase } from './supabase.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Vérifie le corps d'une requête POST / PUT.
// partiel = true pour un PUT : on ne vérifie que les champs envoyés.
function valider(plat, partiel = false) {
  if (!partiel || plat.nom !== undefined) {
    if (typeof plat.nom !== 'string' || plat.nom.trim() === '') {
      return 'Le nom est obligatoire';
    }
  }
  if (!partiel || plat.prix !== undefined) {
    if (typeof plat.prix !== 'number' || Number.isNaN(plat.prix) || plat.prix < 0) {
      return 'Le prix doit être un nombre positif';
    }
  }
  if (plat.dispo !== undefined && typeof plat.dispo !== 'boolean') {
    return 'dispo doit être true ou false';
  }
  return null;
}

// On ne garde que les colonnes de la table (évite d'envoyer n'importe quoi à Supabase)
function nettoyer({ nom, prix, categorie, image_url, dispo }) {
  const plat = { nom, prix, categorie, image_url, dispo };
  Object.keys(plat).forEach((cle) => plat[cle] === undefined && delete plat[cle]);
  return plat;
}

// GET /plats — lister
app.get('/plats', async (req, res) => {
  const { data, error } = await supabase.from('plats').select('*').order('id');
  if (error) return res.status(500).json({ error: error.message });
  res.status(200).json(data);
});

// POST /plats — ajouter
app.post('/plats', async (req, res) => {
  const erreur = valider(req.body);
  if (erreur) return res.status(400).json({ error: erreur });

  const { data, error } = await supabase
    .from('plats')
    .insert(nettoyer(req.body))
    .select()
    .single();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// PUT /plats/:id — modifier
app.put('/plats/:id', async (req, res) => {
  const erreur = valider(req.body, true);
  if (erreur) return res.status(400).json({ error: erreur });

  const { data, error } = await supabase
    .from('plats')
    .update(nettoyer(req.body))
    .eq('id', req.params.id)
    .select();
  if (error) return res.status(500).json({ error: error.message });
  if (data.length === 0) return res.status(404).json({ error: 'Plat introuvable' });
  res.status(200).json(data[0]);
});

// DELETE /plats/:id — supprimer
app.delete('/plats/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('plats')
    .delete()
    .eq('id', req.params.id)
    .select();
  if (error) return res.status(500).json({ error: error.message });
  if (data.length === 0) return res.status(404).json({ error: 'Plat introuvable' });
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`🍳 API food truck sur http://localhost:${PORT}`);
});

// Toutes les requêtes du front passent par NOTRE API Express.
// Le front ne parle jamais à Supabase directement.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

async function requete(chemin, options = {}) {
  let res;
  try {
    res = await fetch(API_URL + chemin, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    // fetch échoue seulement si le serveur ne répond pas du tout
    throw new Error("Impossible de joindre l'API : le serveur Express est-il lancé ?");
  }
  if (res.status === 204) return null;
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Erreur ${res.status}`);
  return data;
}

export const getProduits = () => requete('/produits');

export const ajouterProduit = (produit) =>
  requete('/produits', { method: 'POST', body: JSON.stringify(produit) });

export const modifierProduit = (id, champs) =>
  requete(`/produits/${id}`, { method: 'PUT', body: JSON.stringify(champs) });

export const supprimerProduit = (id) => requete(`/produits/${id}`, { method: 'DELETE' });

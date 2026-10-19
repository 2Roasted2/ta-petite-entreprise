// Toutes les requêtes du front passent par NOTRE API Express.
// Le front ne parle jamais à Supabase directement.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

async function requete(chemin, options = {}) {
  const res = await fetch(API_URL + chemin, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `Erreur ${res.status}`);
  return data;
}

export const getPlats = () => requete('/plats');

export const ajouterPlat = (plat) =>
  requete('/plats', { method: 'POST', body: JSON.stringify(plat) });

export const modifierPlat = (id, champs) =>
  requete(`/plats/${id}`, { method: 'PUT', body: JSON.stringify(champs) });

export const supprimerPlat = (id) => requete(`/plats/${id}`, { method: 'DELETE' });

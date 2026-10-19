# abibas — Boutique & Gestion du Stock

```
🪑 React (client/)  ──▶  🍳 Express (server/)  ──▶  🧊 Supabase
```

Le front appelle **uniquement** l'API Express. Seul le serveur connaît la clé Supabase.

## 1. Créer la table dans Supabase

1. Ouvre ton projet Supabase → **SQL Editor**
2. Colle le contenu de [`supabase.sql`](supabase.sql) → **Run**

Ça crée la table `produits` (nom, prix, categorie, description, image_url, et le booléen `dispo`) avec 10 articles de départ.

## 2. Lancer l'API

```bash
cd server
cp .env.example .env     # puis remplis SUPABASE_URL et SUPABASE_SECRET_KEY
npm install
npm run dev
```

L'API tourne sur http://localhost:3000.

| Route                  | Rôle      | Code attendu                       |
| ---------------------- | --------- | ---------------------------------- |
| `GET /produits`        | lister    | 200                                |
| `POST /produits`       | ajouter   | 201, ou 400 si nom vide / prix < 0 |
| `PUT /produits/:id`    | modifier  | 200, 400, ou 404                   |
| `DELETE /produits/:id` | supprimer | 204, ou 404                        |

Les erreurs sont toujours renvoyées en JSON (`{ "error": "..." }`) :

- **400** : nom vide, prix négatif ou > 99 999,99 €, catégorie inconnue, `dispo` qui n'est pas un booléen, PUT sans aucun champ à modifier, JSON mal formé
- **404** : produit inexistant, id qui n'est pas un nombre (`/produits/abc`), route inconnue

## 3. Lancer le front

Dans un **autre** terminal :

```bash
cd client
npm install
npm run dev
```

Ouvre http://localhost:5173.

- **Vue Client** : le catalogue en cartes (flex), filtre par catégorie, les articles en rupture en grisé, panier
- **Vue Manager** : statistiques du stock, formulaire d'ajout, interrupteur dispo / pas dispo, suppression avec « Annuler »

## Structure

```
server/
  index.js              les 4 routes + validation
  supabase.js           connexion Supabase (lit le .env)
client/src/
  api.js                tous les appels à l'API Express
  produits.js           catégories, tailles, format du prix
  App.jsx               en-tête, changement de vue, panier
  pages/                PageClient, PageGerant
  components/           CarteProduit, LigneInventaire, VisuelProduit, Icones
```

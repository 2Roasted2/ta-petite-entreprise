# 🍔 Food Truck — Ta petite entreprise

```
🪑 React (client/)  ──▶  🍳 Express (server/)  ──▶  🧊 Supabase
```

Le front appelle **uniquement** l'API Express. Seul le serveur connaît la clé Supabase.

## 1. Créer la table dans Supabase

1. Ouvre ton projet Supabase → **SQL Editor**
2. Colle le contenu de [`supabase.sql`](supabase.sql) → **Run**

Ça crée la table `plats` (6 colonnes, dont le booléen `dispo`) avec 11 plats de départ.

## 2. Lancer l'API

```bash
cd server
cp .env.example .env     # puis remplis SUPABASE_URL et SUPABASE_SECRET_KEY
npm install
npm run dev
```

L'API tourne sur http://localhost:3000.

| Route              | Rôle      | Code attendu                       |
| ------------------ | --------- | ---------------------------------- |
| `GET /plats`       | lister    | 200                                |
| `POST /plats`      | ajouter   | 201, ou 400 si nom vide / prix < 0 |
| `PUT /plats/:id`   | modifier  | 200, 400, ou 404                   |
| `DELETE /plats/:id`| supprimer | 204, ou 404                        |

## 3. Lancer le front

Dans un **autre** terminal :

```bash
cd client
npm install
npm run dev
```

Ouvre http://localhost:5173.

- **👀 La carte** : liste des plats en cartes, les indisponibles en grisé
- **🍳 Gérant** : formulaire d'ajout, bouton dispo / pas dispo, bouton supprimer

## Structure

```
server/
  index.js        les 4 routes + validation
  supabase.js     connexion Supabase (lit le .env)
client/src/
  api.js          tous les appels à l'API Express
  App.jsx         navigation entre les 2 pages
  pages/          PageClient, PageGerant
  components/     CartePlat
```

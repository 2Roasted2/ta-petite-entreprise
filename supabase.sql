-- À coller dans Supabase → SQL Editor → Run

-- Si tu avais créé l'ancienne table du food truck, tu peux la supprimer :
-- drop table if exists plats;

create table produits (
  id bigint generated always as identity primary key,
  nom text not null,
  prix numeric(7, 2) not null check (prix >= 0),
  categorie text not null default 'Tops'
    check (categorie in ('Tops', 'Leggings', 'Outerwear', 'Accessoires')),
  description text,
  image_url text,
  dispo boolean not null default true
);

-- Sans règle (policy), personne ne peut lire la table avec la clé publique.
-- Express utilise la clé secrète, qui passe outre : seul le serveur y accède.
alter table produits enable row level security;

-- Données de départ. Sans image, le front affiche l'icône de la catégorie.
-- Images : DummyJSON (https://dummyjson.com)
insert into produits (nom, prix, categorie, description, image_url, dispo) values
  ('T-Shirt Performance Seamless',  39.95, 'Tops',        'Maille sans coutures, évacuation rapide de la transpiration.', null, true),
  ('Legging Compression High-Waist', 59.95, 'Leggings',    'Taille haute gainante, tissu opaque à compression ciblée.',    null, true),
  ('Veste Coupe-vent Tech',         119.00, 'Outerwear',   'Déperlante et compressible, capuche ajustable.',               null, false),
  ('Gourde Inox Sport 750 ml',       29.95, 'Accessoires', 'Double paroi isotherme, 12 h froid, bouchon anti-fuite.',      null, true),
  ('Brassière Maintien Fort',        44.95, 'Tops',        'Dos nageur, maintien fort pour le running et le HIIT.',        null, true),
  ('T-Shirt Training Graphic',       24.99, 'Tops',        'Coton léger, coupe droite, imprimé poitrine.',                 'https://cdn.dummyjson.com/product-images/mens-shirts/gigabyte-aorus-men-tshirt/thumbnail.webp', true),
  ('Chemise Manches Courtes',        19.99, 'Tops',        'Tissu respirant pour l''après-séance.',                        'https://cdn.dummyjson.com/product-images/mens-shirts/man-short-sleeve-shirt/thumbnail.webp', false),
  ('Ballon de Basket',               14.99, 'Accessoires', 'Grip en relief, usage intérieur et extérieur.',                'https://cdn.dummyjson.com/product-images/sports-accessories/basketball/thumbnail.webp', true),
  ('Ballon de Football Américain',   19.99, 'Accessoires', 'Cuir synthétique, coutures renforcées.',                       'https://cdn.dummyjson.com/product-images/sports-accessories/american-football/thumbnail.webp', true),
  ('Casque de Cricket',              44.99, 'Accessoires', 'Coque rigide, grille de protection en acier.',                 'https://cdn.dummyjson.com/product-images/sports-accessories/cricket-helmet/thumbnail.webp', true);

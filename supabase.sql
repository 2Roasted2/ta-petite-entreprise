-- À coller dans Supabase → SQL Editor → Run

create table plats (
  id bigint generated always as identity primary key,
  nom text not null,
  prix numeric(6, 2) not null check (prix >= 0),
  categorie text,
  image_url text,
  dispo boolean not null default true
);

-- Données de départ (images : TheMealDB)
insert into plats (nom, prix, categorie, image_url, dispo) values
  ('Aussie Burger',              11.50, 'burger',   'https://www.themealdb.com/images/media/meals/44bzep1761848278.jpg', true),
  ('Burger poulet halloumi',     10.90, 'burger',   'https://www.themealdb.com/images/media/meals/vdwloy1713225718.jpg', true),
  ('Sandwich poulet croustillant', 9.50, 'sandwich', 'https://www.themealdb.com/images/media/meals/sbx7n71587673021.jpg', true),
  ('Kefta algérienne',            12.00, 'plat',     'https://www.themealdb.com/images/media/meals/8rfd4q1764112993.jpg', true),
  ('Asado',                      14.50, 'plat',     'https://www.themealdb.com/images/media/meals/kgfh3q1763075438.jpg', false),
  ('Arepa pabellón',              8.50, 'plat',     'https://www.themealdb.com/images/media/meals/13fg4j1764441982.jpg', true),
  ('Poulet curry bengali',       11.00, 'plat',     'https://www.themealdb.com/images/media/meals/9ya6o71780262651.jpg', true),
  ('Ayam percik',                10.50, 'plat',     'https://www.themealdb.com/images/media/meals/020z181619788503.jpg', false),
  ('Apam balik',                  4.50, 'dessert',  'https://www.themealdb.com/images/media/meals/adxcbq1619787919.jpg', true),
  ('Crumble pomme mûre',          5.00, 'dessert',  'https://www.themealdb.com/images/media/meals/xvsurr1511719182.jpg', true),
  ('Alfajores',                   3.50, 'dessert',  'https://www.themealdb.com/images/media/meals/a4kgf21763075288.jpg', true);

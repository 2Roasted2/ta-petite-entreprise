// Connexion à Supabase — ce fichier n'existe QUE côté serveur (la "cuisine").
// La clé secrète est lue depuis le .env, elle n'est jamais envoyée au front.
import 'dotenv/config';
import { createClient } from '@supabase/supabase-js';

const { SUPABASE_URL, SUPABASE_SECRET_KEY } = process.env;

if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
  console.error('❌ SUPABASE_URL ou SUPABASE_SECRET_KEY manquant dans server/.env');
  process.exit(1);
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY);

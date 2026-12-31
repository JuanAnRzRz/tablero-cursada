const SUPABASE_URL = 'https://midseqzwpvovodvvhyxa.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_fE40HVuhP5j7PMR0KxQrvQ_aqgJSSBj';

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

async function cargarMateriasDesdeSupabase() {
  const { data, error } = await supabaseClient
    .from('materia')
    .select('*');

  if (error) {
    throw error;
  }

  return data;
}
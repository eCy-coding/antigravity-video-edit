
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Fail gracefully if keys are missing (Hyper-Evolution safety)
const isConfigured = supabaseUrl && supabaseKey && supabaseUrl !== 'https://your-supabase-url.supabase.co';

export const supabase = isConfigured 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

export const checkMemoryConnection = async () => {
    if (!supabase) return { connected: false, error: 'Missing API Keys' };
    try {
        const { error } = await supabase.from('documents').select('count', { count: 'exact', head: true });
        if (error) throw error;
        return { connected: true };
    } catch (e) {
        return { connected: false, error: (e as any).message };
    }
};

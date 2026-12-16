import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const supabaseUrl = 'https://exfbidmqwitsyocuedov.supabase.co';
const supabaseAnonKey = 'sb_publishable_RwVmRxIWgjJVlI7UJsnCzA_tfPIctlY';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
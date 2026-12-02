
import { createClient } from '@supabase/supabase-js';

export const passwordResetSupabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
        auth: {
            storageKey: 'spendwise-password-reset',
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false,
        },
    },
);

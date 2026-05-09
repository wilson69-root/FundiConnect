import { useEffect } from 'react';
import { supabase } from '../lib/supabase';

/**
 * Picks up a Supabase access_token out of the URL hash (left there after
 * email verification or a magic-link redirect) and promotes it into a
 * session, then cleans the hash.
 */
export function useSupabaseUrlSession(): void {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || !hash.includes('access_token')) return;

    const params = new URLSearchParams(hash.replace('#', ''));
    const access_token = params.get('access_token');
    const refresh_token = params.get('refresh_token');

    if (access_token && refresh_token) {
      supabase.auth.setSession({ access_token, refresh_token });
      window.location.hash = '';
    }
  }, []);
}

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || 'https://your-project-ref.supabase.co';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || 'public-anon-key';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true
  }
});

export type UserProfile = {
  id: string;
  nickname: string;
  avatar: string;
  color: string;
  created_at: string;
};

export type GroupRecord = {
  id: string;
  name: string;
  venue_id: string;
  is_active: boolean;
  created_at: string;
};

export async function createAnonymousSession(nickname: string) {
  const result = await supabase.auth.signInAnonymously({ options: { data: { nickname } } });
  if (result.error || !result.data.user) return result;

  await supabase.from('users').upsert({
    id: result.data.user.id,
    anonymous_id: result.data.user.id,
    nickname
  });
  return result;
}

export async function fetchVenueMap(venueId: string) {
  return supabase.from('venues').select('*').eq('id', venueId).single();
}

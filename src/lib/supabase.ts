import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error(
    'Missing Supabase configuration. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY environment variables.'
  );
}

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

const MAX_NICKNAME_LENGTH = 30;
const NICKNAME_PATTERN = /^[\p{L}\p{N}\p{Emoji} _\-'.]+$/u;

function sanitizeNickname(raw: string): string {
  const trimmed = raw.trim().slice(0, MAX_NICKNAME_LENGTH);
  if (!trimmed || !NICKNAME_PATTERN.test(trimmed)) {
    throw new Error('Invalid nickname: must be 1-30 characters (letters, numbers, emoji, spaces, hyphens, apostrophes).');
  }
  return trimmed;
}

export async function createAnonymousSession(nickname: string) {
  const safeNickname = sanitizeNickname(nickname);
  const result = await supabase.auth.signInAnonymously({ options: { data: { nickname: safeNickname } } });
  if (result.error || !result.data.user) return result;

  await supabase.from('users').upsert({
    id: result.data.user.id,
    anonymous_id: result.data.user.id,
    nickname: safeNickname
  });
  return result;
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function fetchVenueMap(venueId: string) {
  if (!UUID_PATTERN.test(venueId)) {
    throw new Error('Invalid venue ID format.');
  }
  return supabase.from('venues').select('*').eq('id', venueId).single();
}

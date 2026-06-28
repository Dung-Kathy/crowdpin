import { supabase, createAnonymousSession, fetchVenueMap } from '../supabase';
import type { UserProfile, GroupRecord } from '../supabase';

jest.mock('@supabase/supabase-js', () => {
  const mockFrom = jest.fn();
  const mockAuth = {
    signInAnonymously: jest.fn(),
  };
  return {
    createClient: jest.fn(() => ({
      from: mockFrom,
      auth: mockAuth,
    })),
  };
});

describe('supabase module', () => {
  describe('supabase client', () => {
    it('exports a supabase client instance', () => {
      expect(supabase).toBeDefined();
      expect(supabase.from).toBeDefined();
      expect(supabase.auth).toBeDefined();
    });
  });

  describe('createAnonymousSession', () => {
    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('calls signInAnonymously with nickname in data', async () => {
      const mockUser = { id: 'anon-user-1' };
      (supabase.auth.signInAnonymously as jest.Mock).mockResolvedValue({
        data: { user: mockUser },
        error: null,
      });
      (supabase.from as jest.Mock).mockReturnValue({
        upsert: jest.fn().mockResolvedValue({ error: null }),
      });

      await createAnonymousSession('TestUser');

      expect(supabase.auth.signInAnonymously).toHaveBeenCalledWith({
        options: { data: { nickname: 'TestUser' } },
      });
    });

    it('upserts user record after successful sign-in', async () => {
      const mockUser = { id: 'anon-user-2' };
      const mockUpsert = jest.fn().mockResolvedValue({ error: null });
      (supabase.auth.signInAnonymously as jest.Mock).mockResolvedValue({
        data: { user: mockUser },
        error: null,
      });
      (supabase.from as jest.Mock).mockReturnValue({ upsert: mockUpsert });

      await createAnonymousSession('Mia');

      expect(supabase.from).toHaveBeenCalledWith('users');
      expect(mockUpsert).toHaveBeenCalledWith({
        id: 'anon-user-2',
        anonymous_id: 'anon-user-2',
        nickname: 'Mia',
      });
    });

    it('returns early when signInAnonymously fails', async () => {
      const error = { message: 'auth error' };
      (supabase.auth.signInAnonymously as jest.Mock).mockResolvedValue({
        data: { user: null },
        error,
      });

      const result = await createAnonymousSession('FailUser');

      expect(result.error).toEqual(error);
      expect(supabase.from).not.toHaveBeenCalled();
    });

    it('returns the auth result on success', async () => {
      const mockUser = { id: 'anon-user-3' };
      const authResult = { data: { user: mockUser }, error: null };
      (supabase.auth.signInAnonymously as jest.Mock).mockResolvedValue(authResult);
      (supabase.from as jest.Mock).mockReturnValue({
        upsert: jest.fn().mockResolvedValue({ error: null }),
      });

      const result = await createAnonymousSession('Noah');

      expect(result).toEqual(authResult);
    });
  });

  describe('fetchVenueMap', () => {
    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('queries the venues table with the given venueId', async () => {
      const mockSingle = jest.fn().mockResolvedValue({ data: { id: 'v1' }, error: null });
      const mockEq = jest.fn().mockReturnValue({ single: mockSingle });
      const mockSelect = jest.fn().mockReturnValue({ eq: mockEq });
      (supabase.from as jest.Mock).mockReturnValue({ select: mockSelect });

      await fetchVenueMap('venue-123');

      expect(supabase.from).toHaveBeenCalledWith('venues');
      expect(mockSelect).toHaveBeenCalledWith('*');
      expect(mockEq).toHaveBeenCalledWith('id', 'venue-123');
      expect(mockSingle).toHaveBeenCalled();
    });
  });

  describe('type exports', () => {
    it('UserProfile type has expected shape', () => {
      const profile: UserProfile = {
        id: '1',
        nickname: 'Test',
        avatar: '🎧',
        color: '#ff0000',
        created_at: '2024-01-01',
      };
      expect(profile.id).toBe('1');
    });

    it('GroupRecord type has expected shape', () => {
      const group: GroupRecord = {
        id: 'g1',
        name: 'Fosse Crew',
        venue_id: 'v1',
        is_active: true,
        created_at: '2024-01-01',
      };
      expect(group.is_active).toBe(true);
    });
  });
});

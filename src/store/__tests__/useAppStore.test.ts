import { useAppStore } from '../useAppStore';

beforeEach(() => {
  useAppStore.setState({
    userId: null,
    nickname: 'Crowd Rider',
    groupId: null,
    venueId: null,
    location: null,
    friends: [],
  });
});

describe('useAppStore', () => {
  it('has correct initial state', () => {
    const state = useAppStore.getState();
    expect(state.userId).toBeNull();
    expect(state.nickname).toBe('Crowd Rider');
    expect(state.groupId).toBeNull();
    expect(state.venueId).toBeNull();
    expect(state.location).toBeNull();
    expect(state.friends).toEqual([]);
  });

  describe('setUser', () => {
    it('sets userId and nickname', () => {
      useAppStore.getState().setUser('user-1', 'Mia');
      const state = useAppStore.getState();
      expect(state.userId).toBe('user-1');
      expect(state.nickname).toBe('Mia');
    });

    it('does not affect other state fields', () => {
      useAppStore.getState().setGroup('group-x', 'venue-y');
      useAppStore.getState().setUser('user-2', 'Noah');
      const state = useAppStore.getState();
      expect(state.groupId).toBe('group-x');
      expect(state.venueId).toBe('venue-y');
    });
  });

  describe('setGroup', () => {
    it('sets groupId and venueId', () => {
      useAppStore.getState().setGroup('group-abc', 'venue-123');
      const state = useAppStore.getState();
      expect(state.groupId).toBe('group-abc');
      expect(state.venueId).toBe('venue-123');
    });
  });

  describe('updateLocation', () => {
    it('sets the location object', () => {
      const loc = { lat: 48.8566, lng: 2.3522, heading: 90 };
      useAppStore.getState().updateLocation(loc);
      expect(useAppStore.getState().location).toEqual(loc);
    });

    it('overwrites a previous location', () => {
      useAppStore.getState().updateLocation({ lat: 0, lng: 0, heading: 0 });
      const next = { lat: 51.5074, lng: -0.1278, heading: 180 };
      useAppStore.getState().updateLocation(next);
      expect(useAppStore.getState().location).toEqual(next);
    });
  });

  describe('setFriends', () => {
    it('sets the friends array', () => {
      const friends = [
        { id: 'f1', nickname: 'Mia', distance: 12, direction: 'NW', avatar: '🎧', color: '#ff0000' },
        { id: 'f2', nickname: 'Noah', distance: 8, direction: 'E', avatar: '⚡', color: '#00ff00' },
      ];
      useAppStore.getState().setFriends(friends);
      expect(useAppStore.getState().friends).toEqual(friends);
      expect(useAppStore.getState().friends).toHaveLength(2);
    });

    it('replaces the previous friends list', () => {
      useAppStore.getState().setFriends([
        { id: 'f1', nickname: 'Mia', distance: 12, direction: 'NW', avatar: '🎧', color: '#ff0000' },
      ]);
      useAppStore.getState().setFriends([
        { id: 'f3', nickname: 'Lea', distance: 5, direction: 'S', avatar: '🪩', color: '#0000ff' },
      ]);
      const state = useAppStore.getState();
      expect(state.friends).toHaveLength(1);
      expect(state.friends[0].nickname).toBe('Lea');
    });

    it('can set an empty array', () => {
      useAppStore.getState().setFriends([
        { id: 'f1', nickname: 'Mia', distance: 12, direction: 'NW', avatar: '🎧', color: '#ff0000' },
      ]);
      useAppStore.getState().setFriends([]);
      expect(useAppStore.getState().friends).toEqual([]);
    });
  });
});

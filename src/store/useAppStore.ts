import { create } from 'zustand';

type Friend = {
  id: string;
  nickname: string;
  distance: number;
  direction: string;
  avatar: string;
  color: string;
};

type Location = {
  lat: number;
  lng: number;
  heading: number;
};

type AppState = {
  userId: string | null;
  nickname: string;
  groupId: string | null;
  venueId: string | null;
  location: Location | null;
  friends: Friend[];
  setGroup: (groupId: string, venueId: string) => void;
  setUser: (userId: string, nickname: string) => void;
  updateLocation: (location: Location) => void;
  setFriends: (friends: Friend[]) => void;
};

export const useAppStore = create<AppState>((set) => ({
  userId: null,
  nickname: 'Crowd Rider',
  groupId: null,
  venueId: null,
  location: null,
  friends: [],
  setGroup: (groupId, venueId) => set({ groupId, venueId }),
  setUser: (userId, nickname) => set({ userId, nickname }),
  updateLocation: (location) => set({ location }),
  setFriends: (friends) => set({ friends })
}));

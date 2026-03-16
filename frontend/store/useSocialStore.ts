import { create } from 'zustand';
import { User, FeedItem, TasteMatch } from '../types';
import { friends as mockFriends, feedItems as mockFeedItems, tasteMatches as mockTasteMatches } from '../data/mockData';

interface SocialStore {
  friends: User[];
  feed: FeedItem[];
  tasteMatches: TasteMatch[];
  setFriends: (friends: User[]) => void;
  setFeed: (items: FeedItem[]) => void;
  setTasteMatches: (matches: TasteMatch[]) => void;
  getFriendById: (id: string) => User | undefined;
  getCoursesInCommon: (friendId: string) => number[];
  getTasteMatchScore: (friendId: string) => number;
  addFriend: (friend: User) => void;
  removeFriend: (friendId: string) => void;
}

export const useSocialStore = create<SocialStore>((set, get) => ({
  friends: mockFriends,
  feed: mockFeedItems,
  tasteMatches: mockTasteMatches,
  
  setFriends: (friends) => set({ friends }),
  
  setFeed: (items) => set({ feed: items }),
  
  setTasteMatches: (matches) => set({ tasteMatches: matches }),
  
  getFriendById: (id) => {
    const { friends } = get();
    return friends.find((f) => f.id === id);
  },
  
  getCoursesInCommon: (friendId) => {
    const { tasteMatches } = get();
    const match = tasteMatches.find((m) => m.userId === friendId);
    return match?.coursesInCommon || [];
  },
  
  getTasteMatchScore: (friendId) => {
    const { tasteMatches } = get();
    const match = tasteMatches.find((m) => m.userId === friendId);
    return match?.compatibilityScore || 0;
  },
  
  addFriend: (friend) =>
    set((state) => {
      const exists = state.friends.some((f) => f.id === friend.id);
      if (exists) return state;
      return { friends: [...state.friends, friend] };
    }),
  
  removeFriend: (friendId) =>
    set((state) => ({
      friends: state.friends.filter((f) => f.id !== friendId),
    })),
}));

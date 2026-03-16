import { create } from 'zustand';
import { User, UserCourseEntry } from '../types';
import { currentUser as mockCurrentUser } from '../data/mockData';

interface UserStore {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  updateEntry: (courseId: number, entry: Partial<UserCourseEntry>) => void;
  reorderRankedList: (newOrder: number[]) => void;
  addToWantToPlay: (courseId: number) => void;
  removeEntry: (courseId: number) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  currentUser: mockCurrentUser,
  
  setCurrentUser: (user) => set({ currentUser: user }),
  
  updateEntry: (courseId, entryData) =>
    set((state) => {
      const existingIndex = state.currentUser.entries.findIndex(
        (e) => e.courseId === courseId
      );
      
      if (existingIndex >= 0) {
        const updatedEntries = [...state.currentUser.entries];
        updatedEntries[existingIndex] = {
          ...updatedEntries[existingIndex],
          ...entryData,
        };
        return {
          currentUser: {
            ...state.currentUser,
            entries: updatedEntries,
          },
        };
      } else {
        return {
          currentUser: {
            ...state.currentUser,
            entries: [
              ...state.currentUser.entries,
              {
                courseId,
                status: 'played',
                isPublic: true,
                ...entryData,
              },
            ],
          },
        };
      }
    }),
  
  reorderRankedList: (newOrder) =>
    set((state) => {
      const playedEntries = state.currentUser.entries.filter(
        (e) => e.status === 'played'
      );
      const otherEntries = state.currentUser.entries.filter(
        (e) => e.status !== 'played'
      );
      
      const reordered = newOrder.map((courseId) => {
        const entry = playedEntries.find((e) => e.courseId === courseId);
        return entry!;
      });
      
      return {
        currentUser: {
          ...state.currentUser,
          entries: [...reordered, ...otherEntries],
        },
      };
    }),
  
  addToWantToPlay: (courseId) =>
    set((state) => {
      const exists = state.currentUser.entries.some(
        (e) => e.courseId === courseId
      );
      
      if (exists) {
        return state;
      }
      
      return {
        currentUser: {
          ...state.currentUser,
          entries: [
            ...state.currentUser.entries,
            {
              courseId,
              status: 'want_to_play',
              isPublic: true,
            },
          ],
        },
      };
    }),
  
  removeEntry: (courseId) =>
    set((state) => ({
      currentUser: {
        ...state.currentUser,
        entries: state.currentUser.entries.filter((e) => e.courseId !== courseId),
      },
    })),
}));

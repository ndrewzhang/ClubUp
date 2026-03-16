import { create } from 'zustand';
import { GolfCourse } from '../types';

interface CourseStore {
  courses: Map<number, GolfCourse>;
  searchResults: GolfCourse[];
  recentSearches: string[];
  setCourse: (course: GolfCourse) => void;
  setCourses: (courses: GolfCourse[]) => void;
  getCourseById: (id: number) => GolfCourse | undefined;
  setSearchResults: (courses: GolfCourse[]) => void;
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
}

export const useCourseStore = create<CourseStore>((set, get) => ({
  courses: new Map(),
  searchResults: [],
  recentSearches: [],
  
  setCourse: (course) =>
    set((state) => {
      const newCourses = new Map(state.courses);
      newCourses.set(course.id, course);
      return { courses: newCourses };
    }),
  
  setCourses: (courses) =>
    set((state) => {
      const newCourses = new Map(state.courses);
      courses.forEach((course) => {
        newCourses.set(course.id, course);
      });
      return { courses: newCourses };
    }),
  
  getCourseById: (id) => {
    const { courses } = get();
    return courses.get(id);
  },
  
  setSearchResults: (courses) => set({ searchResults: courses }),
  
  addRecentSearch: (query) =>
    set((state) => {
      const filtered = state.recentSearches.filter((s) => s !== query);
      return {
        recentSearches: [query, ...filtered].slice(0, 10),
      };
    }),
  
  clearRecentSearches: () => set({ recentSearches: [] }),
}));

export type CourseStatus = 'played' | 'want_to_play' | 'dreaming_of';

export type CourseVibe =
  | 'bucket_list'
  | 'hidden_gem'
  | 'overrated'
  | 'worth_the_hype'
  | 'best_value'
  | 'walking_only'
  | 'best_greens'
  | 'underrated'
  | 'resort_vibes'
  | 'links_style';

export interface GolfCourse {
  id: number;
  club_name: string;
  course_name: string;
  location: {
    city: string;
    state: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  holes: number;
  par: number;
  rating: number;
  slope: number;
  image_url?: string;
  globalRating?: number;
  totalRatings?: number;
  priceRange?: '$' | '$$' | '$$$' | '$$$$';
}

export type GolfPersonality =
  | 'links_purist'
  | 'muni_hunter'
  | 'resort_chaser'
  | 'bucket_lister'
  | 'local_legend';

export interface UserCourseEntry {
  courseId: number;
  status: CourseStatus;
  userRating?: number;
  userRank?: number;
  conditionRating?: number;
  valueRating?: number;
  vibes?: CourseVibe[];
  note?: string;
  datePlayed?: string;
  isPublic: boolean;
}

export interface User {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  homeState: string;
  handicap: number;
  golfPersonality: GolfPersonality;
  totalCoursesPlayed: number;
  totalStatesPlayed: number;
  followersCount: number;
  followingCount: number;
  entries: UserCourseEntry[];
  friends: string[];
}

export interface FeedItem {
  id: string;
  userId: string;
  courseId: number;
  courseName: string;
  type: 'new_rating' | 'new_rank' | 'want_to_play' | 'milestone';
  timestamp: string;
  rating?: number;
  note?: string;
  vibes?: CourseVibe[];
  milestone?: string;
}

export interface TasteMatch {
  userId: string;
  compatibilityScore: number;
  coursesInCommon: number[];
  agreementCourses: number[];
  disagreementCourses: number[];
}

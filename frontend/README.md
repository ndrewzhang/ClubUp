# ClubUp - Golf Course Rating & Social Discovery App

ClubUp is a React Native mobile app built with Expo that lets users rate golf courses, discover new courses, and share their golfing experiences with friends.

## Features

- **Rate Courses**: Give courses detailed ratings (overall, condition, value) and add personal vibes tags
- **Social Feed**: See what friends are playing and their ratings
- **Discover Courses**: Browse courses by location or popularity
- **My List**: Organize courses you've played, want to play, or dream about
- **Player Profiles**: See friends' top courses and taste compatibility
- **Search**: Find courses and friends instantly
- **Taste Matching**: See compatibility scores with friends based on course ratings

## Tech Stack

- **React Native** with Expo SDK 54
- **TypeScript** for type safety
- **Expo Router** v6 for file-based routing
- **NativeWind** v4 for Tailwind CSS styling
- **Zustand** for state management
- **React Native Reanimated** for animations
- **React Native Gesture Handler** for drag interactions
- **@shopify/flash-list** for performant lists
- **Golf Course API** for real course data
- **Axios** for HTTP requests

## Project Structure

```
ClubUp/
├── app/                          # Screen files & routing
│   ├── (auth)/                   # Auth screens (login, onboarding)
│   ├── (tabs)/                   # Tab navigation & screens
│   ├── course/[id].tsx           # Course detail screen
│   ├── player/[id].tsx           # Player profile screen
│   └── rate/[courseId].tsx       # Rating flow
├── components/                   # Reusable React components
│   ├── ui/                       # Basic UI components
│   ├── course/                   # Course-specific components
│   ├── social/                   # Social interaction components
│   └── rating/                   # Rating flow components
├── store/                        # Zustand state management
│   ├── useUserStore.ts
│   ├── useCourseStore.ts
│   └── useSocialStore.ts
├── services/                     # API & external services
│   └── golfCourseApi.ts
├── types/index.ts                # TypeScript type definitions
├── constants/theme.ts            # Design system tokens
├── data/mockData.ts              # Mock data for demo
├── utils/helpers.ts              # Utility functions
└── README.md                      # This file
```

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Expo CLI (`npm install -g expo-cli`)
- A physical device or emulator to run the app

### Installation

1. **Clone the repository**
   ```bash
   git clone <repo-url>
   cd ClubUp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Then edit `.env` and add your Golf Course API key:
   ```
   EXPO_PUBLIC_GOLF_API_KEY=your_api_key_here
   ```
   
   To get an API key, visit https://api.golfcourseapi.com

4. **Start the app**
   ```bash
   npx expo start
   ```
   
   Then:
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Press `w` for web
   - Scan QR code with Expo Go app on your phone

## Architecture

### State Management (Zustand)

The app uses three main stores:

- **useUserStore**: Current user data, course entries, rankings
- **useCourseStore**: Course cache, search results, course details
- **useSocialStore**: Friends list, feed items, taste compatibility scores

### Type System

All data structures are defined in `types/index.ts` for type safety and consistency across the app.

### Design System

Colors and spacing tokens are centralized in `constants/theme.ts` for consistent branding:
- Deep forest green (#1B4332) primary color
- Gold (#C9A84C) for highlights and rank 1
- Cream (#FAF7F2) for backgrounds

## Key Features Implementation

### Course Rating Flow

Multi-step modal starting from any course detail page:
1. Overall rating (1.0-10.0)
2. Condition ratings (greens, fairways, pace)
3. Value rating
4. Vibe tags multi-select
5. Personal note
6. Ranking confirmation

### Social Feed

Real-time activity from friends showing:
- New course ratings
- Ranking changes
- Milestone achievements
- Want-to-play additions

### Taste Compatibility

Calculated based on:
- Courses in common
- Agreement on ratings
- Similar vibe preferences
- Displayed as percentage match (0-100%)

## Demo Data

The app includes comprehensive mock data:
- 1 current user (Tiger Wannabe, handicap 14)
- 6 friends with varied personalities and handicaps
- 20 feed items showing recent activity
- 6 taste compatibility scores
- 6 mock course entries

No authentication backend is required for the demo experience.

## API Integration

The Golf Course API integration is in `services/golfCourseApi.ts`:

```typescript
searchCourses(query)        // Search courses by name/location
getCourseById(id)           // Get detailed course info
getCoursesByLocation()      // Courses near coordinates
getTopRatedCourses(limit)   // Get top-rated courses
```

Results are cached in `useCourseStore` to minimize API calls.

## Styling

NativeWind v4 provides Tailwind-like styling in React Native:

```tsx
<View className="flex-1 bg-cream px-4 py-2">
  <Text className="text-green-primary font-bold text-lg">
    Hello
  </Text>
</View>
```

Custom theme colors are extended in `tailwind.config.js`.

## Component Guidelines

### UI Components
- **Button**: Primary/secondary/outline variants, sized for 44x44pt touch targets
- **Card**: Elevated containers with subtle shadows
- **Badge**: Labels with color variants
- **Avatar**: User profile pictures with initials fallback
- **StarRating**: Interactive 5-star rating

### Feature Components
- **CourseCard**: Displays course info with friend avatars
- **CourseRankItem**: Single ranked course in My List
- **FeedItem**: Activity card in social feed
- **TasteCompatibility**: Friend compatibility card
- **PostRoundSheet**: Multi-step rating modal

## Performance Optimization

- **FlashList**: Used for all scrolling lists (faster than FlatList)
- **Image fallbacks**: Uses placeholder images if API images fail
- **Store caching**: Courses cached in state to avoid repeat API calls
- **Debounced search**: 500ms debounce on search input

## Future Enhancements

- Real authentication with JWT
- Chat with friends
- Group round planning
- Course-specific handicap tracking
- Weather integration
- Tee time booking
- Advanced analytics dashboard
- Offline-first sync with backend
- Push notifications for friend activity

## Troubleshooting

### Build Errors
- Delete `node_modules` and `package-lock.json`, then `npm install`
- Clear Expo cache: `expo prebuild --clean`

### API Errors
- Verify `EXPO_PUBLIC_GOLF_API_KEY` is set and valid
- Check API quota limits
- Network requests may fail on physical device if VPN is active

### Type Errors
- Ensure all imports use the correct paths
- Check `types/index.ts` for updated type definitions

## License

MIT - Feel free to use this project as a template or reference

## Support

For bugs, feature requests, or questions, please open an issue on GitHub.

---

**Built with ❤️ using Expo and React Native**

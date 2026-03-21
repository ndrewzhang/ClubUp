import { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts } from '../../constants/theme';
import { CourseCard } from '../../components/course/CourseCard';
import { GolfCourse } from '../../types';

const MOCK_COURSES: GolfCourse[] = [
  {
    id: 329295,
    club_name: 'Pebble Beach Golf Links',
    course_name: 'Pebble Beach',
    location: { city: 'Pebble Beach', state: 'CA', country: 'USA', latitude: 36.5694, longitude: -121.9494 },
    holes: 18,
    par: 72,
    rating: 76.9,
    slope: 148,
    image_url: 'https://picsum.photos/seed/329295/400/300',
    globalRating: 9.5,
    totalRatings: 1200,
    priceRange: '$$$$',
  },
  {
    id: 329296,
    club_name: 'Old Head Golf Club',
    course_name: 'Old Head',
    location: { city: 'Kinsale', state: 'Cork', country: 'Ireland', latitude: 51.8392, longitude: -8.5273 },
    holes: 18,
    par: 72,
    rating: 74.5,
    slope: 138,
    image_url: 'https://picsum.photos/seed/329296/400/300',
    globalRating: 9.2,
    totalRatings: 890,
    priceRange: '$$$',
  },
  {
    id: 329297,
    club_name: 'Augusta National Golf Club',
    course_name: 'Augusta National',
    location: { city: 'Augusta', state: 'GA', country: 'USA', latitude: 33.5021, longitude: -82.0224 },
    holes: 18,
    par: 72,
    rating: 78.1,
    slope: 137,
    image_url: 'https://picsum.photos/seed/329297/400/300',
    globalRating: 9.8,
    totalRatings: 2800,
    priceRange: '$$$$',
  },
  {
    id: 329298,
    club_name: 'St Andrews Links',
    course_name: 'Old Course at St Andrews',
    location: { city: 'St Andrews', state: 'Fife', country: 'Scotland', latitude: 56.3398, longitude: -2.8019 },
    holes: 18,
    par: 72,
    rating: 73.1,
    slope: 132,
    image_url: 'https://picsum.photos/seed/329298/400/300',
    globalRating: 9.6,
    totalRatings: 3100,
    priceRange: '$$$',
  },
];

const FILTER_TAGS = ['Near Me', 'Top Rated', 'Links', 'Resort', 'Hidden Gems', 'Best Value', 'Walking'];

export default function DiscoverScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [view, setView] = useState<'list' | 'map'>('list');
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<string | null>(null);

  const filteredCourses = search
    ? MOCK_COURSES.filter(
        (c) =>
          c.course_name.toLowerCase().includes(search.toLowerCase()) ||
          c.location.city.toLowerCase().includes(search.toLowerCase())
      )
    : MOCK_COURSES;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Discover</Text>
        <View style={styles.viewToggle}>
          <TouchableOpacity
            onPress={() => setView('list')}
            style={[styles.toggleBtn, view === 'list' && styles.toggleBtnActive]}
          >
            <Ionicons name="list" size={16} color={view === 'list' ? colors.white : colors.gray.dark} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setView('map')}
            style={[styles.toggleBtn, view === 'map' && styles.toggleBtnActive]}
          >
            <Ionicons name="map" size={16} color={view === 'map' ? colors.white : colors.gray.dark} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={16} color={colors.gray.dark} />
          <TextInput
            placeholder="Courses, cities, states..."
            placeholderTextColor={colors.gray.mid}
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={16} color={colors.gray.dark} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter tags */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
        style={styles.filterScroll}
      >
        {FILTER_TAGS.map((tag) => (
          <TouchableOpacity
            key={tag}
            onPress={() => setActiveFilter(activeFilter === tag ? null : tag)}
            style={[styles.filterTag, activeFilter === tag && styles.filterTagActive]}
          >
            <Text style={[styles.filterTagText, activeFilter === tag && styles.filterTagTextActive]}>
              {tag}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Course count */}
      <View style={styles.resultsBar}>
        <Text style={styles.resultsText}>
          {filteredCourses.length} courses
        </Text>
      </View>

      {view === 'list' && (
        <FlatList
          data={filteredCourses}
          renderItem={({ item }) => (
            <CourseCard
              course={item}
              onPress={() => router.push(`/course/${item.id}`)}
            />
          )}
          keyExtractor={(item) => item.id.toString()}

          contentContainerStyle={{ paddingVertical: 4, paddingBottom: 24 }}
        />
      )}

      {view === 'map' && (
        <View style={styles.mapPlaceholder}>
          <View style={styles.mapIcon}>
            <Ionicons name="map-outline" size={40} color={colors.green.primary} />
          </View>
          <Text style={styles.mapTitle}>Map Coming Soon</Text>
          <Text style={styles.mapSubtitle}>We're building an interactive course map</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.charcoal,
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: colors.gray.lighter,
    borderRadius: 8,
    padding: 2,
    gap: 2,
  },
  toggleBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  toggleBtnActive: {
    backgroundColor: colors.green.primary,
  },
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray.lighter,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.charcoal,
  },
  filterScroll: {
    maxHeight: 48,
  },
  filterRow: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    gap: 8,
  },
  filterTag: {
    backgroundColor: colors.gray.lighter,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  filterTagActive: {
    backgroundColor: colors.green.muted,
    borderColor: colors.green.primary,
  },
  filterTagText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.gray.dark,
  },
  filterTagTextActive: {
    color: colors.green.primary,
    fontWeight: '600',
  },
  resultsBar: {
    paddingHorizontal: 20,
    paddingBottom: 6,
  },
  resultsText: {
    fontSize: 12,
    color: colors.gray.dark,
    fontWeight: '500',
  },
  mapPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  mapIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.green.muted,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  mapTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.charcoal,
  },
  mapSubtitle: {
    fontSize: 14,
    color: colors.gray.dark,
    textAlign: 'center',
  },
});

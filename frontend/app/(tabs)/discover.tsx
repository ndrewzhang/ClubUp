import { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FlashList } from '@shopify/flash-list';
import { colors } from '../../constants/theme';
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
];

export default function DiscoverScreen() {
  const router = useRouter();
  const [view, setView] = useState<'map' | 'list'>('list');
  const [search, setSearch] = useState('');

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <View style={{ paddingHorizontal: 16, paddingVertical: 12, gap: 12 }}>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity
            onPress={() => setView('map')}
            style={{
              flex: 1,
              paddingVertical: 8,
              backgroundColor: view === 'map' ? colors.green.primary : colors.white,
              borderRadius: 8,
              alignItems: 'center',
              borderWidth: view === 'map' ? 0 : 1,
              borderColor: colors.gray.light,
            }}
          >
            <Text style={{ color: view === 'map' ? colors.white : colors.charcoal, fontWeight: '600' }}>
              Map
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setView('list')}
            style={{
              flex: 1,
              paddingVertical: 8,
              backgroundColor: view === 'list' ? colors.green.primary : colors.white,
              borderRadius: 8,
              alignItems: 'center',
              borderWidth: view === 'list' ? 0 : 1,
              borderColor: colors.gray.light,
            }}
          >
            <Text style={{ color: view === 'list' ? colors.white : colors.charcoal, fontWeight: '600' }}>
              List
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: colors.white, borderRadius: 8, paddingHorizontal: 12 }}>
          <Ionicons name="search" size={20} color={colors.gray.dark} />
          <TextInput
            placeholder="Search courses..."
            value={search}
            onChangeText={setSearch}
            style={{ flex: 1, paddingVertical: 12, paddingLeft: 8, fontSize: 14 }}
          />
        </View>
      </View>

      {view === 'list' && (
        <FlashList
          data={MOCK_COURSES}
          renderItem={({ item }) => (
            <CourseCard
              course={item}
              onPress={() => router.push(`/course/${item.id}`)}
            />
          )}
          keyExtractor={(item) => item.id.toString()}
          estimatedItemSize={300}
          contentContainerStyle={{ paddingHorizontal: 0 }}
        />
      )}

      {view === 'map' && (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Ionicons name="map" size={64} color={colors.gray.light} />
          <Text style={{ fontSize: 14, color: colors.gray.dark, marginTop: 12 }}>
            Map view coming soon
          </Text>
        </View>
      )}
    </View>
  );
}

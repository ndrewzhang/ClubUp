import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api } from '../../lib/api';
import { PostRoundSheet } from '../../components/rating/PostRoundSheet';
import { colors } from '../../constants/theme';
import { CourseVibe } from '../../types';

interface Course {
  id: string;
  club_name: string;
  city: string;
  state: string;
  num_holes: number;
  par: number;
}

export default function RateScreen() {
  const { courseId } = useLocalSearchParams<{ courseId: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const needsCourseSearch = !courseId || courseId === 'new';

  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Course[]>([]);
  const [searching, setSearching] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // If courseId provided, fetch course details
  useEffect(() => {
    if (!needsCourseSearch) {
      api.get(`/api/courses/${courseId}`)
        .then((res) => setSelectedCourse(res.data))
        .catch(() => {}); // fall through to search if fetch fails
    }
  }, [courseId]);

  // Debounced course search
  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await api.get('/api/courses/search', { params: { q: query } });
        setResults(res.data.courses ?? []);
      } catch {
        setResults([]);
      } finally {
        setSearching(false);
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = async (data: {
    rating: number;
    conditionRating: number;
    valueRating: number;
    vibes: CourseVibe[];
    note: string;
  }) => {
    if (!selectedCourse) return;
    setSubmitting(true);
    try {
      await api.post('/api/entries', {
        course_id: selectedCourse.id,
        course_name: selectedCourse.club_name,
        course_location: `${selectedCourse.city}, ${selectedCourse.state}`,
        rating: data.rating,
        notes: data.note || undefined,
        vibes: data.vibes,
        played_at: new Date().toISOString().split('T')[0],
      });
      router.back();
    } catch (err: any) {
      const message = err.response?.data?.error ?? err.message;
      Alert.alert('Error', message);
    } finally {
      setSubmitting(false);
    }
  };

  // Course selected — show rating form
  if (selectedCourse) {
    if (submitting) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color={colors.green.primary} />
          <Text style={{ marginTop: 12, color: colors.gray.dark }}>Saving...</Text>
        </View>
      );
    }
    return (
      <PostRoundSheet
        courseName={selectedCourse.club_name}
        onSubmit={handleSubmit}
        onClose={() => router.back()}
      />
    );
  }

  // Course search phase
  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <Ionicons name="close" size={20} color={colors.charcoal} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Course</Text>
        <View style={{ width: 36 }} />
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={17} color={colors.gray.dark} />
          <TextInput
            placeholder="Search by course or club name..."
            placeholderTextColor={colors.gray.mid}
            value={query}
            onChangeText={setQuery}
            style={styles.searchInput}
            autoFocus
            autoCapitalize="none"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={17} color={colors.gray.dark} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {searching && <ActivityIndicator style={{ marginTop: 40 }} color={colors.green.primary} />}

      {!searching && (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.courseRow} onPress={() => setSelectedCourse(item)}>
              <View style={styles.courseInfo}>
                <Text style={styles.courseName}>{item.club_name}</Text>
                <Text style={styles.courseMeta}>
                  {item.city}, {item.state} · {item.num_holes} holes · Par {item.par}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.gray.mid} />
            </TouchableOpacity>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            query ? null : (
              <View style={styles.empty}>
                <Text style={styles.emptyIcon}>⛳</Text>
                <Text style={styles.emptyTitle}>Find your course</Text>
                <Text style={styles.emptySubtitle}>Search by name, city, or club</Text>
              </View>
            )
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gray.lighter,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: { flex: 1, textAlign: 'center', fontSize: 16, fontWeight: '700', color: colors.charcoal },
  searchContainer: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 4 },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray.lighter,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 15, color: colors.charcoal },
  courseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  courseInfo: { flex: 1 },
  courseName: { fontSize: 15, fontWeight: '600', color: colors.charcoal, marginBottom: 3 },
  courseMeta: { fontSize: 12, color: colors.gray.dark },
  separator: { height: 1, backgroundColor: colors.gray.light, marginLeft: 20 },
  empty: { alignItems: 'center', paddingVertical: 80, paddingHorizontal: 32, gap: 6 },
  emptyIcon: { fontSize: 44, marginBottom: 6 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.charcoal },
  emptySubtitle: { fontSize: 14, color: colors.gray.dark, textAlign: 'center' },
});

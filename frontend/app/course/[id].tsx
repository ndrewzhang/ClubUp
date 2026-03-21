import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { api } from '../../lib/api';
import { VibeTag } from '../../components/ui/VibeTag';
import { Avatar } from '../../components/ui/Avatar';
import { colors, fonts } from '../../constants/theme';

interface Course {
  id: string;
  club_name: string;
  city: string;
  state: string;
  num_holes: number;
  par: number;
  year_built?: number;
  designers?: string[];
  avg_rating?: number;
  ratings_count?: number;
}

interface Entry {
  id: string;
  user_id: string;
  rating: number;
  notes?: string;
  vibes: string[];
  user?: {
    id: string;
    username: string;
    display_name?: string;
    avatar_url?: string;
  };
}

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [course, setCourse] = useState<Course | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const [courseRes, entriesRes] = await Promise.all([
          api.get(`/api/courses/${id}`),
          api.get(`/api/courses/${id}/entries`),
        ]);
        setCourse(courseRes.data);
        setEntries(entriesRes.data.entries ?? []);
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  // Aggregate vibes from all entries
  const vibeCounts: Record<string, number> = {};
  entries.forEach((e) => e.vibes?.forEach((v) => { vibeCounts[v] = (vibeCounts[v] ?? 0) + 1; }));
  const topVibes = Object.entries(vibeCounts).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([v]) => v);

  const topReview = entries.find((e) => e.notes);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.white }}>
        <ActivityIndicator color={colors.green.primary} />
      </View>
    );
  }

  if (!course) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.white }}>
        <Text style={{ color: colors.gray.dark }}>Course not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 16 }}>
          <Text style={{ color: colors.green.primary, fontWeight: '600' }}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero placeholder */}
      <View style={styles.heroPlaceholder}>
        <Text style={styles.heroEmoji}>⛳</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.titleBlock}>
          <Text style={styles.courseName}>{course.club_name}</Text>
          <Text style={styles.courseLocation}>
            <Ionicons name="location-outline" size={12} color={colors.gray.dark} />
            {'  '}{course.city}, {course.state} · Par {course.par} · {course.num_holes} holes
          </Text>
          {course.designers && course.designers.length > 0 && (
            <Text style={styles.designer}>Designed by {course.designers.join(', ')}</Text>
          )}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{course.par}</Text>
            <Text style={styles.statLabel}>Par</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>{course.num_holes}</Text>
            <Text style={styles.statLabel}>Holes</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={[styles.statValue, course.avg_rating ? styles.statValueGold : {}]}>
              {course.avg_rating != null ? course.avg_rating.toFixed(1) : '—'}
            </Text>
            <Text style={styles.statLabel}>
              ClubUp Rating{course.ratings_count ? ` (${course.ratings_count})` : ''}
            </Text>
          </View>
        </View>

        {topVibes.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Vibes</Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 }}>
              {topVibes.map((vibe) => <VibeTag key={vibe} vibe={vibe} />)}
            </View>
          </View>
        )}

        {entries.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Recent Ratings</Text>
            {entries.slice(0, 5).map((entry) => (
              <View key={entry.id} style={styles.entryRow}>
                <Avatar uri={entry.user?.avatar_url} size="sm" />
                <Text style={styles.entryUsername}>
                  {entry.user?.display_name ?? entry.user?.username ?? 'Golfer'}
                </Text>
                <View style={styles.entryRating}>
                  <Text style={styles.entryRatingText}>{entry.rating.toFixed(1)}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {topReview && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Top Review</Text>
            <Text style={styles.reviewText}>"{topReview.notes}"</Text>
            <Text style={styles.reviewAuthor}>
              — {topReview.user?.display_name ?? topReview.user?.username ?? 'Golfer'}
            </Text>
          </View>
        )}

        <TouchableOpacity
          onPress={() => router.push(`/rate/${course.id}`)}
          style={styles.ctaBtn}
        >
          <Ionicons name="golf" size={18} color={colors.white} />
          <Text style={styles.ctaBtnText}>I've Played This</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  heroPlaceholder: {
    width: '100%',
    height: 200,
    backgroundColor: colors.green.muted,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroEmoji: { fontSize: 64 },
  content: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 40 },
  titleBlock: { marginBottom: 20 },
  courseName: { fontSize: 24, fontWeight: '700', fontFamily: fonts.serif, color: colors.charcoal, marginBottom: 4 },
  courseLocation: { fontSize: 13, color: colors.gray.dark, marginBottom: 4 },
  designer: { fontSize: 12, color: colors.gray.dark, marginTop: 2 },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray.light,
    borderRadius: 14,
    paddingVertical: 16,
    marginBottom: 24,
  },
  stat: { flex: 1, alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '700', fontFamily: fonts.serif, color: colors.charcoal, lineHeight: 24 },
  statValueGold: { color: colors.gold },
  statLabel: { fontSize: 11, color: colors.gray.dark, marginTop: 3, textAlign: 'center' },
  statDivider: { width: 1, height: 32, backgroundColor: colors.gray.light },
  section: { marginBottom: 24, paddingBottom: 24, borderBottomWidth: 1, borderBottomColor: colors.gray.light },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.charcoal, marginBottom: 12 },
  entryRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  entryUsername: { flex: 1, fontSize: 14, color: colors.charcoal, fontWeight: '500' },
  entryRating: { backgroundColor: colors.green.primary, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  entryRatingText: { fontSize: 13, fontWeight: '700', fontFamily: fonts.serif, color: colors.white },
  reviewText: { fontSize: 15, fontStyle: 'italic', color: colors.charcoal, lineHeight: 22, marginBottom: 6 },
  reviewAuthor: { fontSize: 12, color: colors.gray.dark },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.green.primary,
    paddingVertical: 16,
    borderRadius: 14,
    marginTop: 4,
  },
  ctaBtnText: { fontSize: 16, fontWeight: '700', color: colors.white },
});

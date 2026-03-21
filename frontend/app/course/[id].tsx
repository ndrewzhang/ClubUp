import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/ui/Button';
import { ConditionBadge } from '../../components/course/ConditionBadge';
import { VibeTag } from '../../components/ui/VibeTag';
import { Avatar } from '../../components/ui/Avatar';
import { colors, fonts } from '../../constants/theme';
import { getCourseImageUrl } from '../../utils/helpers';

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const courseId = parseInt(id as string) || 1;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Hero image */}
      <Image
        source={{ uri: getCourseImageUrl(courseId) }}
        style={styles.heroImage}
        resizeMode="cover"
      />

      <View style={styles.content}>
        {/* Title block */}
        <View style={styles.titleBlock}>
          <Text style={styles.courseName}>Pebble Beach Golf Links</Text>
          <Text style={styles.courseLocation}>
            <Ionicons name="location-outline" size={12} color={colors.gray.dark} />
            {'  '}Pebble Beach, CA · Par 72
          </Text>
        </View>

        {/* Rating stats row */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>76.9</Text>
            <Text style={styles.statLabel}>Course Rating</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={styles.statValue}>148</Text>
            <Text style={styles.statLabel}>Slope</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.stat}>
            <Text style={[styles.statValue, styles.statValueGold]}>9.5</Text>
            <Text style={styles.statLabel}>ClubUp Rating</Text>
          </View>
        </View>

        {/* Conditions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Conditions</Text>
          <ConditionBadge label="Greens" rating={9.2} />
          <ConditionBadge label="Fairways" rating={8.8} />
          <ConditionBadge label="Pace of Play" rating={7.5} />
        </View>

        {/* Vibes */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vibes</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 }}>
            {['bucket_list', 'worth_the_hype', 'best_greens'].map((vibe) => (
              <VibeTag key={vibe} vibe={vibe} />
            ))}
          </View>
        </View>

        {/* Friends who've played */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Friends Who've Played</Text>
          <View style={{ flexDirection: 'row', gap: 16, marginTop: 8 }}>
            {[1, 2, 3].map((idx) => (
              <View key={idx} style={{ alignItems: 'center', gap: 6 }}>
                <Avatar size="md" initials={`F${idx}`} />
                <Text style={styles.friendRating}>9.2</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Review */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Top Review</Text>
          <Text style={styles.reviewText}>
            "Outstanding layout and conditioning. Pure golf."
          </Text>
          <Text style={styles.reviewAuthor}>— Tiger Wannabe</Text>
        </View>

        {/* CTA */}
        <TouchableOpacity
          onPress={() => router.push(`/rate/${courseId}`)}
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
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  heroImage: {
    width: '100%',
    height: 280,
    backgroundColor: colors.gray.lighter,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  titleBlock: {
    marginBottom: 20,
  },
  courseName: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.charcoal,
    marginBottom: 4,
  },
  courseLocation: {
    fontSize: 13,
    color: colors.gray.dark,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray.light,
    borderRadius: 14,
    paddingVertical: 16,
    marginBottom: 24,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.charcoal,
    lineHeight: 24,
  },
  statValueGold: {
    color: colors.gold,
  },
  statLabel: {
    fontSize: 11,
    color: colors.gray.dark,
    marginTop: 3,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: colors.gray.light,
  },
  section: {
    marginBottom: 24,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.charcoal,
    marginBottom: 12,
  },
  friendRating: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.green.primary,
  },
  reviewText: {
    fontSize: 15,
    fontStyle: 'italic',
    color: colors.charcoal,
    lineHeight: 22,
    marginBottom: 6,
  },
  reviewAuthor: {
    fontSize: 12,
    color: colors.gray.dark,
  },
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
  ctaBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
  },
});

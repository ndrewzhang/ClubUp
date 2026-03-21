import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSocialStore } from '../../store/useSocialStore';
import { Avatar } from '../../components/ui/Avatar';
import { CourseRankItem } from '../../components/course/CourseRankItem';
import { colors, fonts } from '../../constants/theme';
import { getPersonalityIcon } from '../../utils/helpers';

export default function PlayerProfileScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { getFriendById, getCoursesInCommon, getTasteMatchScore } = useSocialStore();
  const friend = getFriendById(id as string);
  const compatibilityScore = getTasteMatchScore(id as string);
  const coursesInCommon = getCoursesInCommon(id as string);

  if (!friend) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>Friend not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const playedEntries = friend.entries.filter((e) => e.status === 'played').slice(0, 5);

  const getCompatLabel = (score: number) => {
    if (score >= 85) return 'Twin Taste';
    if (score >= 75) return 'Great Match';
    if (score >= 60) return 'Similar Taste';
    return 'Different Taste';
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile header */}
      <View style={styles.profileSection}>
        <Avatar uri={friend.avatarUrl} size="xl" />
        <Text style={styles.displayName}>{friend.displayName}</Text>
        <Text style={styles.username}>@{friend.username}</Text>
        {friend.bio && <Text style={styles.bio}>{friend.bio}</Text>}
        <View style={styles.badges}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>HC {friend.handicap}</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {getPersonalityIcon(friend.golfPersonality)} {friend.homeState}
            </Text>
          </View>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{friend.totalCoursesPlayed}</Text>
          <Text style={styles.statLabel}>Courses</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNum}>{friend.handicap}</Text>
          <Text style={styles.statLabel}>Handicap</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNum}>{friend.totalStatesPlayed}</Text>
          <Text style={styles.statLabel}>States</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNum}>{friend.followersCount}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
      </View>

      {/* Taste compatibility */}
      <View style={styles.compatSection}>
        <Text style={styles.sectionTitle}>Taste Compatibility</Text>
        <View style={styles.compatCard}>
          <Text style={styles.compatScore}>{compatibilityScore}%</Text>
          <View>
            <Text style={styles.compatLabel}>{getCompatLabel(compatibilityScore)}</Text>
            <Text style={styles.compatSub}>{coursesInCommon.length} courses in common</Text>
          </View>
        </View>
      </View>

      {/* Top ranked courses */}
      {playedEntries.length > 0 && (
        <View style={styles.rankSection}>
          <Text style={[styles.sectionTitle, { paddingHorizontal: 20 }]}>
            Top Ranked Courses
          </Text>
          {playedEntries.map((entry, idx) => (
            <CourseRankItem
              key={entry.courseId}
              rank={idx + 1}
              courseName={`Course ${entry.courseId}`}
              rating={entry.userRating ?? 7.5}
              vibes={entry.vibes ?? []}
            />
          ))}
        </View>
      )}

      {/* Action button */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionBtn}>
          <Ionicons name="golf-outline" size={18} color={colors.white} />
          <Text style={styles.actionBtnText}>Plan a Round</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn}>
          <Ionicons name="person-add-outline" size={18} color={colors.green.primary} />
        </TouchableOpacity>
      </View>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    backgroundColor: colors.white,
  },
  notFoundText: {
    fontSize: 16,
    color: colors.gray.dark,
  },
  backBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: colors.green.primary,
    borderRadius: 10,
  },
  backBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  displayName: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.charcoal,
    marginTop: 14,
    marginBottom: 3,
  },
  username: {
    fontSize: 13,
    color: colors.gray.dark,
    marginBottom: 8,
  },
  bio: {
    fontSize: 13,
    color: colors.charcoal,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: 12,
  },
  badges: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    backgroundColor: colors.green.muted,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.green.primary,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statNum: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.charcoal,
  },
  statLabel: {
    fontSize: 11,
    color: colors.gray.dark,
    marginTop: 3,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.gray.light,
  },
  compatSection: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.charcoal,
    marginBottom: 14,
  },
  compatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: colors.green.muted,
    borderRadius: 14,
    padding: 16,
  },
  compatScore: {
    fontSize: 36,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.green.primary,
  },
  compatLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.green.primary,
    marginBottom: 2,
  },
  compatSub: {
    fontSize: 12,
    color: colors.green.light,
  },
  rankSection: {
    paddingTop: 20,
    paddingBottom: 4,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  actionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.green.primary,
    paddingVertical: 14,
    borderRadius: 12,
  },
  actionBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.white,
  },
  secondaryBtn: {
    width: 50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.green.primary,
    borderRadius: 12,
  },
});

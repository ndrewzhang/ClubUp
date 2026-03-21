import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUserStore } from '../../store/useUserStore';
import { useSocialStore } from '../../store/useSocialStore';
import { Avatar } from '../../components/ui/Avatar';
import { TasteCompatibility } from '../../components/social/TasteCompatibility';
import { CourseRankItem } from '../../components/course/CourseRankItem';
import { colors, fonts } from '../../constants/theme';
import { getPersonalityIcon } from '../../utils/helpers';

const PERSONALITY_LABELS: Record<string, string> = {
  links_purist: 'Links Purist',
  muni_hunter: 'Muni Hunter',
  resort_chaser: 'Resort Chaser',
  bucket_lister: 'Bucket Lister',
  local_legend: 'Local Legend',
};

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const { currentUser } = useUserStore();
  const { friends, getTasteMatchScore } = useSocialStore();
  const playedEntries = currentUser.entries.filter((e) => e.status === 'played').slice(0, 5);

  return (
    <ScrollView
      style={[styles.container, { paddingTop: insets.top }]}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity style={styles.settingsBtn}>
          <Ionicons name="settings-outline" size={20} color={colors.charcoal} />
        </TouchableOpacity>
      </View>

      {/* Profile info */}
      <View style={styles.profileSection}>
        <Avatar uri={currentUser.avatarUrl} size="xl" />
        <View style={styles.profileInfo}>
          <Text style={styles.displayName}>{currentUser.displayName}</Text>
          <Text style={styles.username}>@{currentUser.username}</Text>
          {currentUser.bio && (
            <Text style={styles.bio}>{currentUser.bio}</Text>
          )}
          <View style={styles.badges}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>HC {currentUser.handicap}</Text>
            </View>
            <View style={[styles.badge, styles.badgeGold]}>
              <Text style={styles.badgeTextGold}>
                {getPersonalityIcon(currentUser.golfPersonality)}{' '}
                {PERSONALITY_LABELS[currentUser.golfPersonality] || 'Golfer'}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{currentUser.totalCoursesPlayed}</Text>
          <Text style={styles.statLabel}>Courses</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNum}>{currentUser.totalStatesPlayed}</Text>
          <Text style={styles.statLabel}>States</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNum}>{currentUser.followersCount}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNum}>{currentUser.followingCount}</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
      </View>

      {/* Taste compatibility */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Taste Compatibility</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 4 }}
        >
          {friends.map((friend) => (
            <TasteCompatibility
              key={friend.id}
              friend={friend}
              tasteMatch={{
                userId: friend.id,
                compatibilityScore: getTasteMatchScore(friend.id),
                coursesInCommon: [],
                agreementCourses: [],
                disagreementCourses: [],
              }}
              onPress={() => {}}
            />
          ))}
        </ScrollView>
      </View>

      {/* Top courses */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Courses</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>View all</Text>
          </TouchableOpacity>
        </View>
        <View>
          {playedEntries.map((entry, idx) => (
            <CourseRankItem
              key={entry.courseId}
              rank={idx + 1}
              courseName={`Pebble Beach #${idx + 1}`}
              rating={entry.userRating ?? 7.5}
              vibes={entry.vibes ?? []}
              location="Pebble Beach, CA"
            />
          ))}
          {playedEntries.length === 0 && (
            <View style={styles.emptyRanks}>
              <Text style={styles.emptyRanksText}>No courses rated yet</Text>
            </View>
          )}
        </View>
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
  settingsBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gray.lighter,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 20,
    gap: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  profileInfo: {
    flex: 1,
  },
  displayName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.charcoal,
    marginBottom: 2,
  },
  username: {
    fontSize: 13,
    color: colors.gray.dark,
    marginBottom: 7,
  },
  bio: {
    fontSize: 13,
    color: colors.charcoal,
    lineHeight: 18,
    marginBottom: 10,
  },
  badges: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  badge: {
    backgroundColor: colors.green.muted,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeGold: {
    backgroundColor: '#FEF9E7',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.green.primary,
  },
  badgeTextGold: {
    fontSize: 12,
    fontWeight: '600',
    color: '#92720A',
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
    lineHeight: 26,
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
  section: {
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.charcoal,
  },
  seeAll: {
    fontSize: 13,
    color: colors.green.primary,
    fontWeight: '500',
  },
  emptyRanks: {
    paddingVertical: 32,
    alignItems: 'center',
  },
  emptyRanksText: {
    fontSize: 14,
    color: colors.gray.dark,
  },
});

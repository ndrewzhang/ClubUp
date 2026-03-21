import { useState, useCallback } from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useFocusEffect, useRouter } from 'expo-router';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/useAuthStore';
import { Avatar } from '../../components/ui/Avatar';
import { CourseRankItem } from '../../components/course/CourseRankItem';
import { colors, fonts } from '../../constants/theme';

interface Profile {
  id: string;
  username: string;
  display_name?: string;
  avatar_url?: string;
  bio?: string;
  home_course?: string;
  handicap?: number;
  followers_count: number;
  following_count: number;
  entries_count: number;
}

interface Entry {
  id: string;
  course_name: string;
  course_location?: string;
  rating: number;
  notes?: string;
  vibes: string[];
  list_position?: number;
}

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { signOut } = useAuthStore();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    try {
      const [profileRes, entriesRes] = await Promise.all([
        api.get('/api/users/me'),
        api.get('/api/entries'),
      ]);
      setProfile(profileRes.data);
      const sorted = (entriesRes.data.entries ?? []).sort((a: Entry, b: Entry) => {
        if (a.list_position != null && b.list_position != null) return a.list_position - b.list_position;
        return b.rating - a.rating;
      });
      setEntries(sorted);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchProfile(); }, []));

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: signOut },
    ]);
  };

  const topEntries = entries.slice(0, 5);

  const uniqueStates = new Set(
    entries.map((e) => e.course_location?.split(',').pop()?.trim()).filter(Boolean)
  ).size;

  if (loading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top, justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator color={colors.green.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={[styles.container, { paddingTop: insets.top }]} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.iconBtn} onPress={() => router.push('/edit-profile')}>
            <Ionicons name="pencil-outline" size={18} color={colors.charcoal} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn} onPress={handleSignOut}>
            <Ionicons name="log-out-outline" size={18} color={colors.charcoal} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.profileSection}>
        <Avatar uri={profile?.avatar_url} size="xl" />
        <View style={styles.profileInfo}>
          <Text style={styles.displayName}>{profile?.display_name ?? profile?.username}</Text>
          <Text style={styles.username}>@{profile?.username}</Text>
          {profile?.bio && <Text style={styles.bio}>{profile.bio}</Text>}
          <View style={styles.badges}>
            {profile?.handicap != null && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>HC {profile.handicap}</Text>
              </View>
            )}
            {profile?.home_course && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>🏠 {profile.home_course}</Text>
              </View>
            )}
          </View>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{profile?.entries_count ?? entries.length}</Text>
          <Text style={styles.statLabel}>Courses</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNum}>{uniqueStates}</Text>
          <Text style={styles.statLabel}>States</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNum}>{profile?.followers_count ?? 0}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNum}>{profile?.following_count ?? 0}</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Top Courses</Text>
        </View>
        {topEntries.length > 0 ? (
          topEntries.map((entry, idx) => (
            <CourseRankItem
              key={entry.id}
              rank={idx + 1}
              courseName={entry.course_name}
              rating={entry.rating}
              vibes={entry.vibes ?? []}
              note={entry.notes}
              location={entry.course_location}
            />
          ))
        ) : (
          <View style={styles.emptyRanks}>
            <Text style={styles.emptyRanksText}>No courses rated yet</Text>
          </View>
        )}
      </View>

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  headerTitle: { fontSize: 24, fontWeight: '700', fontFamily: fonts.serif, color: colors.charcoal },
  headerActions: { flexDirection: 'row', gap: 8 },
  iconBtn: {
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
  profileInfo: { flex: 1 },
  displayName: { fontSize: 20, fontWeight: '700', color: colors.charcoal, marginBottom: 2 },
  username: { fontSize: 13, color: colors.gray.dark, marginBottom: 7 },
  bio: { fontSize: 13, color: colors.charcoal, lineHeight: 18, marginBottom: 10 },
  badges: { flexDirection: 'row', gap: 6, flexWrap: 'wrap' },
  badge: { backgroundColor: colors.green.muted, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 },
  badgeText: { fontSize: 12, fontWeight: '600', color: colors.green.primary },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  stat: { flex: 1, alignItems: 'center' },
  statNum: { fontSize: 22, fontWeight: '700', fontFamily: fonts.serif, color: colors.charcoal, lineHeight: 26 },
  statLabel: { fontSize: 11, color: colors.gray.dark, marginTop: 3 },
  statDivider: { width: 1, height: 30, backgroundColor: colors.gray.light },
  section: { paddingTop: 20, paddingBottom: 16, borderBottomWidth: 1, borderBottomColor: colors.gray.light },
  sectionHeader: { paddingHorizontal: 20, marginBottom: 14 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.charcoal },
  emptyRanks: { paddingVertical: 32, alignItems: 'center' },
  emptyRanksText: { fontSize: 14, color: colors.gray.dark },
});

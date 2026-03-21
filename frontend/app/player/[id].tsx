import { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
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
  handicap?: number;
  followers_count: number;
  following_count: number;
  entries_count: number;
  is_following: boolean;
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

interface Compat {
  score: number;
  shared_list: Entry[];
}

export default function PlayerProfileScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { session } = useAuthStore();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [compat, setCompat] = useState<Compat | null>(null);
  const [loading, setLoading] = useState(true);
  const [followLoading, setFollowLoading] = useState(false);

  const isOwnProfile = session?.user?.id === id;

  useEffect(() => {
    const fetch = async () => {
      try {
        const [profileRes, entriesRes] = await Promise.all([
          api.get(`/api/users/${id}`),
          api.get(`/api/users/${id}/entries`),
        ]);
        setProfile(profileRes.data);
        const sorted = (entriesRes.data.entries ?? []).sort((a: Entry, b: Entry) => {
          if (a.list_position != null && b.list_position != null) return a.list_position - b.list_position;
          return b.rating - a.rating;
        });
        setEntries(sorted);

        if (!isOwnProfile) {
          const compatRes = await api.get(`/api/users/${id}/compatibility`);
          setCompat(compatRes.data);
        }
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleFollow = async () => {
    if (!profile) return;
    setFollowLoading(true);
    try {
      if (profile.is_following) {
        await api.delete(`/api/users/${id}/follow`);
        setProfile({ ...profile, is_following: false, followers_count: profile.followers_count - 1 });
      } else {
        await api.post(`/api/users/${id}/follow`);
        setProfile({ ...profile, is_following: true, followers_count: profile.followers_count + 1 });
      }
    } catch (err: any) {
      Alert.alert('Error', err.response?.data?.error ?? err.message);
    } finally {
      setFollowLoading(false);
    }
  };

  const getCompatLabel = (score: number) => {
    if (score >= 85) return 'Twin Taste';
    if (score >= 75) return 'Great Match';
    if (score >= 60) return 'Similar Taste';
    return 'Different Taste';
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.white }}>
        <ActivityIndicator color={colors.green.primary} />
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.white }}>
        <Text style={{ color: colors.gray.dark }}>Player not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 16 }}>
          <Text style={{ color: colors.green.primary, fontWeight: '600' }}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const topEntries = entries.slice(0, 5);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.profileSection}>
        <Avatar uri={profile.avatar_url} size="xl" />
        <Text style={styles.displayName}>{profile.display_name ?? profile.username}</Text>
        <Text style={styles.username}>@{profile.username}</Text>
        {profile.bio && <Text style={styles.bio}>{profile.bio}</Text>}
        {profile.handicap != null && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>HC {profile.handicap}</Text>
          </View>
        )}
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statNum}>{profile.entries_count}</Text>
          <Text style={styles.statLabel}>Courses</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNum}>{profile.followers_count}</Text>
          <Text style={styles.statLabel}>Followers</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNum}>{profile.following_count}</Text>
          <Text style={styles.statLabel}>Following</Text>
        </View>
      </View>

      {!isOwnProfile && compat != null && (
        <View style={styles.compatSection}>
          <Text style={styles.sectionTitle}>Taste Compatibility</Text>
          <View style={styles.compatCard}>
            <Text style={styles.compatScore}>{Math.round(compat.score)}%</Text>
            <View>
              <Text style={styles.compatLabel}>{getCompatLabel(compat.score)}</Text>
              <Text style={styles.compatSub}>{compat.shared_list.length} courses in common</Text>
            </View>
          </View>
        </View>
      )}

      {topEntries.length > 0 && (
        <View style={styles.rankSection}>
          <Text style={[styles.sectionTitle, { paddingHorizontal: 20 }]}>Top Ranked Courses</Text>
          {topEntries.map((entry, idx) => (
            <CourseRankItem
              key={entry.id}
              rank={idx + 1}
              courseName={entry.course_name}
              rating={entry.rating}
              vibes={entry.vibes ?? []}
              note={entry.notes}
              location={entry.course_location}
            />
          ))}
        </View>
      )}

      {!isOwnProfile && (
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.followBtn, profile.is_following && styles.followBtnActive]}
            onPress={handleFollow}
            disabled={followLoading}
          >
            {followLoading ? (
              <ActivityIndicator size="small" color={profile.is_following ? colors.green.primary : colors.white} />
            ) : (
              <>
                <Ionicons
                  name={profile.is_following ? 'person-remove-outline' : 'person-add-outline'}
                  size={16}
                  color={profile.is_following ? colors.green.primary : colors.white}
                />
                <Text style={[styles.followBtnText, profile.is_following && styles.followBtnTextActive]}>
                  {profile.is_following ? 'Following' : 'Follow'}
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      )}

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  displayName: { fontSize: 22, fontWeight: '700', color: colors.charcoal, marginTop: 14, marginBottom: 3 },
  username: { fontSize: 13, color: colors.gray.dark, marginBottom: 8 },
  bio: { fontSize: 13, color: colors.charcoal, textAlign: 'center', lineHeight: 18, marginBottom: 12 },
  badge: { backgroundColor: colors.green.muted, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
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
  statNum: { fontSize: 22, fontWeight: '700', fontFamily: fonts.serif, color: colors.charcoal },
  statLabel: { fontSize: 11, color: colors.gray.dark, marginTop: 3 },
  statDivider: { width: 1, height: 30, backgroundColor: colors.gray.light },
  compatSection: { padding: 20, borderBottomWidth: 1, borderBottomColor: colors.gray.light },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: colors.charcoal, marginBottom: 14 },
  compatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: colors.green.muted,
    borderRadius: 14,
    padding: 16,
  },
  compatScore: { fontSize: 36, fontWeight: '700', fontFamily: fonts.serif, color: colors.green.primary },
  compatLabel: { fontSize: 15, fontWeight: '700', color: colors.green.primary, marginBottom: 2 },
  compatSub: { fontSize: 12, color: colors.green.light },
  rankSection: { paddingTop: 20, paddingBottom: 4, borderBottomWidth: 1, borderBottomColor: colors.gray.light },
  actionRow: { paddingHorizontal: 20, paddingTop: 20 },
  followBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.green.primary,
    paddingVertical: 14,
    borderRadius: 12,
  },
  followBtnActive: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.green.primary,
  },
  followBtnText: { fontSize: 15, fontWeight: '700', color: colors.white },
  followBtnTextActive: { color: colors.green.primary },
});

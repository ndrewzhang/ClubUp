import { useState, useCallback } from 'react';
import { View, Text, FlatList, RefreshControl, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api } from '../../lib/api';
import { FeedItemComponent } from '../../components/social/FeedItem';
import { colors, fonts } from '../../constants/theme';

interface BackendFeedItem {
  entry: {
    id: string;
    course_id: string;
    course_name: string;
    course_location?: string;
    rating: number;
    notes?: string;
    vibes: string[];
    created_at: string;
  };
  user: {
    id: string;
    username: string;
    display_name?: string;
    avatar_url?: string;
  };
}

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [feed, setFeed] = useState<BackendFeedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchFeed = async () => {
    try {
      const res = await api.get('/api/feed');
      setFeed(res.data.items ?? []);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchFeed(); }, []));

  const onRefresh = () => {
    setRefreshing(true);
    fetchFeed();
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.brandName}>ClubUp</Text>
        <TouchableOpacity style={styles.notifBtn}>
          <Ionicons name="notifications-outline" size={20} color={colors.charcoal} />
        </TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 60 }} color={colors.green.primary} />
      ) : (
        <FlatList
          data={feed}
          keyExtractor={(item) => item.entry.id}
          renderItem={({ item }) => (
            <FeedItemComponent
              item={{
                id: item.entry.id,
                userId: item.user.id,
                courseId: 0,
                courseName: item.entry.course_name,
                type: 'new_rating',
                timestamp: item.entry.created_at,
                rating: item.entry.rating,
                note: item.entry.notes,
                vibes: (item.entry.vibes ?? []) as any,
              }}
              userName={item.user.display_name ?? item.user.username}
              userAvatar={item.user.avatar_url ?? ''}
              onPress={() => router.push(`/course/${item.entry.course_id}`)}
            />
          )}
          ListHeaderComponent={
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Activity</Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>🏌️</Text>
              <Text style={styles.emptyTitle}>Nothing yet</Text>
              <Text style={styles.emptySubtitle}>
                Follow other golfers to see their activity here
              </Text>
            </View>
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={colors.green.primary}
            />
          }
          contentContainerStyle={{ paddingBottom: 24 }}
        />
      )}
    </View>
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
  brandName: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.green.primary,
    letterSpacing: -0.5,
  },
  notifBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gray.lighter,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionHeader: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: colors.charcoal },
  empty: { alignItems: 'center', paddingVertical: 80, paddingHorizontal: 40 },
  emptyIcon: { fontSize: 48, marginBottom: 14 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.charcoal, marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: colors.gray.dark, textAlign: 'center', lineHeight: 20 },
});

import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api } from '../../lib/api';
import { Avatar } from '../../components/ui/Avatar';
import { colors, fonts } from '../../constants/theme';

interface Course {
  id: string;
  club_name: string;
  city: string;
  state: string;
  country: string;
  num_holes: number;
  par: number;
  avg_rating?: number;
  ratings_count?: number;
}

interface Player {
  id: string;
  username: string;
  display_name?: string;
  avatar_url?: string;
  handicap?: number;
  entries_count?: number;
}

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'courses' | 'players'>('courses');
  const [query, setQuery] = useState('');
  const [courses, setCourses] = useState<Course[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setCourses([]);
      setPlayers([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        if (activeTab === 'courses') {
          const res = await api.get('/api/courses/search', { params: { q: query } });
          setCourses(res.data.courses ?? []);
        } else {
          const res = await api.get('/api/users/search', { params: { q: query } });
          setPlayers(res.data.users ?? []);
        }
      } catch {
        // silently fail — empty results
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [query, activeTab]);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={17} color={colors.gray.dark} />
          <TextInput
            placeholder={activeTab === 'courses' ? 'Search courses...' : 'Search players...'}
            placeholderTextColor={colors.gray.mid}
            value={query}
            onChangeText={setQuery}
            style={styles.searchInput}
            autoCapitalize="none"
            returnKeyType="search"
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={17} color={colors.gray.dark} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.tabRow}>
        {(['courses', 'players'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => { setActiveTab(tab); setQuery(''); }}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab === 'courses' ? '⛳  Courses' : '👤  Players'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading && (
        <ActivityIndicator style={{ marginTop: 40 }} color={colors.green.primary} />
      )}

      {!loading && activeTab === 'courses' && (
        <FlatList
          data={courses}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.courseRow}
              onPress={() => router.push(`/course/${item.id}`)}
            >
              <View style={styles.courseInfo}>
                <Text style={styles.courseName} numberOfLines={1}>{item.club_name}</Text>
                <Text style={styles.courseMeta}>
                  {item.city}, {item.state} · {item.num_holes} holes · Par {item.par}
                </Text>
              </View>
              {item.avg_rating != null ? (
                <View style={styles.ratingBadge}>
                  <Text style={styles.ratingValue}>{item.avg_rating.toFixed(1)}</Text>
                </View>
              ) : (
                <Ionicons name="chevron-forward" size={16} color={colors.gray.mid} />
              )}
            </TouchableOpacity>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            query ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>⛳</Text>
                <Text style={styles.emptyTitle}>No courses found</Text>
                <Text style={styles.emptySubtitle}>Try a different name or city</Text>
              </View>
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>⛳</Text>
                <Text style={styles.emptyTitle}>Search courses</Text>
                <Text style={styles.emptySubtitle}>Find courses by name, city, or state</Text>
              </View>
            )
          }
        />
      )}

      {!loading && activeTab === 'players' && (
        <FlatList
          data={players}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.playerRow}
              onPress={() => router.push(`/player/${item.id}`)}
            >
              <Avatar uri={item.avatar_url} size="md" />
              <View style={styles.playerInfo}>
                <Text style={styles.playerName}>{item.display_name ?? item.username}</Text>
                <Text style={styles.playerMeta}>
                  @{item.username}{item.handicap != null ? ` · HC ${item.handicap}` : ''}
                </Text>
              </View>
              {item.entries_count != null && (
                <View style={styles.playerStats}>
                  <Text style={styles.playerStatNum}>{item.entries_count}</Text>
                  <Text style={styles.playerStatLabel}>played</Text>
                </View>
              )}
              <Ionicons name="chevron-forward" size={16} color={colors.gray.mid} />
            </TouchableOpacity>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            query ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>👤</Text>
                <Text style={styles.emptyTitle}>No players found</Text>
                <Text style={styles.emptySubtitle}>Try a different name or username</Text>
              </View>
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>🔍</Text>
                <Text style={styles.emptyTitle}>Find golfers</Text>
                <Text style={styles.emptySubtitle}>Search by name or @username</Text>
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
  searchContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 4,
  },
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
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: colors.gray.lighter,
  },
  tabActive: { backgroundColor: colors.green.primary },
  tabText: { fontSize: 13, fontWeight: '500', color: colors.gray.dark },
  tabTextActive: { color: colors.white, fontWeight: '600' },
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
  ratingBadge: {
    backgroundColor: colors.green.primary,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignItems: 'center',
  },
  ratingValue: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.white,
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  playerInfo: { flex: 1 },
  playerName: { fontSize: 15, fontWeight: '600', color: colors.charcoal, marginBottom: 2 },
  playerMeta: { fontSize: 12, color: colors.gray.dark },
  playerStats: { alignItems: 'center' },
  playerStatNum: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.green.primary,
    lineHeight: 22,
  },
  playerStatLabel: { fontSize: 10, color: colors.gray.dark },
  separator: { height: 1, backgroundColor: colors.gray.light, marginLeft: 20 },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: 6,
    paddingHorizontal: 32,
  },
  emptyIcon: { fontSize: 44, marginBottom: 6 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.charcoal },
  emptySubtitle: { fontSize: 14, color: colors.gray.dark, textAlign: 'center', lineHeight: 20 },
});

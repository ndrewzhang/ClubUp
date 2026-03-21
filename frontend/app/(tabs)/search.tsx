import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSocialStore } from '../../store/useSocialStore';
import { useCourseStore } from '../../store/useCourseStore';
import { Avatar } from '../../components/ui/Avatar';
import { colors, fonts } from '../../constants/theme';

export default function SearchScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { friends } = useSocialStore();
  const { recentSearches } = useCourseStore();
  const [activeTab, setActiveTab] = useState<'courses' | 'players'>('courses');
  const [query, setQuery] = useState('');

  const playerResults =
    activeTab === 'players' && query
      ? friends.filter(
          (f) =>
            f.displayName.toLowerCase().includes(query.toLowerCase()) ||
            f.username.toLowerCase().includes(query.toLowerCase())
        )
      : [];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Search</Text>
      </View>

      {/* Search input */}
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

      {/* Tab switcher */}
      <View style={styles.tabRow}>
        {(['courses', 'players'] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab === 'courses' ? '⛳  Courses' : '👤  Players'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Players */}
      {activeTab === 'players' && (
        <FlatList
          data={playerResults}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => router.push(`/player/${item.id}`)}
              style={styles.playerRow}
            >
              <Avatar uri={item.avatarUrl} size="md" />
              <View style={styles.playerInfo}>
                <Text style={styles.playerName}>{item.displayName}</Text>
                <Text style={styles.playerMeta}>
                  @{item.username} · HC {item.handicap}
                </Text>
              </View>
              <View style={styles.playerStats}>
                <Text style={styles.playerStatNum}>{item.totalCoursesPlayed}</Text>
                <Text style={styles.playerStatLabel}>played</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.gray.mid} />
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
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
                {recentSearches.length > 0 && (
                  <View style={styles.recentSection}>
                    <Text style={styles.recentTitle}>Recent</Text>
                    {recentSearches.map((s) => (
                      <TouchableOpacity key={s} onPress={() => setQuery(s)} style={styles.recentItem}>
                        <Ionicons name="time-outline" size={14} color={colors.gray.dark} />
                        <Text style={styles.recentText}>{s}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            )
          }
        />
      )}

      {/* Courses placeholder */}
      {activeTab === 'courses' && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>⛳</Text>
          <Text style={styles.emptyTitle}>Search courses</Text>
          <Text style={styles.emptySubtitle}>
            Find courses by name, city, or state
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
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
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.charcoal,
  },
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
  tabActive: {
    backgroundColor: colors.green.primary,
  },
  tabText: {
    fontSize: 13,
    fontWeight: '500',
    color: colors.gray.dark,
  },
  tabTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 12,
  },
  separator: {
    height: 1,
    backgroundColor: colors.gray.light,
    marginLeft: 76,
  },
  playerInfo: {
    flex: 1,
  },
  playerName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.charcoal,
    marginBottom: 2,
  },
  playerMeta: {
    fontSize: 12,
    color: colors.gray.dark,
  },
  playerStats: {
    alignItems: 'center',
  },
  playerStatNum: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.green.primary,
    lineHeight: 22,
  },
  playerStatLabel: {
    fontSize: 10,
    color: colors.gray.dark,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    gap: 6,
    paddingHorizontal: 32,
  },
  emptyIcon: {
    fontSize: 44,
    marginBottom: 6,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.charcoal,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.gray.dark,
    textAlign: 'center',
    lineHeight: 20,
  },
  recentSection: {
    width: '100%',
    marginTop: 24,
  },
  recentTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.charcoal,
    marginBottom: 8,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  recentText: {
    fontSize: 14,
    color: colors.gray.dark,
  },
});

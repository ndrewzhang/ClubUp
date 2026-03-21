import { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useUserStore } from '../../store/useUserStore';
import { CourseRankItem } from '../../components/course/CourseRankItem';
import { colors, fonts } from '../../constants/theme';

const TABS = [
  { key: 'played', label: 'Played', icon: '⛳' },
  { key: 'want_to_play', label: 'Want To', icon: '📋' },
  { key: 'dreaming_of', label: 'Dreaming', icon: '✨' },
] as const;

export default function MyListScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { currentUser } = useUserStore();
  const [activeTab, setActiveTab] = useState<'played' | 'want_to_play' | 'dreaming_of'>('played');

  const entries = currentUser.entries.filter((e) => e.status === activeTab);
  const playedCount = currentUser.entries.filter((e) => e.status === 'played').length;
  const wantCount = currentUser.entries.filter((e) => e.status === 'want_to_play').length;
  const dreamCount = currentUser.entries.filter((e) => e.status === 'dreaming_of').length;

  const tabCounts: Record<string, number> = {
    played: playedCount,
    want_to_play: wantCount,
    dreaming_of: dreamCount,
  };

  const bestRating = currentUser.entries
    .filter((e) => e.status === 'played' && e.userRating)
    .reduce((best, e) => Math.max(best, e.userRating ?? 0), 0);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My List</Text>
        <TouchableOpacity
          onPress={() => router.push('/rate/0')}
          style={styles.addBtn}
        >
          <Ionicons name="add" size={18} color={colors.white} />
          <Text style={styles.addBtnText}>Log Round</Text>
        </TouchableOpacity>
      </View>

      {/* Stats bar */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{playedCount}</Text>
          <Text style={styles.statLabel}>Played</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{currentUser.totalStatesPlayed}</Text>
          <Text style={styles.statLabel}>States</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{currentUser.friends.length}</Text>
          <Text style={styles.statLabel}>Friends</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={[styles.statNumber, styles.statNumberGold]}>
            {bestRating > 0 ? bestRating.toFixed(1) : '—'}
          </Text>
          <Text style={styles.statLabel}>Best Rating</Text>
        </View>
      </View>

      {/* Tab switcher */}
      <View style={styles.tabRow}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          const count = tabCounts[tab.key];
          return (
            <TouchableOpacity
              key={tab.key}
              onPress={() => setActiveTab(tab.key)}
              style={[styles.tab, isActive && styles.tabActive]}
            >
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.icon} {tab.label}
              </Text>
              {count > 0 && (
                <View style={[styles.tabBadge, isActive && styles.tabBadgeActive]}>
                  <Text style={[styles.tabBadgeText, isActive && styles.tabBadgeTextActive]}>
                    {count}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Ranked list */}
      <FlatList
        data={entries}
        renderItem={({ item, index }) => (
          <CourseRankItem
            rank={index + 1}
            courseName={`Pebble Beach #${index + 1}`}
            rating={item.userRating ?? 7.5}
            vibes={item.vibes ?? []}
            note={item.note}
            location="Pebble Beach, CA"
          />
        )}
        keyExtractor={(item) => item.courseId.toString()}
        contentContainerStyle={{ paddingBottom: 40 }}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>⛳</Text>
            <Text style={styles.emptyTitle}>Nothing here yet</Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === 'played'
                ? 'Log your first round to build your list'
                : 'Start adding courses you want to play'}
            </Text>
            {activeTab === 'played' && (
              <TouchableOpacity
                onPress={() => router.push('/rate/0')}
                style={styles.emptyBtn}
              >
                <Text style={styles.emptyBtnText}>Log a Round</Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />
    </View>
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
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.green.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addBtnText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.white,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.charcoal,
    lineHeight: 28,
  },
  statNumberGold: {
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
  tabRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: colors.gray.lighter,
    gap: 5,
  },
  tabActive: {
    backgroundColor: colors.green.primary,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.gray.dark,
  },
  tabLabelActive: {
    color: colors.white,
    fontWeight: '600',
  },
  tabBadge: {
    backgroundColor: colors.gray.mid,
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 1,
    minWidth: 18,
    alignItems: 'center',
  },
  tabBadgeActive: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  tabBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.gray.dark,
  },
  tabBadgeTextActive: {
    color: colors.white,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 70,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.charcoal,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: colors.gray.dark,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 24,
  },
  emptyBtn: {
    backgroundColor: colors.green.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
  },
  emptyBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
});

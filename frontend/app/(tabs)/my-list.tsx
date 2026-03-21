import { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api } from '../../lib/api';
import { CourseRankItem } from '../../components/course/CourseRankItem';
import { colors, fonts } from '../../constants/theme';

interface Entry {
  id: string;
  course_id: string;
  course_name: string;
  course_location?: string;
  rating: number;
  notes?: string;
  vibes: string[];
  list_position?: number;
}

const TABS = [
  { key: 'played', label: 'Played', icon: '⛳' },
  { key: 'want_to_play', label: 'Want To', icon: '📋' },
  { key: 'dreaming_of', label: 'Dreaming', icon: '✨' },
] as const;

export default function MyListScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<'played' | 'want_to_play' | 'dreaming_of'>('played');
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);

  const handleEntryPress = (entry: Entry) => {
    Alert.alert(entry.course_name, undefined, [
      { text: 'Edit', onPress: () => router.push(`/edit-entry/${entry.id}`) },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => {
          Alert.alert('Delete Entry', 'Remove this course from your list?', [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Delete',
              style: 'destructive',
              onPress: async () => {
                try {
                  await api.delete(`/api/entries/${entry.id}`);
                  setEntries((prev) => prev.filter((e) => e.id !== entry.id));
                } catch (err: any) {
                  Alert.alert('Error', err.response?.data?.error ?? err.message);
                }
              },
            },
          ]);
        },
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const fetchEntries = async () => {
    try {
      const res = await api.get('/api/entries');
      const sorted = (res.data.entries ?? []).sort((a: Entry, b: Entry) => {
        if (a.list_position != null && b.list_position != null) {
          return a.list_position - b.list_position;
        }
        return b.rating - a.rating;
      });
      setEntries(sorted);
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(useCallback(() => { fetchEntries(); }, []));

  const bestRating = entries.reduce((best, e) => Math.max(best, e.rating), 0);

  const uniqueStates = new Set(
    entries
      .map((e) => e.course_location?.split(',').pop()?.trim())
      .filter(Boolean)
  ).size;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My List</Text>
        <TouchableOpacity onPress={() => router.push('/rate/new')} style={styles.addBtn}>
          <Ionicons name="add" size={18} color={colors.white} />
          <Text style={styles.addBtnText}>Log Round</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{entries.length}</Text>
          <Text style={styles.statLabel}>Played</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statNumber}>{uniqueStates}</Text>
          <Text style={styles.statLabel}>States</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={[styles.statNumber, styles.statNumberGold]}>
            {bestRating > 0 ? bestRating.toFixed(1) : '—'}
          </Text>
          <Text style={styles.statLabel}>Best Rating</Text>
        </View>
      </View>

      <View style={styles.tabRow}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          const count = tab.key === 'played' ? entries.length : 0;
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

      {loading ? (
        <ActivityIndicator style={{ marginTop: 60 }} color={colors.green.primary} />
      ) : activeTab === 'played' ? (
        <FlatList
          data={entries}
          renderItem={({ item, index }) => (
            <TouchableOpacity onPress={() => handleEntryPress(item)} activeOpacity={0.8}>
              <CourseRankItem
                rank={index + 1}
                courseName={item.course_name}
                rating={item.rating}
                vibes={item.vibes ?? []}
                note={item.notes}
                location={item.course_location}
              />
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 40 }}
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>⛳</Text>
              <Text style={styles.emptyTitle}>Nothing here yet</Text>
              <Text style={styles.emptySubtitle}>Log your first round to build your list</Text>
              <TouchableOpacity onPress={() => router.push('/rate/new')} style={styles.emptyBtn}>
                <Text style={styles.emptyBtnText}>Log a Round</Text>
              </TouchableOpacity>
            </View>
          }
        />
      ) : (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>{activeTab === 'want_to_play' ? '📋' : '✨'}</Text>
          <Text style={styles.emptyTitle}>Coming soon</Text>
          <Text style={styles.emptySubtitle}>This feature is on the way</Text>
        </View>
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
  headerTitle: { fontSize: 24, fontWeight: '700', fontFamily: fonts.serif, color: colors.charcoal },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: colors.green.primary,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addBtnText: { fontSize: 13, fontWeight: '600', color: colors.white },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  stat: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 24, fontWeight: '700', fontFamily: fonts.serif, color: colors.charcoal, lineHeight: 28 },
  statNumberGold: { color: colors.gold },
  statLabel: { fontSize: 11, color: colors.gray.dark, marginTop: 3 },
  statDivider: { width: 1, height: 32, backgroundColor: colors.gray.light },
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
  tabActive: { backgroundColor: colors.green.primary },
  tabLabel: { fontSize: 12, fontWeight: '500', color: colors.gray.dark },
  tabLabelActive: { color: colors.white, fontWeight: '600' },
  tabBadge: { backgroundColor: colors.gray.mid, borderRadius: 10, paddingHorizontal: 5, paddingVertical: 1, minWidth: 18, alignItems: 'center' },
  tabBadgeActive: { backgroundColor: 'rgba(255,255,255,0.25)' },
  tabBadgeText: { fontSize: 10, fontWeight: '700', color: colors.gray.dark },
  tabBadgeTextActive: { color: colors.white },
  empty: { alignItems: 'center', paddingVertical: 70, paddingHorizontal: 40 },
  emptyIcon: { fontSize: 48, marginBottom: 14 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.charcoal, marginBottom: 8 },
  emptySubtitle: { fontSize: 14, color: colors.gray.dark, textAlign: 'center', lineHeight: 20, marginBottom: 24 },
  emptyBtn: { backgroundColor: colors.green.primary, paddingHorizontal: 24, paddingVertical: 12, borderRadius: 20 },
  emptyBtnText: { fontSize: 14, fontWeight: '600', color: colors.white },
});

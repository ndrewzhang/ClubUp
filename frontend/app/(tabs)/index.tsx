import { useState } from 'react';
import { View, Text, ScrollView, RefreshControl, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FlatList } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useSocialStore } from '../../store/useSocialStore';
import { FeedItemComponent } from '../../components/social/FeedItem';
import { FriendActivity } from '../../components/social/FriendActivity';
import { colors, fonts } from '../../constants/theme';
import { getCourseImageUrl } from '../../utils/helpers';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { friends, feed } = useSocialStore();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.brandName}>ClubUp</Text>
        <TouchableOpacity style={styles.notifBtn}>
          <Ionicons name="notifications-outline" size={20} color={colors.charcoal} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={feed}
        renderItem={({ item }) => (
          <FeedItemComponent
            item={item}
            userName={friends.find((f) => f.id === item.userId)?.displayName || 'Friend'}
            userAvatar={friends.find((f) => f.id === item.userId)?.avatarUrl || ''}
            courseImage={getCourseImageUrl(item.courseId)}
            onPress={() => router.push(`/course/${item.courseId}`)}
          />
        )}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View>
            {/* Friends stories row */}
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Friends</Text>
              <TouchableOpacity>
                <Text style={styles.seeAll}>See all</Text>
              </TouchableOpacity>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.friendsRow}
            >
              {friends.map((friend, i) => (
                <FriendActivity
                  key={friend.id}
                  friend={friend}
                  hasPlayedRecently={i % 2 === 0}
                  onPress={() => router.push(`/player/${friend.id}`)}
                />
              ))}
            </ScrollView>

            <View style={styles.divider} />

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Recent Activity</Text>
            </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 12,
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
  friendsRow: {
    paddingHorizontal: 20,
    paddingBottom: 4,
  },
  divider: {
    height: 1,
    backgroundColor: colors.gray.light,
    marginTop: 8,
  },
});

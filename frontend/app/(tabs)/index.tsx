import { useState, useEffect } from 'react';
import { View, Text, ScrollView, RefreshControl, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FlashList } from '@shopify/flash-list';
import { useSocialStore } from '../../store/useSocialStore';
import { FeedItemComponent } from '../../components/social/FeedItem';
import { FriendActivity } from '../../components/social/FriendActivity';
import { Card } from '../../components/ui/Card';
import { colors } from '../../constants/theme';
import { getCourseImageUrl } from '../../utils/helpers';

export default function HomeScreen() {
  const router = useRouter();
  const { friends, feed } = useSocialStore();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <View style={{ paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 24, fontWeight: '700', color: colors.charcoal }}>ClubUp</Text>
        <TouchableOpacity>
          <Ionicons name="notifications" size={24} color={colors.charcoal} />
        </TouchableOpacity>
      </View>

      <FlashList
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
        estimatedItemSize={300}
        ListHeaderComponent={
          <>
            <Card style={{ marginTop: 8, marginBottom: 8 }}>
              <Text style={{ fontSize: 12, fontWeight: '600', color: colors.green.primary }}>
                Your friends played {Math.floor(Math.random() * 20) + 5} courses this week
              </Text>
            </Card>

            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginLeft: 16, marginBottom: 12 }}>
              Friends
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ paddingHorizontal: 16, marginBottom: 24 }}
            >
              {friends.map((friend) => (
                <FriendActivity
                  key={friend.id}
                  friend={friend}
                  hasPlayedRecently={Math.random() > 0.5}
                  onPress={() => router.push(`/player/${friend.id}`)}
                />
              ))}
            </ScrollView>

            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginLeft: 16, marginBottom: 12 }}>
              Recent Activity
            </Text>
          </>
        }
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

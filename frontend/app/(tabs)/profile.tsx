import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useUserStore } from '../../store/useUserStore';
import { useSocialStore } from '../../store/useSocialStore';
import { Avatar } from '../../components/ui/Avatar';
import { Card } from '../../components/ui/Card';
import { TasteCompatibility } from '../../components/social/TasteCompatibility';
import { CourseRankItem } from '../../components/course/CourseRankItem';
import { colors } from '../../constants/theme';
import { getPersonalityIcon } from '../../utils/helpers';

export default function ProfileScreen() {
  const { currentUser } = useUserStore();
  const { friends, getTasteMatchScore } = useSocialStore();
  const playedEntries = currentUser.entries.filter((e) => e.status === 'played').slice(0, 5);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.cream }}>
      <View style={{ paddingHorizontal: 16, paddingVertical: 20 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <View style={{ flexDirection: 'row', gap: 12, flex: 1 }}>
            <Avatar uri={currentUser.avatarUrl} size="lg" />
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 18, fontWeight: '700', color: colors.charcoal }}>
                {currentUser.displayName}
              </Text>
              <Text style={{ fontSize: 12, color: colors.gray.dark, marginBottom: 8 }}>
                @{currentUser.username}
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <View style={{ backgroundColor: colors.green.muted, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}>
                  <Text style={{ fontSize: 11, fontWeight: '600', color: colors.green.primary }}>
                    HC {currentUser.handicap}
                  </Text>
                </View>
                <View style={{ backgroundColor: colors.green.muted, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 }}>
                  <Text style={{ fontSize: 11, fontWeight: '600', color: colors.green.primary }}>
                    {getPersonalityIcon(currentUser.golfPersonality)}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <TouchableOpacity>
            <Ionicons name="settings" size={24} color={colors.charcoal} />
          </TouchableOpacity>
        </View>

        <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 }}>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.charcoal }}>
              {currentUser.totalCoursesPlayed}
            </Text>
            <Text style={{ fontSize: 11, color: colors.gray.dark, marginTop: 4 }}>
              Courses
            </Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.charcoal }}>
              {currentUser.totalStatesPlayed}
            </Text>
            <Text style={{ fontSize: 11, color: colors.gray.dark, marginTop: 4 }}>
              States
            </Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 20, fontWeight: '700', color: colors.charcoal }}>
              {currentUser.followersCount}
            </Text>
            <Text style={{ fontSize: 11, color: colors.gray.dark, marginTop: 4 }}>
              Followers
            </Text>
          </View>
        </View>

        <Card>
          <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 8 }}>
            Your Golf Year
          </Text>
          <Text style={{ fontSize: 12, color: colors.gray.dark, lineHeight: 18 }}>
            {currentUser.displayName} has played {currentUser.totalCoursesPlayed} courses across {currentUser.totalStatesPlayed} states this year. Favorite vibe: Hidden Gems.
          </Text>
        </Card>

        <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginTop: 20, marginBottom: 12 }}>
          Friend Compatibility
        </Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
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

        <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 12 }}>
          Top 5 Ranked
        </Text>

        {playedEntries.map((entry, idx) => (
          <View key={entry.courseId} style={{ marginVertical: 4 }}>
            <CourseRankItem
              rank={idx + 1}
              courseName={`Pebble Beach #${idx + 1}`}
              rating={entry.userRating || 7.5}
              vibes={entry.vibes || []}
            />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

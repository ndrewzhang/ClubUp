import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSocialStore } from '../../store/useSocialStore';
import { Avatar } from '../../components/ui/Avatar';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { CourseRankItem } from '../../components/course/CourseRankItem';
import { colors } from '../../constants/theme';

export default function PlayerProfileScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { getFriendById, getCoursesInCommon, getTasteMatchScore } = useSocialStore();
  const friend = getFriendById(id as string);
  const compatibilityScore = getTasteMatchScore(id as string);
  const coursesInCommon = getCoursesInCommon(id as string);

  if (!friend) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.cream }}>
        <Text style={{ color: colors.gray.dark }}>Friend not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.cream }}>
      <View style={{ paddingHorizontal: 16, paddingVertical: 20 }}>
        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <Avatar uri={friend.avatarUrl} size="xl" />
          <Text style={{ fontSize: 20, fontWeight: '700', color: colors.charcoal, marginTop: 12 }}>
            {friend.displayName}
          </Text>
          <Text style={{ fontSize: 12, color: colors.gray.dark, marginTop: 4 }}>
            @{friend.username}
          </Text>
          <Text style={{ fontSize: 12, color: colors.gray.dark, marginTop: 8, fontStyle: 'italic' }}>
            {friend.bio}
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            backgroundColor: colors.white,
            borderRadius: 12,
            paddingVertical: 12,
            marginBottom: 16,
          }}
        >
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.charcoal }}>
              {friend.totalCoursesPlayed}
            </Text>
            <Text style={{ fontSize: 11, color: colors.gray.dark }}>Courses</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.charcoal }}>
              {friend.handicap}
            </Text>
            <Text style={{ fontSize: 11, color: colors.gray.dark }}>Handicap</Text>
          </View>
          <View style={{ alignItems: 'center' }}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.charcoal }}>
              {friend.totalStatesPlayed}
            </Text>
            <Text style={{ fontSize: 11, color: colors.gray.dark }}>States</Text>
          </View>
        </View>

        <Card style={{ marginBottom: 16 }}>
          <View style={{ alignItems: 'center' }}>
            <View
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                backgroundColor: colors.green.muted,
                justifyContent: 'center',
                alignItems: 'center',
                marginBottom: 8,
              }}
            >
              <Text style={{ fontSize: 32, fontWeight: '700', color: colors.green.primary }}>
                {compatibilityScore}%
              </Text>
            </View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal }}>
              Taste Compatibility
            </Text>
            <Text style={{ fontSize: 12, color: colors.gray.dark, marginTop: 4 }}>
              {coursesInCommon.length} courses in common
            </Text>
          </View>
        </Card>

        <Button
          onPress={() => {}}
          variant="primary"
          size="lg"
          style={{ marginBottom: 20 }}
        >
          Plan a Round
        </Button>

        <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 12 }}>
          Top Ranked Courses
        </Text>

        {friend.entries
          .filter((e) => e.status === 'played')
          .slice(0, 5)
          .map((entry, idx) => (
            <View key={entry.courseId} style={{ marginVertical: 4 }}>
              <CourseRankItem
                rank={idx + 1}
                courseName={`Course ${entry.courseId}`}
                rating={entry.userRating || 7.5}
                vibes={entry.vibes || []}
              />
            </View>
          ))}
      </View>
    </ScrollView>
  );
}

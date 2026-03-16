import { useState } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { ConditionBadge } from '../../components/course/ConditionBadge';
import { VibeTag } from '../../components/ui/VibeTag';
import { Avatar } from '../../components/ui/Avatar';
import { colors } from '../../constants/theme';
import { getCourseImageUrl } from '../../utils/helpers';

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const courseId = parseInt(id as string) || 1;

  return (
    <ScrollView style={{ flex: 1, backgroundColor: colors.cream }}>
      <View>
        <Image
          source={{ uri: getCourseImageUrl(courseId) }}
          style={{ width: '100%', height: 300 }}
        />

        <View
          style={{
            paddingHorizontal: 16,
            paddingVertical: 20,
            backgroundColor: colors.cream,
            borderTopLeftRadius: 20,
            borderTopRightRadius: 20,
            marginTop: -20,
            zIndex: 1,
          }}
        >
          <Text style={{ fontSize: 24, fontWeight: '700', color: colors.charcoal, marginBottom: 4 }}>
            Pebble Beach Golf Links
          </Text>
          <Text style={{ fontSize: 12, color: colors.gray.dark, marginBottom: 16 }}>
            Pebble Beach, CA • Par 72
          </Text>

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
              <Text style={{ fontSize: 12, color: colors.gray.dark, marginBottom: 4 }}>Rating</Text>
              <Text style={{ fontSize: 18, fontWeight: '700', color: colors.green.primary }}>
                76.9
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 12, color: colors.gray.dark, marginBottom: 4 }}>Slope</Text>
              <Text style={{ fontSize: 18, fontWeight: '700', color: colors.green.primary }}>
                148
              </Text>
            </View>
            <View style={{ alignItems: 'center' }}>
              <Text style={{ fontSize: 12, color: colors.gray.dark, marginBottom: 4 }}>ClubUp Rating</Text>
              <Text style={{ fontSize: 18, fontWeight: '700', color: colors.gold }}>
                9.5/10
              </Text>
            </View>
          </View>

          <Card>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 12 }}>
              Conditions
            </Text>
            <ConditionBadge label="Greens" rating={9.2} />
            <ConditionBadge label="Fairways" rating={8.8} />
            <ConditionBadge label="Pace of Play" rating={7.5} />
          </Card>

          <Card>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 12 }}>
              Vibes
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {['bucket_list', 'worth_the_hype', 'best_greens'].map((vibe) => (
                <VibeTag key={vibe} vibe={vibe} />
              ))}
            </View>
          </Card>

          <Card>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 12 }}>
              Friends Who've Played
            </Text>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {[1, 2, 3].map((idx) => (
                <View key={idx} style={{ alignItems: 'center' }}>
                  <Avatar size="md" initials={`F${idx}`} />
                  <Text style={{ fontSize: 10, color: colors.gray.dark, marginTop: 4 }}>
                    9.2/10
                  </Text>
                </View>
              ))}
            </View>
          </Card>

          <Card>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 8 }}>
              Reviews
            </Text>
            <Text style={{ fontSize: 12, color: colors.gray.dark, fontStyle: 'italic' }}>
              "Outstanding layout and conditioning. Pure golf." - Tiger Wannabe
            </Text>
          </Card>
        </View>
      </View>

      <View style={{ paddingHorizontal: 16, paddingVertical: 20 }}>
        <Button
          onPress={() => router.push(`/rate/${courseId}`)}
          variant="primary"
          size="lg"
        >
          II'veapos;ve Played This
        </Button>
      </View>
    </ScrollView>
  );
}

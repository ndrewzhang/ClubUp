import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { colors } from '../../constants/theme';
import { GolfCourse } from '../../types';
import { getCourseImageUrl } from '../../utils/helpers';

interface CourseCardProps {
  course: GolfCourse;
  onPress: () => void;
  friends?: string[];
  userRating?: number;
}

export const CourseCard = ({ course, onPress, friends = [], userRating }: CourseCardProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Card>
        <Image
          source={{ uri: getCourseImageUrl(course.id, course.image_url) }}
          style={{
            width: '100%',
            height: 160,
            borderRadius: 8,
            marginBottom: 12,
          }}
        />
        <Text style={{ fontSize: 16, fontWeight: '700', color: colors.charcoal, marginBottom: 4 }}>
          {course.course_name}
        </Text>
        <Text style={{ fontSize: 12, color: colors.gray.dark, marginBottom: 8 }}>
          {course.location.city}, {course.location.state}
        </Text>

        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
          <View>
            <Text style={{ fontSize: 12, color: colors.gray.dark }}>Par</Text>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.charcoal }}>
              {course.par}
            </Text>
          </View>
          <View>
            <Text style={{ fontSize: 12, color: colors.gray.dark }}>Rating</Text>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.charcoal }}>
              {(course.rating || 0).toFixed(1)}
            </Text>
          </View>
          {userRating && (
            <View>
              <Text style={{ fontSize: 12, color: colors.gray.dark }}>My Rating</Text>
              <Text style={{ fontSize: 16, fontWeight: '700', color: colors.green.primary }}>
                {userRating.toFixed(1)}
              </Text>
            </View>
          )}
        </View>

        {friends && friends.length > 0 && (
          <View style={{ flexDirection: 'row', gap: 4 }}>
            {friends.slice(0, 3).map((_, idx) => (
              <Avatar key={idx} size="sm" initials={`F${idx + 1}`} />
            ))}
            {friends.length > 3 && (
              <View
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 16,
                  backgroundColor: colors.green.muted,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '600', color: colors.green.primary }}>
                  +{friends.length - 3}
                </Text>
              </View>
            )}
          </View>
        )}
      </Card>
    </TouchableOpacity>
  );
};

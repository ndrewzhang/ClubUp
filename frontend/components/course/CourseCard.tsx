import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts } from '../../constants/theme';
import { GolfCourse } from '../../types';
import { getCourseImageUrl } from '../../utils/helpers';

interface CourseCardProps {
  course: GolfCourse;
  onPress: () => void;
  friends?: string[];
  userRating?: number;
}

export const CourseCard = ({ course, onPress, friends = [], userRating }: CourseCardProps) => {
  const displayRating = userRating ?? course.globalRating ?? course.rating ?? 0;
  const isUserRating = !!userRating;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.92} style={styles.container}>
      <Image
        source={{ uri: getCourseImageUrl(course.id, course.image_url) }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.titleBlock}>
            <Text style={styles.courseName} numberOfLines={1}>
              {course.course_name}
            </Text>
            <Text style={styles.location}>
              <Ionicons name="location-outline" size={11} color={colors.gray.dark} />
              {'  '}
              {course.location.city}, {course.location.state}
            </Text>
          </View>

          <View style={[styles.ratingBadge, isUserRating && styles.ratingBadgeGold]}>
            {isUserRating && (
              <Text style={styles.ratingBadgeLabel}>My Rating</Text>
            )}
            <Text style={styles.ratingBadgeValue}>
              {displayRating.toFixed(1)}
            </Text>
          </View>
        </View>

        <View style={styles.metaRow}>
          <Text style={styles.metaText}>Par {course.par}</Text>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.metaText}>{course.holes} holes</Text>
          {course.priceRange && (
            <>
              <Text style={styles.metaDot}>·</Text>
              <Text style={styles.metaText}>{course.priceRange}</Text>
            </>
          )}
          {friends.length > 0 && (
            <>
              <Text style={styles.metaDot}>·</Text>
              <Text style={[styles.metaText, styles.metaFriends]}>
                {friends.length} {friends.length === 1 ? 'friend' : 'friends'} played
              </Text>
            </>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.gray.light,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 175,
    backgroundColor: colors.gray.lighter,
  },
  content: {
    padding: 14,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 12,
  },
  titleBlock: {
    flex: 1,
  },
  courseName: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.charcoal,
    marginBottom: 3,
  },
  location: {
    fontSize: 12,
    color: colors.gray.dark,
  },
  ratingBadge: {
    backgroundColor: colors.green.primary,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 46,
  },
  ratingBadgeGold: {
    backgroundColor: colors.gold,
  },
  ratingBadgeLabel: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
    marginBottom: 1,
  },
  ratingBadgeValue: {
    fontSize: 15,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.white,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 4,
  },
  metaText: {
    fontSize: 12,
    color: colors.gray.dark,
  },
  metaDot: {
    fontSize: 12,
    color: colors.gray.mid,
  },
  metaFriends: {
    color: colors.green.primary,
    fontWeight: '500',
  },
});

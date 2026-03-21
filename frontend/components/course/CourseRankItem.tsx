import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, fonts } from '../../constants/theme';
import { VibeTag } from '../ui/VibeTag';

interface CourseRankItemProps {
  rank: number;
  courseName: string;
  rating: number;
  vibes: string[];
  note?: string;
  location?: string;
}

export const CourseRankItem = ({
  rank,
  courseName,
  rating,
  vibes,
  note,
  location,
}: CourseRankItemProps) => {
  const rankColors = {
    1: colors.gold,
    2: '#A8A9AD',
    3: '#CD7F32',
  };
  const rankColor = rankColors[rank as keyof typeof rankColors] ?? colors.gray.mid;
  const isTop3 = rank <= 3;

  return (
    <View style={styles.container}>
      <Text style={[styles.rank, { color: rankColor }]}>{rank}</Text>

      <View style={styles.middle}>
        <Text style={styles.courseName} numberOfLines={1}>
          {courseName}
        </Text>
        {location && <Text style={styles.location}>{location}</Text>}
        {vibes.length > 0 && (
          <View style={styles.vibesRow}>
            {vibes.slice(0, 3).map((vibe) => (
              <VibeTag key={vibe} vibe={vibe} compact />
            ))}
          </View>
        )}
        {note && <Text style={styles.note}>"{note}"</Text>}
      </View>

      <View style={[styles.ratingPill, isTop3 && styles.ratingPillHighlight]}>
        <Text style={styles.ratingText}>{rating.toFixed(1)}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
    gap: 14,
    backgroundColor: colors.white,
  },
  rank: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: fonts.serif,
    width: 28,
    textAlign: 'center',
  },
  middle: {
    flex: 1,
  },
  courseName: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.charcoal,
    marginBottom: 2,
  },
  location: {
    fontSize: 12,
    color: colors.gray.dark,
    marginBottom: 5,
  },
  vibesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 4,
  },
  note: {
    fontSize: 12,
    color: colors.gray.dark,
    fontStyle: 'italic',
    marginTop: 4,
    lineHeight: 17,
  },
  ratingPill: {
    backgroundColor: colors.green.primary,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    minWidth: 46,
    alignItems: 'center',
  },
  ratingPillHighlight: {
    backgroundColor: colors.gold,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.white,
  },
});

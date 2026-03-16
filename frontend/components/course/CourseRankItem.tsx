import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../constants/theme';
import { VibeTag } from '../ui/VibeTag';

interface CourseRankItemProps {
  rank: number;
  courseName: string;
  rating: number;
  vibes: string[];
  note?: string;
}

export const CourseRankItem = ({ rank, courseName, rating, vibes, note }: CourseRankItemProps) => {
  const isTop = rank === 1;

  return (
    <View
      style={{
        flexDirection: 'row',
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: isTop ? colors.gold : colors.cream,
        borderRadius: 8,
        marginVertical: 4,
        alignItems: 'center',
      }}
    >
      <Text
        style={{
          fontSize: 18,
          fontWeight: '700',
          color: isTop ? colors.white : colors.charcoal,
          width: 40,
        }}
      >
        #{rank}
      </Text>

      <View style={{ flex: 1, marginHorizontal: 12 }}>
        <Text
          style={{
            fontSize: 14,
            fontWeight: '600',
            color: colors.charcoal,
            marginBottom: 4,
          }}
        >
          {courseName}
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 4 }}>
          {vibes.map((vibe) => (
            <VibeTag key={vibe} vibe={vibe} />
          ))}
        </View>
        {note && (
          <Text
            style={{
              fontSize: 11,
              color: colors.gray.dark,
              fontStyle: 'italic',
              marginTop: 4,
            }}
          >
            {note}
          </Text>
        )}
      </View>

      <View
        style={{
          backgroundColor: colors.green.primary,
          borderRadius: 8,
          paddingVertical: 4,
          paddingHorizontal: 8,
          minWidth: 40,
          alignItems: 'center',
        }}
      >
        <Text
          style={{
            fontSize: 14,
            fontWeight: '700',
            color: colors.white,
          }}
        >
          {rating.toFixed(1)}
        </Text>
      </View>
    </View>
  );
};

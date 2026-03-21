import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Avatar } from '../ui/Avatar';
import { colors, fonts } from '../../constants/theme';
import { User, TasteMatch } from '../../types';

interface TasteCompatibilityProps {
  friend: User;
  tasteMatch: TasteMatch;
  onPress: () => void;
}

export const TasteCompatibility = ({ friend, tasteMatch, onPress }: TasteCompatibilityProps) => {
  const getLabel = (score: number) => {
    if (score >= 85) return 'Twin Taste';
    if (score >= 75) return 'Great Match';
    if (score >= 60) return 'Similar';
    return 'Different';
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return colors.green.primary;
    if (score >= 65) return colors.green.light;
    return colors.gray.dark;
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: colors.white,
          borderRadius: 14,
          padding: 12,
          marginRight: 10,
          width: 204,
          borderWidth: 1,
          borderColor: colors.gray.light,
          gap: 12,
        }}
      >
        <Avatar uri={friend.avatarUrl} size="md" />
        <View style={{ flex: 1 }}>
          <Text
            style={{ fontSize: 14, fontWeight: '700', color: colors.charcoal }}
            numberOfLines={1}
          >
            {friend.displayName.split(' ')[0]}
          </Text>
          <Text style={{ fontSize: 11, color: colors.gray.dark, marginTop: 1 }}>
            {getLabel(tasteMatch.compatibilityScore)}
          </Text>
        </View>
        <Text
          style={{
            fontSize: 22,
            fontWeight: '700',
            fontFamily: fonts.serif,
            color: getScoreColor(tasteMatch.compatibilityScore),
          }}
        >
          {tasteMatch.compatibilityScore}%
        </Text>
      </View>
    </TouchableOpacity>
  );
};

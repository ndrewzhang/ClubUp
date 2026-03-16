import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Avatar } from '../ui/Avatar';
import { colors } from '../../constants/theme';
import { User, TasteMatch } from '../../types';

interface TasteCompatibilityProps {
  friend: User;
  tasteMatch: TasteMatch;
  onPress: () => void;
}

export const TasteCompatibility = ({
  friend,
  tasteMatch,
  onPress,
}: TasteCompatibilityProps) => {
  const getCompatibilityLabel = (score: number) => {
    if (score >= 85) return 'Perfect Match';
    if (score >= 75) return 'Great Match';
    if (score >= 60) return 'Good Match';
    return 'Similar Taste';
  };

  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={{
          backgroundColor: colors.white,
          borderRadius: 12,
          padding: 12,
          marginRight: 12,
          width: 140,
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        }}
      >
        <Avatar uri={friend.avatarUrl} size="md" />
        <Text
          style={{
            fontSize: 12,
            fontWeight: '700',
            color: colors.charcoal,
            marginTop: 8,
            textAlign: 'center',
          }}
          numberOfLines={1}
        >
          {friend.displayName}
        </Text>

        <View
          style={{
            marginTop: 8,
            alignItems: 'center',
            justifyContent: 'center',
            width: 60,
            height: 60,
            borderRadius: 30,
            backgroundColor: colors.green.muted,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: '700',
              color: colors.green.primary,
            }}
          >
            {tasteMatch.compatibilityScore}%
          </Text>
        </View>

        <Text
          style={{
            fontSize: 10,
            color: colors.green.primary,
            marginTop: 6,
            textAlign: 'center',
            fontWeight: '600',
          }}
        >
          {getCompatibilityLabel(tasteMatch.compatibilityScore)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

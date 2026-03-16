import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../constants/theme';

interface ConditionBadgeProps {
  label: string;
  rating: number;
}

export const ConditionBadge = ({ label, rating }: ConditionBadgeProps) => {
  const percentage = (rating / 10) * 100;

  return (
    <View style={{ marginVertical: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
        <Text style={{ fontSize: 12, fontWeight: '600', color: colors.charcoal }}>{label}</Text>
        <Text style={{ fontSize: 12, fontWeight: '600', color: colors.green.primary }}>
          {rating.toFixed(1)}/10
        </Text>
      </View>
      <View
        style={{
          height: 6,
          backgroundColor: colors.gray.light,
          borderRadius: 3,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            height: '100%',
            width: `${percentage}%`,
            backgroundColor: colors.green.primary,
          }}
        />
      </View>
    </View>
  );
};

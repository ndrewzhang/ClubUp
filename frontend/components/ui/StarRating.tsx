import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../constants/theme';

interface StarRatingProps {
  rating: number;
  onRate?: (rating: number) => void;
  size?: number;
  readOnly?: boolean;
}

export const StarRating = ({ rating, onRate, size = 20, readOnly = true }: StarRatingProps) => {
  return (
    <View style={{ flexDirection: 'row', gap: 4 }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <TouchableOpacity
          key={star}
          onPress={() => !readOnly && onRate?.(star)}
          disabled={readOnly}
        >
          <Ionicons
            name={star <= rating ? 'star' : 'star-outline'}
            size={size}
            color={star <= rating ? colors.gold : colors.gray.mid}
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};

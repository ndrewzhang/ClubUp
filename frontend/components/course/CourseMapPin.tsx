import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../constants/theme';

interface CourseMapPinProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
}

export const CourseMapPin = ({ rating, size = 'md' }: CourseMapPinProps) => {
  const sizeMap = {
    sm: { width: 36, height: 36, fontSize: 11 },
    md: { width: 44, height: 44, fontSize: 13 },
    lg: { width: 56, height: 56, fontSize: 16 },
  };

  const { width, height, fontSize } = sizeMap[size];

  return (
    <View
      style={{
        width,
        height,
        borderRadius: width / 2,
        backgroundColor: colors.green.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: colors.white,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
      }}
    >
      <Text
        style={{
          fontSize,
          fontWeight: '700',
          color: colors.white,
        }}
      >
        {rating.toFixed(1)}
      </Text>
    </View>
  );
};

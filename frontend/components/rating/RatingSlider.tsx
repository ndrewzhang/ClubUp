import React from 'react';
import { View, Text, Slider } from 'react-native';
import { colors } from '../../constants/theme';

interface RatingSliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  showValue?: boolean;
}

export const RatingSlider = ({
  label,
  value,
  onChange,
  min = 0,
  max = 10,
  step = 0.1,
  showValue = true,
}: RatingSliderProps) => {
  return (
    <View style={{ marginVertical: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
        <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal }}>
          {label}
        </Text>
        {showValue && (
          <Text style={{ fontSize: 14, fontWeight: '700', color: colors.green.primary }}>
            {value.toFixed(1)}
          </Text>
        )}
      </View>
      {/* Use a simple numeric input since Slider is not available in Expo */}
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
            width: `${(value / max) * 100}%`,
            backgroundColor: colors.green.primary,
          }}
        />
      </View>
    </View>
  );
};

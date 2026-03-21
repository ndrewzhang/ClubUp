import React, { useRef, useState } from 'react';
import { View, Text, PanResponder, GestureResponderEvent, LayoutChangeEvent } from 'react-native';
import { colors, fonts } from '../../constants/theme';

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
  step = 0.5,
  showValue = true,
}: RatingSliderProps) => {
  const trackWidth = useRef(0);

  const clamp = (v: number) => {
    const stepped = Math.round(v / step) * step;
    return Math.min(max, Math.max(min, parseFloat(stepped.toFixed(2))));
  };

  const valueFromX = (x: number) => {
    const ratio = Math.max(0, Math.min(1, x / trackWidth.current));
    return clamp(min + ratio * (max - min));
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (e: GestureResponderEvent) => {
        onChange(valueFromX(e.nativeEvent.locationX));
      },
      onPanResponderMove: (e: GestureResponderEvent) => {
        onChange(valueFromX(e.nativeEvent.locationX));
      },
    })
  ).current;

  const percent = ((value - min) / (max - min)) * 100;
  const getColor = () => {
    if (value >= 8.5) return colors.gold;
    if (value >= 7) return colors.green.primary;
    if (value >= 5) return colors.green.light;
    return colors.gray.dark;
  };

  return (
    <View style={{ marginVertical: 12 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
        <Text style={{ fontSize: 15, fontWeight: '600', color: colors.charcoal }}>
          {label}
        </Text>
        {showValue && (
          <Text
            style={{
              fontSize: 28,
              fontWeight: '700',
              fontFamily: fonts.serif,
              color: getColor(),
            }}
          >
            {value.toFixed(1)}
          </Text>
        )}
      </View>

      {/* Track */}
      <View
        style={{ paddingVertical: 12 }}
        onLayout={(e: LayoutChangeEvent) => {
          trackWidth.current = e.nativeEvent.layout.width;
        }}
        {...panResponder.panHandlers}
      >
        <View
          style={{
            height: 6,
            backgroundColor: colors.gray.light,
            borderRadius: 3,
            overflow: 'visible',
          }}
        >
          {/* Fill */}
          <View
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: `${percent}%`,
              backgroundColor: getColor(),
              borderRadius: 3,
            }}
          />
          {/* Thumb */}
          <View
            style={{
              position: 'absolute',
              top: -7,
              left: `${percent}%`,
              marginLeft: -10,
              width: 20,
              height: 20,
              borderRadius: 10,
              backgroundColor: colors.white,
              borderWidth: 2.5,
              borderColor: getColor(),
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.15,
              shadowRadius: 3,
              elevation: 3,
            }}
          />
        </View>
      </View>

      {/* Min / Max labels */}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 }}>
        <Text style={{ fontSize: 11, color: colors.gray.dark }}>{min}</Text>
        <Text style={{ fontSize: 11, color: colors.gray.dark }}>{max}</Text>
      </View>
    </View>
  );
};

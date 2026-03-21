import React from 'react';
import { View, ViewStyle } from 'react-native';
import { colors } from '../../constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  noPad?: boolean;
  noMargin?: boolean;
}

export const Card = ({ children, style, noPad = false, noMargin = false }: CardProps) => {
  return (
    <View
      style={[
        {
          backgroundColor: colors.white,
          borderRadius: 16,
          padding: noPad ? 0 : 16,
          marginVertical: 6,
          marginHorizontal: noMargin ? 0 : 16,
          borderWidth: 1,
          borderColor: colors.gray.light,
          overflow: 'hidden',
        },
        style,
      ]}
    >
      {children}
    </View>
  );
};

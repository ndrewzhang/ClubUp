import React from 'react';
import { View, Text } from 'react-native';
import { colors } from '../../constants/theme';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md';
}

export const Badge = ({ label, variant = 'primary', size = 'md' }: BadgeProps) => {
  const variantStyles = {
    primary: { backgroundColor: colors.green.muted },
    success: { backgroundColor: '#D1FAE5' },
    warning: { backgroundColor: '#FEF3C7' },
    error: { backgroundColor: '#FEE2E2' },
  };

  const variantTextStyles = {
    primary: { color: colors.green.primary },
    success: { color: '#047857' },
    warning: { color: '#92400E' },
    error: { color: colors.error },
  };

  const sizeStyles = {
    sm: { paddingVertical: 4, paddingHorizontal: 8 },
    md: { paddingVertical: 6, paddingHorizontal: 12 },
  };

  const textSizeStyles = {
    sm: { fontSize: 12 },
    md: { fontSize: 14 },
  };

  return (
    <View
      style={[
        variantStyles[variant],
        sizeStyles[size],
        { borderRadius: 6, alignSelf: 'flex-start' },
      ]}
    >
      <Text
        style={[
          {
            fontWeight: '600',
          },
          variantTextStyles[variant],
          textSizeStyles[size],
        ]}
      >
        {label}
      </Text>
    </View>
  );
};

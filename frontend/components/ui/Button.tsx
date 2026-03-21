import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../../constants/theme';

interface ButtonProps {
  onPress: () => void;
  children: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  style?: ViewStyle;
}

export const Button = ({
  onPress,
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  style,
}: ButtonProps) => {
  const variantStyles = {
    primary: { backgroundColor: colors.green.primary },
    secondary: { backgroundColor: colors.green.light },
    outline: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.green.primary },
  };

  const sizeStyles = {
    sm: { paddingVertical: 8, paddingHorizontal: 12, minHeight: 32 },
    md: { paddingVertical: 12, paddingHorizontal: 16, minHeight: 44 },
    lg: { paddingVertical: 16, paddingHorizontal: 20, minHeight: 48 },
  };

  const textColorStyles = {
    primary: { color: colors.white },
    secondary: { color: colors.white },
    outline: { color: colors.green.primary },
  };

  const textSizeStyles = {
    sm: { fontSize: 12, fontWeight: '600' as const },
    md: { fontSize: 16, fontWeight: '600' as const },
    lg: { fontSize: 18, fontWeight: '600' as const },
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.7}
      style={[
        StyleSheet.create(variantStyles)[variant],
        sizeStyles[size],
        { borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
        disabled && { opacity: 0.5 },
        style,
      ]}
    >
      <Text
        style={[
          {
            textAlign: 'center',
          },
          textColorStyles[variant],
          textSizeStyles[size],
        ]}
      >
        {children}
      </Text>
    </TouchableOpacity>
  );
};

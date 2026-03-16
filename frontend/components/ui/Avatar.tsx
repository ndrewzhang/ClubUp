import React from 'react';
import { Image, View, Text } from 'react-native';
import { colors } from '../../constants/theme';

interface AvatarProps {
  uri?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  hasNotification?: boolean;
}

export const Avatar = ({ uri, initials = 'A', size = 'md', hasNotification = false }: AvatarProps) => {
  const sizeMap = {
    sm: { width: 32, height: 32, fontSize: 12 },
    md: { width: 44, height: 44, fontSize: 14 },
    lg: { width: 60, height: 60, fontSize: 16 },
    xl: { width: 80, height: 80, fontSize: 20 },
  };

  const { width, height, fontSize } = sizeMap[size];

  return (
    <View style={{ position: 'relative' }}>
      {uri ? (
        <Image
          source={{ uri }}
          style={{
            width,
            height,
            borderRadius: width / 2,
            backgroundColor: colors.gray.light,
          }}
        />
      ) : (
        <View
          style={{
            width,
            height,
            borderRadius: width / 2,
            backgroundColor: colors.green.primary,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              fontSize,
              fontWeight: '600',
              color: colors.white,
            }}
          >
            {initials}
          </Text>
        </View>
      )}
      {hasNotification && (
        <View
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: width * 0.3,
            height: width * 0.3,
            borderRadius: width * 0.15,
            backgroundColor: colors.green.primary,
            borderWidth: 2,
            borderColor: colors.white,
          }}
        />
      )}
    </View>
  );
};

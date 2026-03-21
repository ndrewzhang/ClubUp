import React from 'react';
import { Image, View, Text } from 'react-native';
import { colors } from '../../constants/theme';

interface AvatarProps {
  uri?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  hasNotification?: boolean;
  showRing?: boolean;
  ringColor?: string;
}

export const Avatar = ({
  uri,
  initials = 'A',
  size = 'md',
  hasNotification = false,
  showRing = false,
  ringColor,
}: AvatarProps) => {
  const sizeMap = {
    sm: { width: 32, height: 32, fontSize: 12 },
    md: { width: 44, height: 44, fontSize: 14 },
    lg: { width: 56, height: 56, fontSize: 16 },
    xl: { width: 80, height: 80, fontSize: 22 },
  };

  const { width, height, fontSize } = sizeMap[size];
  const ringWidth = 2;
  const ringGap = 2;
  const outerSize = width + (ringWidth + ringGap) * 2;

  return (
    <View
      style={{
        position: 'relative',
        width: showRing ? outerSize : width,
        height: showRing ? outerSize : height,
      }}
    >
      {showRing && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: outerSize,
            height: outerSize,
            borderRadius: outerSize / 2,
            borderWidth: ringWidth,
            borderColor: ringColor || colors.green.primary,
          }}
        />
      )}
      <View
        style={{
          position: 'absolute',
          top: showRing ? ringWidth + ringGap : 0,
          left: showRing ? ringWidth + ringGap : 0,
        }}
      >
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
            <Text style={{ fontSize, fontWeight: '600', color: colors.white }}>
              {initials}
            </Text>
          </View>
        )}
      </View>

      {hasNotification && (
        <View
          style={{
            position: 'absolute',
            bottom: showRing ? ringWidth + ringGap : 0,
            right: showRing ? ringWidth + ringGap : 0,
            width: width * 0.28,
            height: width * 0.28,
            borderRadius: width * 0.14,
            backgroundColor: colors.green.primary,
            borderWidth: 2,
            borderColor: colors.white,
          }}
        />
      )}
    </View>
  );
};

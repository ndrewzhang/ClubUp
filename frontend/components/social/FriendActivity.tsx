import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Avatar } from '../ui/Avatar';
import { colors } from '../../constants/theme';
import { User } from '../../types';

interface FriendActivityProps {
  friend: User;
  onPress: () => void;
  hasPlayedRecently?: boolean;
}

export const FriendActivity = ({
  friend,
  onPress,
  hasPlayedRecently = false,
}: FriendActivityProps) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <View
        style={{
          alignItems: 'center',
          gap: 8,
          marginRight: 12,
        }}
      >
        <View style={{ position: 'relative' }}>
          <Avatar uri={friend.avatarUrl} size="lg" />
          {hasPlayedRecently && (
            <View
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: 16,
                height: 16,
                borderRadius: 8,
                backgroundColor: colors.green.primary,
                borderWidth: 2,
                borderColor: colors.white,
              }}
            />
          )}
        </View>
        <Text
          style={{
            fontSize: 11,
            fontWeight: '600',
            color: colors.charcoal,
            textAlign: 'center',
            width: 80,
          }}
          numberOfLines={2}
        >
          {friend.displayName.split(' ')[0]}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

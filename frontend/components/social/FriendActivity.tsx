import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Avatar } from '../ui/Avatar';
import { colors } from '../../constants/theme';
import { User } from '../../types';

interface FriendActivityProps {
  friend: User;
  onPress: () => void;
  hasPlayedRecently?: boolean;
  recentScore?: number;
}

export const FriendActivity = ({
  friend,
  onPress,
  hasPlayedRecently = false,
  recentScore,
}: FriendActivityProps) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={{ alignItems: 'center', gap: 6, marginRight: 18, width: 66 }}>
        <View style={{ position: 'relative' }}>
          <Avatar
            uri={friend.avatarUrl}
            size="lg"
            showRing={hasPlayedRecently}
            ringColor={colors.green.primary}
          />
          {recentScore !== undefined && (
            <View
              style={{
                position: 'absolute',
                top: -3,
                right: -5,
                backgroundColor: colors.gold,
                borderRadius: 10,
                paddingHorizontal: 4,
                paddingVertical: 2,
                borderWidth: 1.5,
                borderColor: colors.white,
                minWidth: 26,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 9, fontWeight: '700', color: colors.white }}>
                {recentScore.toFixed(1)}
              </Text>
            </View>
          )}
        </View>
        <Text
          style={{
            fontSize: 11,
            fontWeight: '500',
            color: colors.charcoal,
            textAlign: 'center',
          }}
          numberOfLines={1}
        >
          {friend.displayName.split(' ')[0]}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

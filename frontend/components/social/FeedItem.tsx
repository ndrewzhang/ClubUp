import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Card } from '../ui/Card';
import { Avatar } from '../ui/Avatar';
import { colors } from '../../constants/theme';
import { VibeTag } from '../ui/VibeTag';
import { FeedItem as FeedItemType } from '../../types';
import { formatTimeAgo } from '../../utils/helpers';

interface FeedItemProps {
  item: FeedItemType;
  userName: string;
  userAvatar: string;
  courseImage?: string;
  onPress: () => void;
}

export const FeedItemComponent = ({
  item,
  userName,
  userAvatar,
  courseImage,
  onPress,
}: FeedItemProps) => {
  const getActionText = () => {
    switch (item.type) {
      case 'new_rating':
        return `rated ${item.courseName}`;
      case 'new_rank':
        return `ranked ${item.courseName}`;
      case 'want_to_play':
        return `wants to play ${item.courseName}`;
      case 'milestone':
        return item.milestone || 'reached a milestone';
      default:
        return `played ${item.courseName}`;
    }
  };

  return (
    <TouchableOpacity onPress={onPress}>
      <Card>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <Avatar uri={userAvatar} size="md" />
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={{ fontSize: 14, fontWeight: '700', color: colors.charcoal }}>
              {userName}
            </Text>
            <Text style={{ fontSize: 12, color: colors.gray.dark }}>
              {getActionText()}
            </Text>
          </View>
          <Text style={{ fontSize: 11, color: colors.gray.mid }}>
            {formatTimeAgo(item.timestamp)}
          </Text>
        </View>

        {courseImage && item.type !== 'want_to_play' && item.type !== 'milestone' && (
          <Image
            source={{ uri: courseImage }}
            style={{
              width: '100%',
              height: 120,
              borderRadius: 8,
              marginBottom: 12,
            }}
          />
        )}

        {item.rating && (
          <View
            style={{
              backgroundColor: colors.green.muted,
              borderLeftWidth: 4,
              borderLeftColor: colors.green.primary,
              paddingVertical: 8,
              paddingHorizontal: 12,
              marginBottom: 12,
              borderRadius: 4,
            }}
          >
            <Text
              style={{
                fontSize: 24,
                fontWeight: '700',
                color: colors.green.primary,
              }}
            >
              {item.rating.toFixed(1)}/10
            </Text>
          </View>
        )}

        {item.vibes && item.vibes.length > 0 && (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 }}>
            {item.vibes.map((vibe) => (
              <VibeTag key={vibe} vibe={vibe} />
            ))}
          </View>
        )}

        {item.note && (
          <Text
            style={{
              fontSize: 13,
              color: colors.charcoal,
              fontStyle: 'italic',
              lineHeight: 18,
            }}
          >
            "{item.note}"
          </Text>
        )}
      </Card>
    </TouchableOpacity>
  );
};

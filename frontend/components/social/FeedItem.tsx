import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Avatar } from '../ui/Avatar';
import { colors, fonts } from '../../constants/theme';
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
      case 'new_rating': return 'rated';
      case 'new_rank': return 'ranked';
      case 'want_to_play': return 'wants to play';
      case 'milestone': return '';
      default: return 'played';
    }
  };

  const isMilestone = item.type === 'milestone';
  const showImage = !!courseImage && !isMilestone && item.type !== 'want_to_play';

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.95} style={styles.container}>
      {/* User row */}
      <View style={styles.header}>
        <Avatar uri={userAvatar} size="sm" />
        <View style={styles.headerText}>
          <Text style={styles.headerLine} numberOfLines={2}>
            <Text style={styles.userName}>{userName}</Text>
            <Text style={styles.actionText}>
              {' '}{getActionText()}{item.courseName ? ` ${item.courseName}` : ''}
            </Text>
          </Text>
        </View>
        <Text style={styles.timestamp}>{formatTimeAgo(item.timestamp)}</Text>
      </View>

      {/* Course image */}
      {showImage && (
        <Image
          source={{ uri: courseImage }}
          style={styles.courseImage}
          resizeMode="cover"
        />
      )}

      {/* Milestone banner */}
      {isMilestone && (
        <View style={styles.milestoneBanner}>
          <Text style={styles.milestoneEmoji}>🏆</Text>
          <Text style={styles.milestoneText}>{item.milestone}</Text>
        </View>
      )}

      {/* Rating row — the hero element */}
      {item.rating !== undefined && (
        <View style={styles.ratingRow}>
          <Text style={styles.ratingNumber}>{item.rating.toFixed(1)}</Text>
          <Text style={styles.ratingDenom}>/10</Text>
          {item.vibes && item.vibes.length > 0 && (
            <View style={styles.vibesList}>
              {item.vibes.slice(0, 2).map((vibe) => (
                <VibeTag key={vibe} vibe={vibe} compact />
              ))}
            </View>
          )}
        </View>
      )}

      {/* Note */}
      {item.note && (
        <Text style={styles.noteText}>"{item.note}"</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.gray.light,
    overflow: 'hidden',
    padding: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    gap: 10,
  },
  headerText: {
    flex: 1,
  },
  headerLine: {
    lineHeight: 19,
  },
  userName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.charcoal,
  },
  actionText: {
    fontSize: 13,
    color: colors.gray.dark,
  },
  timestamp: {
    fontSize: 11,
    color: colors.gray.mid,
    flexShrink: 0,
    marginTop: 2,
  },
  courseImage: {
    width: '100%',
    height: 190,
    borderRadius: 10,
    marginBottom: 12,
    backgroundColor: colors.gray.lighter,
  },
  milestoneBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cream,
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    gap: 12,
  },
  milestoneEmoji: {
    fontSize: 28,
  },
  milestoneText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.charcoal,
    flex: 1,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  ratingNumber: {
    fontSize: 42,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.gold,
    lineHeight: 48,
  },
  ratingDenom: {
    fontSize: 16,
    color: colors.gray.dark,
    marginTop: 14,
    marginLeft: 3,
    marginRight: 12,
  },
  vibesList: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  noteText: {
    fontSize: 13,
    color: colors.gray.dark,
    fontStyle: 'italic',
    lineHeight: 19,
    marginTop: 4,
  },
});

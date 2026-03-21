import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { colors } from '../../constants/theme';
import { getVibeIcon } from '../../utils/helpers';

interface VibeTagProps {
  vibe: string;
  onPress?: () => void;
  selected?: boolean;
  compact?: boolean;
}

const vibeLabels: Record<string, string> = {
  bucket_list: 'Bucket List',
  hidden_gem: 'Hidden Gem',
  overrated: 'Overrated',
  worth_the_hype: 'Worth the Hype',
  best_value: 'Best Value',
  walking_only: 'Walking Only',
  best_greens: 'Best Greens',
  underrated: 'Underrated',
  resort_vibes: 'Resort Vibes',
  links_style: 'Links Style',
};

export const VibeTag = ({ vibe, onPress, selected = false, compact = false }: VibeTagProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      style={{
        backgroundColor: selected ? colors.green.primary : colors.green.muted,
        borderRadius: 20,
        paddingHorizontal: compact ? 8 : 10,
        paddingVertical: compact ? 3 : 5,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginRight: 6,
        marginBottom: 6,
      }}
    >
      <Text style={{ fontSize: compact ? 10 : 12 }}>{getVibeIcon(vibe)}</Text>
      <Text
        style={{
          fontWeight: '500',
          fontSize: compact ? 11 : 12,
          color: selected ? colors.white : colors.green.primary,
          letterSpacing: 0.1,
        }}
      >
        {vibeLabels[vibe] || vibe}
      </Text>
    </TouchableOpacity>
  );
};

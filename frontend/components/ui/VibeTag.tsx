import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { colors } from '../../constants/theme';
import { getVibeIcon } from '../../utils/helpers';

interface VibeTagProps {
  vibe: string;
  onPress?: () => void;
  selected?: boolean;
}

export const VibeTag = ({ vibe, onPress, selected = false }: VibeTagProps) => {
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

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: selected ? colors.green.primary : colors.green.muted,
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginRight: 8,
        marginBottom: 8,
      }}
    >
      <Text style={{ fontSize: 16 }}>{getVibeIcon(vibe)}</Text>
      <Text
        style={{
          fontWeight: '600',
          fontSize: 12,
          color: selected ? colors.white : colors.green.primary,
        }}
      >
        {vibeLabels[vibe] || vibe}
      </Text>
    </TouchableOpacity>
  );
};

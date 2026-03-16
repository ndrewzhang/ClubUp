import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { VibeTag } from '../ui/VibeTag';
import { colors } from '../../constants/theme';
import { CourseVibe } from '../../types';

const VIBE_OPTIONS: CourseVibe[] = [
  'bucket_list',
  'hidden_gem',
  'overrated',
  'worth_the_hype',
  'best_value',
  'walking_only',
  'best_greens',
  'underrated',
  'resort_vibes',
  'links_style',
];

interface VibeselectorProps {
  selected: CourseVibe[];
  onChange: (vibes: CourseVibe[]) => void;
}

export const VibeSelector = ({ selected, onChange }: VibeselectorProps) => {
  const toggleVibe = (vibe: CourseVibe) => {
    if (selected.includes(vibe)) {
      onChange(selected.filter((v) => v !== vibe));
    } else {
      onChange([...selected, vibe]);
    }
  };

  return (
    <View>
      <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 12 }}>
        How does this course vibe?
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {VIBE_OPTIONS.map((vibe) => (
          <VibeTag
            key={vibe}
            vibe={vibe}
            selected={selected.includes(vibe)}
            onPress={() => toggleVibe(vibe)}
          />
        ))}
      </View>
    </View>
  );
};

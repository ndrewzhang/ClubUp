import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { Button } from '../ui/Button';
import { RatingSlider } from './RatingSlider';
import { VibeSelector } from './VibeSelector';
import { colors } from '../../constants/theme';
import { CourseVibe } from '../../types';

interface PostRoundSheetProps {
  courseName: string;
  onSubmit: (data: {
    rating: number;
    conditionRating: number;
    valueRating: number;
    vibes: CourseVibe[];
    note: string;
  }) => void;
  onClose: () => void;
}

export const PostRoundSheet = ({ courseName, onSubmit, onClose }: PostRoundSheetProps) => {
  const [step, setStep] = useState(1);
  const [rating, setRating] = useState(7.5);
  const [conditionRating, setConditionRating] = useState(7.5);
  const [valueRating, setValueRating] = useState(7.5);
  const [vibes, setVibes] = useState<CourseVibe[]>([]);
  const [note, setNote] = useState('');

  const handleNext = () => {
    if (step < 6) {
      setStep(step + 1);
    } else {
      onSubmit({ rating, conditionRating, valueRating, vibes, note });
    }
  };

  const handlePrev = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingHorizontal: 16,
          paddingVertical: 12,
          borderBottomWidth: 1,
          borderBottomColor: colors.gray.light,
        }}
      >
        <Text style={{ fontSize: 14, fontWeight: '600', color: colors.gray.dark }}>
          Step {step} of 6
        </Text>
        <TouchableOpacity onPress={onClose}>
          <Text style={{ fontSize: 18, color: colors.charcoal }}>✕</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1, paddingHorizontal: 16, paddingVertical: 20 }}>
        <Text
          style={{
            fontSize: 16,
            fontWeight: '600',
            color: colors.charcoal,
            marginBottom: 20,
          }}
        >
          Reviewing {courseName}
        </Text>

        {step === 1 && (
          <View>
            <Text style={{ fontSize: 32, fontWeight: '700', color: colors.green.primary, marginBottom: 20 }}>
              {rating.toFixed(1)}/10
            </Text>
            <RatingSlider
              label="Overall Rating"
              value={rating}
              onChange={setRating}
              max={10}
            />
          </View>
        )}

        {step === 2 && (
          <View>
            <RatingSlider
              label="Greens Condition"
              value={conditionRating}
              onChange={setConditionRating}
            />
          </View>
        )}

        {step === 3 && (
          <View>
            <RatingSlider
              label="Value for Money"
              value={valueRating}
              onChange={setValueRating}
            />
          </View>
        )}

        {step === 4 && (
          <View>
            <VibeSelector selected={vibes} onChange={setVibes} />
          </View>
        )}

        {step === 5 && (
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 12 }}>
              Add a note
            </Text>
            <TextInput
              placeholder="What's one thing that stood out?"
              value={note}
              onChangeText={setNote}
              multiline
              numberOfLines={4}
              style={{
                borderWidth: 1,
                borderColor: colors.gray.light,
                borderRadius: 8,
                padding: 12,
                fontSize: 14,
                color: colors.charcoal,
              }}
            />
          </View>
        )}

        {step === 6 && (
          <View>
            <Text style={{ fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 12 }}>
              Where does this rank in your list?
            </Text>
            <Text style={{ fontSize: 12, color: colors.gray.dark, fontStyle: 'italic' }}>
              You'll order it on the next screen
            </Text>
          </View>
        )}
      </ScrollView>

      <View
        style={{
          flexDirection: 'row',
          gap: 12,
          paddingHorizontal: 16,
          paddingVertical: 16,
          borderTopWidth: 1,
          borderTopColor: colors.gray.light,
        }}
      >
        <TouchableOpacity
          onPress={handlePrev}
          disabled={step === 1}
          style={{ flex: 1 }}
        >
          <View
            style={{
              paddingVertical: 12,
              alignItems: 'center',
              opacity: step === 1 ? 0.5 : 1,
            }}
          >
            <Text style={{ color: colors.green.primary, fontWeight: '600' }}>Back</Text>
          </View>
        </TouchableOpacity>

        <View style={{ flex: 1 }}>
          <Button
            onPress={handleNext}
            variant="primary"
            size="md"
          >
            {step === 6 ? 'Submit' : 'Next'}
          </Button>
        </View>
      </View>
    </View>
  );
};

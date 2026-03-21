import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '../ui/Button';
import { RatingSlider } from './RatingSlider';
import { VibeSelector } from './VibeSelector';
import { colors, fonts } from '../../constants/theme';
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

const STEPS = [
  { title: 'Overall Rating', subtitle: 'How was the overall experience?' },
  { title: 'Course Condition', subtitle: 'How were the greens and fairways?' },
  { title: 'Value for Money', subtitle: 'Was it worth the price?' },
  { title: 'Vibe Check', subtitle: 'How does this course feel?' },
  { title: 'Leave a Note', subtitle: 'What stood out about this round?' },
  { title: 'Confirm & Rank', subtitle: 'Ready to add this to your list?' },
];

export const PostRoundSheet = ({ courseName, onSubmit, onClose }: PostRoundSheetProps) => {
  const [step, setStep] = useState(1);
  const [rating, setRating] = useState(7.5);
  const [conditionRating, setConditionRating] = useState(7.5);
  const [valueRating, setValueRating] = useState(7.5);
  const [vibes, setVibes] = useState<CourseVibe[]>([]);
  const [note, setNote] = useState('');

  const totalSteps = STEPS.length;
  const currentStep = STEPS[step - 1];

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onSubmit({ rating, conditionRating, valueRating, vibes, note });
    }
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
          <Ionicons name="close" size={20} color={colors.charcoal} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.courseName} numberOfLines={1}>{courseName}</Text>
          <Text style={styles.stepLabel}>Step {step} of {totalSteps}</Text>
        </View>
        <View style={{ width: 36 }} />
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${(step / totalSteps) * 100}%` }]} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentInner}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.stepTitle}>{currentStep.title}</Text>
        <Text style={styles.stepSubtitle}>{currentStep.subtitle}</Text>

        {step === 1 && (
          <RatingSlider
            label="Overall"
            value={rating}
            onChange={setRating}
            max={10}
          />
        )}

        {step === 2 && (
          <RatingSlider
            label="Greens & Conditions"
            value={conditionRating}
            onChange={setConditionRating}
          />
        )}

        {step === 3 && (
          <RatingSlider
            label="Value for Money"
            value={valueRating}
            onChange={setValueRating}
          />
        )}

        {step === 4 && (
          <VibeSelector selected={vibes} onChange={setVibes} />
        )}

        {step === 5 && (
          <TextInput
            placeholder="What's one thing that stood out?"
            placeholderTextColor={colors.gray.mid}
            value={note}
            onChangeText={setNote}
            multiline
            numberOfLines={5}
            style={styles.noteInput}
            textAlignVertical="top"
          />
        )}

        {step === 6 && (
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Overall</Text>
              <Text style={styles.summaryValue}>{rating.toFixed(1)}</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Conditions</Text>
              <Text style={styles.summaryValue}>{conditionRating.toFixed(1)}</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Value</Text>
              <Text style={styles.summaryValue}>{valueRating.toFixed(1)}</Text>
            </View>
            {vibes.length > 0 && (
              <>
                <View style={styles.summaryDivider} />
                <Text style={styles.summaryLabel}>Vibes</Text>
                <Text style={styles.summaryVibes}>{vibes.join(', ')}</Text>
              </>
            )}
            {note.length > 0 && (
              <>
                <View style={styles.summaryDivider} />
                <Text style={styles.noteQuote}>"{note}"</Text>
              </>
            )}
          </View>
        )}
      </ScrollView>

      {/* Navigation */}
      <View style={styles.nav}>
        <TouchableOpacity
          onPress={handlePrev}
          disabled={step === 1}
          style={[styles.backBtn, step === 1 && styles.backBtnDisabled]}
        >
          <Ionicons name="arrow-back" size={18} color={step === 1 ? colors.gray.mid : colors.green.primary} />
          <Text style={[styles.backBtnText, step === 1 && styles.backBtnTextDisabled]}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleNext} style={styles.nextBtn}>
          <Text style={styles.nextBtnText}>{step === totalSteps ? 'Submit' : 'Continue'}</Text>
          {step < totalSteps && (
            <Ionicons name="arrow-forward" size={18} color={colors.white} />
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gray.lighter,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  courseName: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.charcoal,
  },
  stepLabel: {
    fontSize: 11,
    color: colors.gray.dark,
    marginTop: 1,
  },
  progressTrack: {
    height: 3,
    backgroundColor: colors.gray.light,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.green.primary,
    borderRadius: 2,
  },
  content: {
    flex: 1,
  },
  contentInner: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 24,
  },
  stepTitle: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.charcoal,
    marginBottom: 4,
  },
  stepSubtitle: {
    fontSize: 14,
    color: colors.gray.dark,
    marginBottom: 28,
    lineHeight: 20,
  },
  noteInput: {
    borderWidth: 1,
    borderColor: colors.gray.light,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: colors.charcoal,
    lineHeight: 22,
    minHeight: 130,
    backgroundColor: colors.gray.lighter,
  },
  summary: {
    borderWidth: 1,
    borderColor: colors.gray.light,
    borderRadius: 14,
    padding: 16,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.gray.dark,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.green.primary,
  },
  summaryDivider: {
    height: 1,
    backgroundColor: colors.gray.light,
    marginVertical: 4,
  },
  summaryVibes: {
    fontSize: 13,
    color: colors.charcoal,
    marginTop: 4,
    lineHeight: 18,
  },
  noteQuote: {
    fontSize: 14,
    fontStyle: 'italic',
    color: colors.gray.dark,
    lineHeight: 20,
    paddingVertical: 4,
  },
  nav: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: colors.gray.light,
    gap: 12,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.gray.light,
  },
  backBtnDisabled: {
    opacity: 0.4,
  },
  backBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.green.primary,
  },
  backBtnTextDisabled: {
    color: colors.gray.mid,
  },
  nextBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.green.primary,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
  },
  nextBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.white,
  },
});

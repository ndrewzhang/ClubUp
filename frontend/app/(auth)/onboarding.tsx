import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../components/ui/Button';
import { colors } from '../../constants/theme';

const PERSONALITY_OPTIONS = [
  { id: 'links_purist', label: 'Links Purist', desc: 'Classic courses' },
  { id: 'muni_hunter', label: 'Muni Hunter', desc: 'Best value' },
  { id: 'resort_chaser', label: 'Resort Chaser', desc: 'Luxury' },
  { id: 'bucket_lister', label: 'Bucket Lister', desc: 'Top courses' },
  { id: 'local_legend', label: 'Local Legend', desc: 'All courses' },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [personality, setPersonality] = useState('');

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream }}>
      <ScrollView style={{ flex: 1, paddingHorizontal: 24, paddingVertical: 40 }}>
        {step === 1 && (
          <View>
            <Text style={{ fontSize: 28, fontWeight: '700', color: colors.charcoal, marginBottom: 12 }}>
              Rate a Course
            </Text>
            <Text style={{ fontSize: 16, color: colors.gray.dark, marginBottom: 40 }}>
              Start by rating your favorite course.
            </Text>
            <View style={{ backgroundColor: colors.green.muted, padding: 20, borderRadius: 12, height: 180, justifyContent: 'center' }}>
              <Text style={{ fontSize: 14, color: colors.green.primary, textAlign: 'center' }}>
                [Rating UI]
              </Text>
            </View>
          </View>
        )}

        {step === 2 && (
          <View>
            <Text style={{ fontSize: 28, fontWeight: '700', color: colors.charcoal, marginBottom: 12 }}>
              Connect Friends
            </Text>
            <Text style={{ fontSize: 16, color: colors.gray.dark, marginBottom: 40 }}>
              See what friends are playing.
            </Text>
            <View style={{ backgroundColor: colors.green.muted, padding: 20, borderRadius: 12, height: 180, justifyContent: 'center' }}>
              <Text style={{ fontSize: 14, color: colors.green.primary, textAlign: 'center' }}>
                [Friends UI]
              </Text>
            </View>
          </View>
        )}

        {step === 3 && (
          <View>
            <Text style={{ fontSize: 28, fontWeight: '700', color: colors.charcoal, marginBottom: 12 }}>
              Discover Courses
            </Text>
            <Text style={{ fontSize: 16, color: colors.gray.dark, marginBottom: 40 }}>
              Explore courses for your style.
            </Text>
            <View style={{ backgroundColor: colors.green.muted, padding: 20, borderRadius: 12, height: 180, justifyContent: 'center' }}>
              <Text style={{ fontSize: 14, color: colors.green.primary, textAlign: 'center' }}>
                [Discovery Map]
              </Text>
            </View>
          </View>
        )}

        {step === 4 && (
          <View>
            <Text style={{ fontSize: 28, fontWeight: '700', color: colors.charcoal, marginBottom: 20 }}>
              Golf Style
            </Text>
            {PERSONALITY_OPTIONS.map((opt) => (
              <TouchableOpacity
                key={opt.id}
                onPress={() => setPersonality(opt.id)}
                style={{
                  paddingVertical: 16,
                  paddingHorizontal: 16,
                  marginBottom: 12,
                  borderRadius: 12,
                  backgroundColor: personality === opt.id ? colors.green.primary : colors.white,
                  borderWidth: personality === opt.id ? 0 : 1,
                  borderColor: colors.gray.light,
                }}
              >
                <Text style={{ fontSize: 16, fontWeight: '600', color: personality === opt.id ? colors.white : colors.charcoal }}>
                  {opt.label}
                </Text>
                <Text style={{ fontSize: 12, color: personality === opt.id ? colors.cream : colors.gray.dark, marginTop: 4 }}>
                  {opt.desc}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </ScrollView>

      <View style={{ paddingHorizontal: 24, paddingVertical: 16, borderTopWidth: 1, borderTopColor: colors.gray.light }}>
        <View style={{ flexDirection: 'row', gap: 12, marginBottom: 16 }}>
          {[1, 2, 3, 4].map((num) => (
            <View
              key={num}
              style={{
                height: 4,
                flex: 1,
                borderRadius: 2,
                backgroundColor: step >= num ? colors.green.primary : colors.gray.light,
              }}
            />
          ))}
        </View>

        {step < 4 ? (
          <Button onPress={() => setStep(step + 1)} variant="primary" size="lg">
            Next
          </Button>
        ) : (
          <Button
            onPress={() => {
              router.replace('/(tabs)');
            }}
            variant="primary"
            size="lg"
          >
            Get Started
          </Button>
        )}
      </View>
    </View>
  );
}

import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { api } from '../../lib/api';
import { VibeSelector } from '../../components/rating/VibeSelector';
import { RatingSlider } from '../../components/rating/RatingSlider';
import { colors, fonts } from '../../constants/theme';
import { CourseVibe } from '../../types';

export default function EditEntryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [courseName, setCourseName] = useState('');
  const [rating, setRating] = useState(7.5);
  const [notes, setNotes] = useState('');
  const [vibes, setVibes] = useState<CourseVibe[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get('/api/entries').then((res) => {
      const entry = (res.data.entries ?? []).find((e: any) => e.id === id);
      if (entry) {
        setCourseName(entry.course_name);
        setRating(entry.rating);
        setNotes(entry.notes ?? '');
        setVibes((entry.vibes ?? []) as CourseVibe[]);
      }
    }).catch(() => {}).finally(() => setLoading(false));
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.put(`/api/entries/${id}`, {
        rating,
        notes: notes.trim() || undefined,
        vibes,
      });
      router.back();
    } catch (err: any) {
      Alert.alert('Error', err.response?.data?.error ?? err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.white }}>
        <ActivityIndicator color={colors.green.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.content}>
        <Text style={styles.courseName}>{courseName}</Text>

        <View style={styles.section}>
          <RatingSlider label="Overall Rating" value={rating} onChange={setRating} max={10} />
        </View>

        <View style={styles.section}>
          <VibeSelector selected={vibes} onChange={setVibes} />
        </View>

        <View style={styles.section}>
          <Text style={styles.fieldLabel}>Notes</Text>
          <TextInput
            style={styles.notesInput}
            value={notes}
            onChangeText={setNotes}
            placeholder="What stood out about this round?"
            placeholderTextColor={colors.gray.mid}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={saving}>
          {saving ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.saveBtnText}>Save Changes</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  content: { padding: 24, gap: 24 },
  courseName: {
    fontSize: 22,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.charcoal,
    marginBottom: 4,
  },
  section: {
    borderTopWidth: 1,
    borderTopColor: colors.gray.light,
    paddingTop: 20,
  },
  fieldLabel: { fontSize: 14, fontWeight: '600', color: colors.charcoal, marginBottom: 10 },
  notesInput: {
    borderWidth: 1.5,
    borderColor: colors.gray.light,
    borderRadius: 12,
    padding: 14,
    fontSize: 15,
    color: colors.charcoal,
    lineHeight: 22,
    minHeight: 110,
    backgroundColor: colors.gray.lighter,
  },
  saveBtn: {
    backgroundColor: colors.green.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveBtnText: { fontSize: 16, fontWeight: '700', color: colors.white },
});

import { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { api } from '../lib/api';
import { colors } from '../constants/theme';

export default function EditProfileScreen() {
  const router = useRouter();
  const [form, setForm] = useState({
    display_name: '',
    bio: '',
    home_course: '',
    handicap: '',
  });
  const [loading, setLoading] = useState(false);
  const [initialLoaded, setInitialLoaded] = useState(false);

  // Load current profile on mount
  useEffect(() => {
    api.get('/api/users/me').then((res) => {
      const p = res.data;
      setForm({
        display_name: p.display_name ?? '',
        bio: p.bio ?? '',
        home_course: p.home_course ?? '',
        handicap: p.handicap != null ? String(p.handicap) : '',
      });
      setInitialLoaded(true);
    });
  }, []);

  const handleSave = async () => {
    setLoading(true);
    try {
      const payload: Record<string, any> = {};
      if (form.display_name.trim()) payload.display_name = form.display_name.trim();
      if (form.bio.trim()) payload.bio = form.bio.trim();
      if (form.home_course.trim()) payload.home_course = form.home_course.trim();
      if (form.handicap.trim()) {
        const hc = parseFloat(form.handicap);
        if (!isNaN(hc)) payload.handicap = hc;
      }
      await api.put('/api/users/me', payload);
      router.back();
    } catch (err: any) {
      Alert.alert('Error', err.response?.data?.error ?? err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!initialLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.white }}>
        <ActivityIndicator color={colors.green.primary} />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.content}>
        <View style={styles.field}>
          <Text style={styles.label}>Display Name</Text>
          <TextInput
            style={styles.input}
            value={form.display_name}
            onChangeText={(v) => setForm({ ...form, display_name: v })}
            placeholder="Your name"
            placeholderTextColor={colors.gray.mid}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Bio</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            value={form.bio}
            onChangeText={(v) => setForm({ ...form, bio: v })}
            placeholder="Tell golfers about yourself"
            placeholderTextColor={colors.gray.mid}
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Home Course</Text>
          <TextInput
            style={styles.input}
            value={form.home_course}
            onChangeText={(v) => setForm({ ...form, home_course: v })}
            placeholder="e.g. Augusta National"
            placeholderTextColor={colors.gray.mid}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Handicap</Text>
          <TextInput
            style={styles.input}
            value={form.handicap}
            onChangeText={(v) => setForm({ ...form, handicap: v })}
            placeholder="e.g. 12.4"
            placeholderTextColor={colors.gray.mid}
            keyboardType="decimal-pad"
          />
        </View>

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={loading}>
          {loading ? (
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
  content: { padding: 24, gap: 20 },
  field: { gap: 6 },
  label: { fontSize: 13, fontWeight: '600', color: colors.charcoal },
  input: {
    borderWidth: 1.5,
    borderColor: colors.gray.light,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 14,
    fontSize: 15,
    color: colors.charcoal,
    backgroundColor: colors.white,
  },
  multiline: { minHeight: 90, paddingTop: 13 },
  saveBtn: {
    backgroundColor: colors.green.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  saveBtnText: { fontSize: 16, fontWeight: '700', color: colors.white },
});

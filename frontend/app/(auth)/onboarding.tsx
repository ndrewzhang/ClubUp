import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '../../constants/theme';
import { api } from '../../lib/api';

export default function OnboardingScreen() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    const trimmed = username.trim().toLowerCase();
    if (!trimmed) return;

    setLoading(true);
    try {
      await api.post('/api/users/me', { username: trimmed });
      router.replace('/(tabs)');
    } catch (err: any) {
      const message = err.response?.data?.error ?? err.message;
      Alert.alert('Error', message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Pick a username</Text>
        <Text style={styles.sub}>This is how other golfers will find you.</Text>

        <TextInput
          style={styles.input}
          placeholder="e.g. tigerwoodsfan"
          placeholderTextColor={colors.gray.dark}
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.btn} onPress={handleCreate} disabled={loading || !username.trim()}>
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.btnText}>Get Started</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.cream },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24, paddingTop: 60 },
  heading: { fontSize: 28, fontWeight: '700', color: colors.charcoal, marginBottom: 8 },
  sub: { fontSize: 16, color: colors.gray.dark, marginBottom: 32 },
  input: {
    borderWidth: 1.5,
    borderColor: colors.gray.light,
    borderRadius: 14,
    paddingVertical: 15,
    paddingHorizontal: 16,
    fontSize: 16,
    color: colors.charcoal,
    backgroundColor: colors.white,
  },
  footer: { paddingHorizontal: 24, paddingVertical: 16, borderTopWidth: 1, borderTopColor: colors.gray.light },
  btn: {
    backgroundColor: colors.green.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnText: { fontSize: 16, fontWeight: '700', color: colors.white },
});

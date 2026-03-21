import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, fonts } from '../../constants/theme';

export default function LoginScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.brand}>ClubUp</Text>
        <Text style={styles.tagline}>Rate courses. Discover with friends.</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          onPress={() => router.push('/(tabs)')}
          style={styles.primaryBtn}
        >
          <Text style={styles.primaryBtnText}>Continue with Demo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.push('/(auth)/onboarding')}
          style={styles.secondaryBtn}
        >
          <Text style={styles.secondaryBtnText}>Take the Tour</Text>
        </TouchableOpacity>

        <Text style={styles.disclaimer}>
          No account required for demo
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingTop: 120,
    paddingBottom: 60,
  },
  hero: {
    gap: 10,
  },
  brand: {
    fontSize: 48,
    fontWeight: '700',
    fontFamily: fonts.serif,
    color: colors.green.primary,
    letterSpacing: -1,
  },
  tagline: {
    fontSize: 18,
    color: colors.gray.dark,
    lineHeight: 26,
  },
  actions: {
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: colors.green.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  primaryBtnText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
  },
  secondaryBtn: {
    borderWidth: 1.5,
    borderColor: colors.green.primary,
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  secondaryBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.green.primary,
  },
  disclaimer: {
    fontSize: 12,
    color: colors.gray.dark,
    textAlign: 'center',
    marginTop: 4,
  },
});

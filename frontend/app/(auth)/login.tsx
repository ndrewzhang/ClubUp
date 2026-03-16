import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '../../components/ui/Button';
import { colors } from '../../constants/theme';

export default function LoginScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, backgroundColor: colors.cream, justifyContent: 'center', paddingHorizontal: 24 }}>
      <Text style={{ fontSize: 32, fontWeight: '700', color: colors.charcoal, marginBottom: 8 }}>
        ClubUp
      </Text>
      <Text style={{ fontSize: 16, color: colors.gray.dark, marginBottom: 40 }}>
        Rate golf courses. Discover with friends.
      </Text>

      <Button
        onPress={() => router.push('/(tabs)')}
        variant="primary"
        size="lg"
        style={{ marginBottom: 16 }}
      >
        Continue with Demo
      </Button>

      <View style={{ alignItems: 'center', marginTop: 20 }}>
        <Text style={{ fontSize: 12, color: colors.gray.dark }}>
          New here?{' '}
          <Text
            style={{ fontWeight: '600', color: colors.green.primary }}
            onPress={() => router.push('/(auth)/onboarding')}
          >
            Take the tour
          </Text>
        </Text>
      </View>
    </View>
  );
}

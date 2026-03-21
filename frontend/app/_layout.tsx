import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { colors } from '../constants/theme';
import { supabase } from '../lib/supabase';
import { api } from '../lib/api';
import { useAuthStore } from '../store/useAuthStore';

function AuthGate() {
  const { session, loading, setSession } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (loading) return;
    const inAuth = segments[0] === '(auth)';
    if (!session && !inAuth) {
      router.replace('/(auth)/login');
    } else if (session && inAuth) {
      // Check if profile exists before going to tabs
      api.get('/api/users/me').then(() => {
        router.replace('/(tabs)');
      }).catch((err) => {
        if (err.response?.status === 404) {
          router.replace('/(auth)/onboarding');
        } else {
          router.replace('/(tabs)');
        }
      });
    }
  }, [session, loading, segments]);

  return null;
}

export default function RootLayout() {
  return (
    <>
      <AuthGate />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: colors.cream },
          headerStyle: { backgroundColor: colors.cream },
          headerTintColor: colors.charcoal,
          headerTitleStyle: { fontWeight: '700', fontSize: 18 },
        }}
      >
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="course/[id]" options={{ title: 'Course Details' }} />
        <Stack.Screen name="player/[id]" options={{ title: 'Player Profile' }} />
        <Stack.Screen name="rate/[courseId]" options={{ title: 'Rate Round' }} />
        <Stack.Screen name="edit-profile" options={{ title: 'Edit Profile' }} />
        <Stack.Screen name="edit-entry/[id]" options={{ title: 'Edit Entry' }} />
      </Stack>
    </>
  );
}

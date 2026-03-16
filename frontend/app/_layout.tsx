import { Stack } from 'expo-router';
import { colors } from '../constants/theme';

export default function RootLayout() {
  return (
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
      <Stack.Screen
        name="course/[id]"
        options={{
          title: 'Course Details',
        }}
      />
      <Stack.Screen
        name="player/[id]"
        options={{
          title: 'Player Profile',
        }}
      />
      <Stack.Screen
        name="rate/[courseId]"
        options={{
          title: 'Rate Round',
        }}
      />
    </Stack>
  );
}

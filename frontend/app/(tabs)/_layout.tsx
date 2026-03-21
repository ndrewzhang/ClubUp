import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Platform, View, Text } from 'react-native';
import { colors } from '../../constants/theme';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

interface TabIconProps {
  activeName: IoniconName;
  inactiveName: IoniconName;
  focused: boolean;
  label: string;
}

function TabIcon({ activeName, inactiveName, focused, label }: TabIconProps) {
  return (
    <View style={{ alignItems: 'center', gap: 3, paddingTop: 4 }}>
      <Ionicons
        name={focused ? activeName : inactiveName}
        size={22}
        color={focused ? colors.green.primary : '#9CA3AF'}
      />
      <Text
        style={{
          fontSize: 10,
          color: focused ? colors.green.primary : '#9CA3AF',
          fontWeight: focused ? '600' : '400',
          letterSpacing: 0.2,
        }}
      >
        {label}
      </Text>
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.gray.light,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 82 : 64,
          paddingBottom: Platform.OS === 'ios' ? 22 : 8,
          paddingTop: 6,
          elevation: 0,
          shadowOpacity: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon activeName="home" inactiveName="home-outline" focused={focused} label="Feed" />
          ),
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon activeName="compass" inactiveName="compass-outline" focused={focused} label="Discover" />
          ),
        }}
      />
      <Tabs.Screen
        name="my-list"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon activeName="list" inactiveName="list-outline" focused={focused} label="My List" />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon activeName="search" inactiveName="search-outline" focused={focused} label="Search" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon activeName="person" inactiveName="person-outline" focused={focused} label="Profile" />
          ),
        }}
      />
    </Tabs>
  );
}

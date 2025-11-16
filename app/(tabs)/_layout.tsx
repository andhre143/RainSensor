import { Tabs, useRouter } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
      }}
    >

      {/* ⭐ HOME TAB → OPENS MODAL */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',

          tabBarButton: ({ onPress, accessibilityState }) => {
            const isSelected = accessibilityState?.selected;

            return (
              <TouchableOpacity
                onPress={() => router.push('/modal')}
                activeOpacity={0.7}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons
                  name="home-outline"
                  size={28}
                  color={isSelected ? Colors[colorScheme ?? 'light'].tint : '#888'}
                />
              </TouchableOpacity>
            );
          },
        }}
      />

      {/* EXPLORE */}
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
          tabBarButton: HapticTab,
          tabBarIcon: ({ color }) => (
            <Ionicons name="paper-plane-outline" size={28} color={color} />
          ),
        }}
      />

      {/* CLOTHES */}
      <Tabs.Screen
        name="clothes"
        options={{
          title: 'Clothes',
          tabBarButton: HapticTab,
          tabBarIcon: ({ color }) => (
            <Ionicons name="shirt-outline" size={28} color={color} />
          ),
        }}
      />

      {/* SETTINGS */}
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarButton: HapticTab,
          tabBarIcon: ({ color }) => (
            <Ionicons name="settings-outline" size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

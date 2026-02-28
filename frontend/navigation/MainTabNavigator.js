import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import HomeScreen from '../screens/HomeScreen';
import UploadScreen from '../screens/UploadScreen';

const Tab = createBottomTabNavigator();

const ACTIVE_COLOR = '#16a37e';
const INACTIVE_COLOR = '#94a3b8';

export default function MainTabNavigator() {
    const insets = useSafeAreaInsets();

    return (
        <Tab.Navigator
            screenOptions={{
                // Shared header style (matches existing green header)
                headerStyle: {
                    backgroundColor: '#16a37e',
                },
                headerTintColor: '#fff',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
                // Tab bar appearance
                tabBarActiveTintColor: ACTIVE_COLOR,
                tabBarInactiveTintColor: INACTIVE_COLOR,
                tabBarStyle: {
                    backgroundColor: '#ffffff',
                    borderTopColor: '#e2e8f0',
                    borderTopWidth: 1,
                    // Dynamically calculate height and padding using OS Safe Area
                    height: 60 + insets.bottom,
                    paddingBottom: insets.bottom > 0 ? insets.bottom : 8,
                    paddingTop: 8,
                },
                tabBarLabelStyle: {
                    fontSize: 11,
                    fontWeight: '600',
                },
            }}
        >
            {/* Home Tab */}
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    title: 'My Stash',
                    tabBarLabel: 'Home',
                    tabBarIcon: ({ focused, color }) => (
                        <Ionicons
                            name={focused ? 'home' : 'home-outline'}
                            size={24}
                            color={color}
                        />
                    ),
                }}
            />

            {/* Upload Tab */}
            <Tab.Screen
                name="Upload"
                component={UploadScreen}
                options={{
                    title: 'Upload Memory',
                    tabBarLabel: 'Upload',
                    tabBarIcon: ({ focused }) => (
                        <Ionicons
                            name={focused ? 'add-circle' : 'add-circle-outline'}
                            size={32}               // slightly larger = primary action feel
                            color={ACTIVE_COLOR}    // always green regardless of focus
                        />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import MainTabNavigator from './navigation/MainTabNavigator';

const Stack = createNativeStackNavigator();

const HEADER_STYLE = {
  headerStyle: { backgroundColor: '#16a37e' },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={HEADER_STYLE}>
        {!isAuthenticated ? (
          // ── Auth Screens ──────────────────────────────────────
          <>
            <Stack.Screen
              name="Login"
              options={{ title: 'Venturemond Stash' }}
            >
              {(props) => (
                <LoginScreen
                  {...props}
                  setIsAuthenticated={setIsAuthenticated}
                />
              )}
            </Stack.Screen>

            <Stack.Screen
              name="Signup"
              options={{ title: 'Create Account' }}
            >
              {(props) => (
                <SignupScreen
                  {...props}
                  setIsAuthenticated={setIsAuthenticated}
                />
              )}
            </Stack.Screen>
          </>
        ) : (
          // ── Main App (Bottom Tabs) ────────────────────────────
          <Stack.Screen
            name="MainTabs"
            component={MainTabNavigator}
            options={{ headerShown: false }} // tabs have their own headers
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

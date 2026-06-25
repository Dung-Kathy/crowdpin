import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ThemeProvider } from './theme/ThemeProvider';
import { SplashScreen } from './screens/SplashScreen';
import { GroupScreen } from './screens/GroupScreen';
import { VenueScreen } from './screens/VenueScreen';
import { LiveMapScreen } from './screens/LiveMapScreen';
import { GuideBackScreen } from './screens/GuideBackScreen';
import { ARModeScreen } from './screens/ARModeScreen';
import { BeaconScreen } from './screens/BeaconScreen';
import { SettingsScreen } from './screens/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <NavigationContainer>
          <StatusBar style="light" />
          <Stack.Navigator
            initialRouteName="Splash"
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#070D18' }
            }}
          >
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Group" component={GroupScreen} />
            <Stack.Screen name="Venue" component={VenueScreen} />
            <Stack.Screen name="LiveMap" component={LiveMapScreen} />
            <Stack.Screen name="GuideBack" component={GuideBackScreen} />
            <Stack.Screen name="ARMode" component={ARModeScreen} />
            <Stack.Screen name="Beacon" component={BeaconScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

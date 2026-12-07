import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { ScoresProvider, useScores } from '@/context/ScoresContext';
import { SettingsProvider, useSettings } from '@/context/SettingsContext';
import { useIsDarkTheme, useThemeColors } from '@/theme/useThemeColors';

// Keep the splash screen up until saved scores and settings are loaded, so the
// scoreboard never flashes zeros and the theme never flashes the wrong colours.
SplashScreen.preventAutoHideAsync();

function AppStack() {
  const { isLoaded: scoresLoaded } = useScores();
  const { isLoaded: settingsLoaded } = useSettings();
  const colors = useThemeColors();
  const isDark = useIsDarkTheme();
  const isReady = scoresLoaded && settingsLoaded;

  useEffect(() => {
    if (isReady) SplashScreen.hideAsync();
  }, [isReady]);

  if (!isReady) return null;

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {/* Architecture Decision Issue 4: one stack, so the Android back button works as expected.
          Each screen draws its own heading, as in the mock-up, so the header bar is hidden. */}
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.paper } }} />
    </>
  );
}

export default function RootLayout() {
  return (
    <SettingsProvider>
      <ScoresProvider>
        <AppStack />
      </ScoresProvider>
    </SettingsProvider>
  );
}

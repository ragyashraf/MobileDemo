import { useColorScheme } from 'react-native';

import { useSettings } from '@/context/SettingsContext';

import { darkColors, lightColors, ThemeColors } from './themeColors';

/** Returns the light or dark colours, following the Theme setting ("Match my phone" uses the phone's mode). */
export function useThemeColors(): ThemeColors {
  const { settings } = useSettings();
  const phoneScheme = useColorScheme();
  const isDark = settings.theme === 'dark' || (settings.theme === 'system' && phoneScheme === 'dark');
  return isDark ? darkColors : lightColors;
}

export function useIsDarkTheme(): boolean {
  return useThemeColors() === darkColors;
}

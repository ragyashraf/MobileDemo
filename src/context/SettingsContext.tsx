import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { loadSavedValue, saveValue, STORAGE_KEYS } from '@/storage/deviceStorage';

export type ThemeChoice = 'system' | 'light' | 'dark';
export type Settings = { sound: boolean; vibration: boolean; theme: ThemeChoice };

export const DEFAULT_SETTINGS: Settings = { sound: true, vibration: true, theme: 'system' };

type SettingsContextValue = {
  settings: Settings;
  isLoaded: boolean;
  saveSettings: (settings: Settings) => void;
};

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadSavedValue(STORAGE_KEYS.settings, DEFAULT_SETTINGS).then((saved) => {
      setSettings(saved);
      setIsLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (isLoaded) saveValue(STORAGE_KEYS.settings, settings);
  }, [settings, isLoaded]);

  const saveSettings = (next: Settings) => setSettings(next);

  return <SettingsContext.Provider value={{ settings, isLoaded, saveSettings }}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used inside <SettingsProvider>');
  return context;
}

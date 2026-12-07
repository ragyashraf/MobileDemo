import AsyncStorage from '@react-native-async-storage/async-storage';

/** Keys for the data saved on the phone (Architecture Decision Issue 6: local storage). */
export const STORAGE_KEYS = {
  scores: 'tictac-throwdown/scores',
  settings: 'tictac-throwdown/settings',
} as const;

/**
 * Reads a saved value. Returns `fallback` when nothing is saved yet or the saved data
 * can't be read, so a storage problem never crashes the app.
 */
export async function loadSavedValue<T extends object>(key: string, fallback: T): Promise<T> {
  try {
    const json = await AsyncStorage.getItem(key);
    if (json === null) return fallback;
    // Merge with the fallback so a value saved by an older version still has every field.
    return { ...fallback, ...(JSON.parse(json) as Partial<T>) };
  } catch {
    return fallback;
  }
}

export async function saveValue<T extends object>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Saving failed (for example, the phone is out of space). The app keeps working with the
    // values in memory; they just won't be there after a restart.
  }
}

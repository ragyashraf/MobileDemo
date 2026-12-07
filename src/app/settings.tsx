import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Switch, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { ScreenWithDock } from '@/components/ScreenWithDock';
import { SegmentedChoice } from '@/components/SegmentedChoice';
import { useScores } from '@/context/ScoresContext';
import { Settings, ThemeChoice, useSettings } from '@/context/SettingsContext';
import { useThemeColors } from '@/theme/useThemeColors';

export default function SettingsScreen() {
  const colors = useThemeColors();
  const { settings, saveSettings } = useSettings();
  const { resetScores } = useScores();
  // Changes are only kept when the player taps Save settings, as in the mock-up.
  const [draft, setDraft] = useState<Settings>(settings);

  const update = (changes: Partial<Settings>) => setDraft((current) => ({ ...current, ...changes }));

  const save = () => {
    saveSettings(draft);
    router.back();
  };

  const confirmResetScores = () => {
    Alert.alert('Reset scores?', 'Your wins, draws and losses will go back to zero.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: resetScores },
    ]);
  };

  return (
    <ScreenWithDock
      dock={
        <>
          <AppButton title="Cancel" variant="secondary" onPress={() => router.back()} />
          <AppButton title="Save settings" onPress={save} />
        </>
      }
    >
      <Text style={[styles.title, { color: colors.ink }]} accessibilityRole="header">
        Settings
      </Text>
      <Text style={[styles.lead, { color: colors.inkSoft }]}>Changes are saved on this phone.</Text>

      <SettingSwitch
        name="Sound"
        hint="Play short sound effects"
        value={draft.sound}
        onChange={(sound) => update({ sound })}
      />
      <SettingSwitch
        name="Vibration"
        hint="Buzz when you play, win or draw"
        value={draft.vibration}
        onChange={(vibration) => update({ vibration })}
      />

      <View style={[styles.block, { borderBottomColor: colors.line }]}>
        <SegmentedChoice<ThemeChoice>
          label="Theme"
          value={draft.theme}
          onChange={(theme) => update({ theme })}
          options={[
            { value: 'system', label: 'Match my phone' },
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
        />
      </View>

      <View style={styles.block}>
        <Text style={[styles.blockTitle, { color: colors.ink }]}>Scoreboard</Text>
        <Text style={[styles.lead, styles.blockLead, { color: colors.inkSoft }]}>
          Set your wins, draws and losses back to zero.
        </Text>
        <View style={styles.buttonRow}>
          <AppButton title="Reset scores" variant="danger" onPress={confirmResetScores} />
        </View>
      </View>
    </ScreenWithDock>
  );
}

type SettingSwitchProps = { name: string; hint: string; value: boolean; onChange: (value: boolean) => void };

function SettingSwitch({ name, hint, value, onChange }: SettingSwitchProps) {
  const colors = useThemeColors();
  return (
    <View style={[styles.switchRow, { borderBottomColor: colors.line }]}>
      <View style={styles.switchText}>
        <Text style={[styles.switchName, { color: colors.ink }]}>{name}</Text>
        <Text style={[styles.switchHint, { color: colors.inkSoft }]}>{hint}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        accessibilityLabel={name}
        trackColor={{ false: colors.line, true: colors.primary }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 30, fontWeight: '800', marginBottom: 6 },
  lead: { fontSize: 16, marginBottom: 20 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 16,
    minHeight: 64,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  switchText: { flex: 1 },
  switchName: { fontSize: 16, fontWeight: '700' },
  switchHint: { fontSize: 14 },
  block: { paddingTop: 14, borderBottomWidth: 1, borderBottomColor: 'transparent' },
  blockTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  blockLead: { marginBottom: 12 },
  // AppButton grows to share a row (as in the dock), so give it a row here too.
  buttonRow: { flexDirection: 'row' },
});

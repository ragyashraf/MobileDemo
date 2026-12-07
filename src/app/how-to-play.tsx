import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { ScreenWithDock } from '@/components/ScreenWithDock';
import { useThemeColors } from '@/theme/useThemeColors';

const STEPS = [
  'Pick your opponent and difficulty on the home screen.',
  'Take turns tapping an empty square to place your mark.',
  'Get three of your marks in a row to win.',
  'If the board fills up with no line, the game is a draw.',
];

const WAYS_TO_WIN = [
  { name: 'Across', cells: [0, 1, 2] },
  { name: 'Down', cells: [0, 3, 6] },
  { name: 'Diagonal', cells: [0, 4, 8] },
];

const LEVELS = [
  { name: 'Easy', description: 'The computer picks any empty square.' },
  { name: 'Medium', description: 'The computer takes a win or blocks yours when it can.' },
  { name: 'Hard', description: 'The computer plays a perfect game, so the best you can do is draw.' },
];

export default function HowToPlayScreen() {
  const colors = useThemeColors();

  return (
    <ScreenWithDock dock={<AppButton title="Back to menu" onPress={() => router.back()} wide />}>
      <Text style={[styles.title, { color: colors.ink }]} accessibilityRole="header">
        How to play
      </Text>
      <Text style={[styles.lead, { color: colors.inkSoft }]}>Three in a row wins the game.</Text>

      <View style={styles.steps}>
        {STEPS.map((step, index) => (
          <View key={step} style={styles.step}>
            <Text style={[styles.stepNumber, { color: colors.ink }]}>{index + 1}.</Text>
            <Text style={[styles.stepText, { color: colors.ink }]}>{step}</Text>
          </View>
        ))}
      </View>

      <Text style={[styles.heading, { color: colors.ink }]} accessibilityRole="header">
        Ways to win
      </Text>
      <View style={styles.winsRow}>
        {WAYS_TO_WIN.map((way) => (
          <View key={way.name} style={styles.mini}>
            <View style={[styles.miniGrid, { backgroundColor: colors.ink }]} accessible={false}>
              {Array.from({ length: 9 }, (_, cell) => (
                <View
                  key={cell}
                  style={[styles.miniCell, { backgroundColor: way.cells.includes(cell) ? colors.x : colors.surface }]}
                />
              ))}
            </View>
            <Text style={[styles.miniLabel, { color: colors.inkSoft }]}>{way.name}</Text>
          </View>
        ))}
      </View>

      <Text style={[styles.heading, { color: colors.ink }]} accessibilityRole="header">
        Difficulty levels
      </Text>
      {LEVELS.map((level) => (
        <View key={level.name} style={[styles.level, { borderBottomColor: colors.line }]}>
          <Text style={[styles.levelName, { color: colors.ink }]}>{level.name}</Text>
          <Text style={[styles.levelText, { color: colors.ink }]}>{level.description}</Text>
        </View>
      ))}
    </ScreenWithDock>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 30, fontWeight: '800', marginBottom: 6 },
  lead: { fontSize: 16, marginBottom: 20 },
  heading: { fontSize: 19, fontWeight: '700', marginBottom: 10 },
  steps: { marginBottom: 22 },
  step: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  stepNumber: { fontSize: 16, minWidth: 20 },
  stepText: { flex: 1, fontSize: 16, lineHeight: 23 },
  winsRow: { flexDirection: 'row', gap: 12, marginTop: 6, marginBottom: 22 },
  mini: { flex: 1, alignItems: 'center' },
  miniGrid: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', gap: 3, padding: 3, borderRadius: 8 },
  miniCell: { width: '30%', flexGrow: 1, aspectRatio: 1, borderRadius: 3 },
  miniLabel: { marginTop: 6, fontSize: 14 },
  level: { paddingVertical: 10, borderBottomWidth: 1 },
  levelName: { fontSize: 16, fontWeight: '700' },
  levelText: { fontSize: 16 },
});

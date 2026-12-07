import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { MarkIcon } from '@/components/MarkIcon';
import { ScreenWithDock } from '@/components/ScreenWithDock';
import { SegmentedChoice } from '@/components/SegmentedChoice';
import { useScores } from '@/context/ScoresContext';
import { Difficulty } from '@/logic/computerOpponent';
import { Mark } from '@/logic/gameRules';
import { layout } from '@/theme/themeColors';
import { useThemeColors } from '@/theme/useThemeColors';

export type GameMode = 'computer' | 'two-player';

export default function HomeScreen() {
  const colors = useThemeColors();
  const { scores } = useScores();
  const [mode, setMode] = useState<GameMode>('computer');
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [firstPlayer, setFirstPlayer] = useState<Mark>('X');

  const startGame = () => {
    router.push({ pathname: '/game', params: { mode, difficulty, first: firstPlayer } });
  };

  return (
    <ScreenWithDock
      dock={
        <>
          <AppButton title="Start game" onPress={startGame} wide />
          <AppButton title="How to play" variant="secondary" onPress={() => router.push('/how-to-play')} />
          <AppButton title="Settings" variant="secondary" onPress={() => router.push('/settings')} />
        </>
      }
    >
      <View style={styles.brand}>
        <View style={styles.logo} accessible={false}>
          <MarkIcon mark="X" size={30} />
          <MarkIcon mark="O" size={30} />
        </View>
        <Text style={[styles.title, { color: colors.ink }]} accessibilityRole="header">
          TicTac Throwdown
        </Text>
      </View>
      <Text style={[styles.lead, { color: colors.inkSoft }]}>Beat the computer or challenge a friend.</Text>

      <View
        style={[styles.scoreboard, { backgroundColor: colors.surface, borderColor: colors.ink }]}
        accessibilityLabel={`Your record: ${scores.wins} wins, ${scores.draws} draws, ${scores.losses} losses`}
      >
        <ScoreCell value={scores.wins} label="Wins" color={colors.x} />
        <ScoreCell value={scores.draws} label="Draws" color={colors.ink} divider={colors.ink} />
        <ScoreCell value={scores.losses} label="Losses" color={colors.o} divider={colors.ink} />
      </View>

      <SegmentedChoice
        label="Who do you want to play?"
        value={mode}
        onChange={setMode}
        options={[
          { value: 'computer', label: 'Computer' },
          { value: 'two-player', label: 'Two players' },
        ]}
      />
      {mode === 'computer' && (
        <SegmentedChoice
          label="Difficulty"
          value={difficulty}
          onChange={setDifficulty}
          options={[
            { value: 'easy', label: 'Easy' },
            { value: 'medium', label: 'Medium' },
            { value: 'hard', label: 'Hard' },
          ]}
        />
      )}
      <SegmentedChoice
        label="Who goes first?"
        value={firstPlayer}
        onChange={setFirstPlayer}
        options={[
          { value: 'X', label: 'X goes first' },
          { value: 'O', label: 'O goes first' },
        ]}
      />
    </ScreenWithDock>
  );
}

type ScoreCellProps = { value: number; label: string; color: string; divider?: string };

function ScoreCell({ value, label, color, divider }: ScoreCellProps) {
  const colors = useThemeColors();
  return (
    <View style={[styles.scoreCell, divider ? { borderLeftWidth: 2, borderLeftColor: divider } : null]}>
      <Text style={[styles.scoreNumber, { color }]}>{value}</Text>
      <Text style={[styles.scoreLabel, { color: colors.inkSoft }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  brand: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 6 },
  logo: { flexDirection: 'row' },
  title: { flexShrink: 1, fontSize: 30, fontWeight: '800' },
  lead: { fontSize: 16, marginBottom: 20 },
  scoreboard: {
    flexDirection: 'row',
    marginBottom: 22,
    borderWidth: 2,
    borderRadius: layout.radius,
    overflow: 'hidden',
  },
  scoreCell: { flex: 1, alignItems: 'center', paddingTop: 12, paddingBottom: 10 },
  scoreNumber: { fontSize: 32, fontWeight: '800' },
  scoreLabel: { fontSize: 14 },
});

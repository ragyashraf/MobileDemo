import { router, useLocalSearchParams, usePreventRemove } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { GameBoard } from '@/components/GameBoard';
import { MarkIcon } from '@/components/MarkIcon';
import { ScreenWithDock } from '@/components/ScreenWithDock';
import { useScores } from '@/context/ScoresContext';
import { useGameFeedback } from '@/feedback/useGameFeedback';
import { chooseComputerMove, Difficulty } from '@/logic/computerOpponent';
import { createEmptyBoard, getGameStatus, getOtherMark, Mark, placeMark } from '@/logic/gameRules';
import { layout } from '@/theme/themeColors';
import { useThemeColors } from '@/theme/useThemeColors';

import type { GameMode } from './home';

// Against the computer, the player is always X and the computer is O (as in the mock-up).
const PLAYER_MARK: Mark = 'X';
const COMPUTER_MARK: Mark = 'O';
const COMPUTER_THINK_TIME_MS = 500;

const DIFFICULTY_NAMES: Record<Difficulty, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

export default function GameScreen() {
  const colors = useThemeColors();
  const params = useLocalSearchParams<{ mode?: GameMode; difficulty?: Difficulty; first?: Mark }>();
  const mode: GameMode = params.mode === 'two-player' ? 'two-player' : 'computer';
  const difficulty: Difficulty = params.difficulty ?? 'medium';
  const firstPlayer: Mark = params.first === 'O' ? 'O' : 'X';
  const vsComputer = mode === 'computer';

  const { recordResult } = useScores();
  const feedback = useGameFeedback();

  const [board, setBoard] = useState(createEmptyBoard);
  const [turn, setTurn] = useState<Mark>(firstPlayer);
  const status = getGameStatus(board);
  const isComputerTurn = vsComputer && status.state === 'playing' && turn === COMPUTER_MARK;

  const makeMove = (index: number) => {
    setBoard((current) => placeMark(current, index, turn));
    setTurn(getOtherMark(turn));
  };

  // The computer plays after a short pause, so the move doesn't feel instant.
  useEffect(() => {
    if (!isComputerTurn) return;
    const timer = setTimeout(() => {
      makeMove(chooseComputerMove(board, COMPUTER_MARK, difficulty));
    }, COMPUTER_THINK_TIME_MS);
    return () => clearTimeout(timer);
    // makeMove only uses `turn`, which is already covered by isComputerTurn.
  }, [isComputerTurn, board, difficulty]);

  // Feedback for every move, and recording the result once when a game ends.
  const previousMoveCount = useRef(0);
  useEffect(() => {
    const moveCount = board.filter((cell) => cell !== null).length;
    if (moveCount <= previousMoveCount.current) {
      previousMoveCount.current = moveCount; // the board was reset
      return;
    }
    previousMoveCount.current = moveCount;

    if (status.state === 'won') {
      feedback.onWin();
      if (vsComputer) recordResult(status.winner === PLAYER_MARK ? 'win' : 'loss');
    } else if (status.state === 'draw') {
      feedback.onDraw();
      if (vsComputer) recordResult('draw');
    } else {
      feedback.onMove();
    }
    // Runs once per board change; status, feedback and the mode all come from the same render.
  }, [board]);

  const restartGame = () => {
    setBoard(createEmptyBoard());
    setTurn(firstPlayer);
  };

  // Architecture Decision Issue 4: leaving an unfinished game asks the player to confirm.
  // This covers the Menu button and the Android back button.
  const [confirmedLeave, setConfirmedLeave] = useState(false);
  const gameInProgress = status.state === 'playing' && board.some((cell) => cell !== null);
  usePreventRemove(gameInProgress && !confirmedLeave, ({ repeat }) => {
    Alert.alert('Leave this game?', 'Your current game will be lost.', [
      { text: 'Keep playing', style: 'cancel' },
      {
        text: 'Leave',
        style: 'destructive',
        onPress: () => {
          setConfirmedLeave(true);
          repeat();
        },
      },
    ]);
  });

  return (
    <ScreenWithDock
      dock={
        <>
          <AppButton title="Menu" variant="secondary" onPress={() => router.back()} />
          <AppButton title={status.state === 'playing' ? 'Restart' : 'Play again'} onPress={restartGame} />
        </>
      }
    >
      <View style={styles.gameInfo}>
        <Text style={[styles.title, { color: colors.ink }]} accessibilityRole="header">
          Game
        </Text>
        <Text style={[styles.subtitle, { color: colors.inkSoft }]}>
          {vsComputer ? `Computer, ${DIFFICULTY_NAMES[difficulty]}` : 'Two players'}
        </Text>
      </View>

      <View
        style={[styles.turnBanner, { backgroundColor: colors.surface, borderColor: colors.ink }]}
        accessibilityRole="text"
        accessibilityLiveRegion="polite"
      >
        {status.state !== 'draw' && <MarkIcon mark={status.state === 'won' ? status.winner : turn} size={28} />}
        <Text style={[styles.turnText, { color: colors.ink }]}>{getStatusMessage()}</Text>
      </View>

      <GameBoard
        board={board}
        winningLine={status.state === 'won' ? status.line : null}
        disabled={status.state !== 'playing' || isComputerTurn}
        onCellPress={makeMove}
      />

      <Text style={[styles.note, { color: colors.inkSoft }]}>{getNote()}</Text>
    </ScreenWithDock>
  );

  function getStatusMessage(): string {
    if (status.state === 'draw') return "It's a draw";
    if (status.state === 'won') {
      if (!vsComputer) return `${status.winner} wins!`;
      return status.winner === PLAYER_MARK ? 'You win!' : 'The computer wins';
    }
    if (!vsComputer) return `${turn}'s turn`;
    return turn === PLAYER_MARK ? 'Your turn' : "Computer's turn";
  }

  function getNote(): string {
    if (status.state !== 'playing') return 'Tap Play again for a rematch.';
    return vsComputer ? 'You are X. Tap an empty square to play.' : 'Take turns tapping an empty square.';
  }
}

const styles = StyleSheet.create({
  gameInfo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 14 },
  title: { fontSize: 30, fontWeight: '800' },
  subtitle: { fontSize: 16 },
  turnBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 56,
    marginBottom: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderWidth: 2,
    borderRadius: layout.radius,
  },
  turnText: { fontSize: 18, fontWeight: '700' },
  note: { marginTop: 14, fontSize: 16, textAlign: 'center' },
});

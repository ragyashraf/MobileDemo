import { Pressable, StyleSheet, View } from 'react-native';

import { Board } from '@/logic/gameRules';
import { useThemeColors } from '@/theme/useThemeColors';

import { MarkIcon } from './MarkIcon';

type GameBoardProps = {
  board: Board;
  /** Cells of the winning line, highlighted when the game is won. */
  winningLine: number[] | null;
  disabled: boolean;
  onCellPress: (index: number) => void;
};

const CELL_SIZE = 108;

/** The 3x3 board. Every cell is a large button with a label for screen readers. */
export function GameBoard({ board, winningLine, disabled, onCellPress }: GameBoardProps) {
  const colors = useThemeColors();

  return (
    <View style={[styles.board, { backgroundColor: colors.ink, borderColor: colors.ink }]} accessibilityLabel="Game board">
      {board.map((cell, index) => {
        const row = Math.floor(index / 3) + 1;
        const column = (index % 3) + 1;
        const isWinningCell = winningLine?.includes(index) ?? false;
        return (
          <Pressable
            key={index}
            onPress={() => onCellPress(index)}
            disabled={disabled || cell !== null}
            accessibilityRole="button"
            accessibilityLabel={`Row ${row}, column ${column}: ${cell ?? 'empty'}`}
            style={[styles.cell, { backgroundColor: isWinningCell ? colors.winHighlight : colors.surface }]}
          >
            {cell && <MarkIcon mark={cell} size={CELL_SIZE * 0.62} />}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    width: '100%',
    maxWidth: 380,
    alignSelf: 'center',
    borderWidth: 6,
    borderRadius: 20,
    overflow: 'hidden',
  },
  cell: {
    // Three cells and two 6px gaps per row.
    width: '31.5%',
    flexGrow: 1,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

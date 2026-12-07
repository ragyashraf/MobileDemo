/**
 * Pure Tic Tac Toe rules. No React code here, so these functions are easy to unit test.
 * The board is an array of 9 cells, numbered left to right, top to bottom:
 *
 *   0 | 1 | 2
 *   3 | 4 | 5
 *   6 | 7 | 8
 */

export type Mark = 'X' | 'O';
export type Cell = Mark | null;
export type Board = Cell[];

export type GameStatus =
  | { state: 'playing' }
  | { state: 'won'; winner: Mark; line: number[] }
  | { state: 'draw' };

export const BOARD_SIZE = 9;

/** Every row, column and diagonal that wins the game. */
export const WINNING_LINES: readonly number[][] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function createEmptyBoard(): Board {
  return Array<Cell>(BOARD_SIZE).fill(null);
}

export function getOtherMark(mark: Mark): Mark {
  return mark === 'X' ? 'O' : 'X';
}

export function getEmptyCells(board: Board): number[] {
  const empty: number[] = [];
  board.forEach((cell, index) => {
    if (cell === null) empty.push(index);
  });
  return empty;
}

/** Returns a new board with the mark placed. The original board is not changed. */
export function placeMark(board: Board, index: number, mark: Mark): Board {
  if (index < 0 || index >= BOARD_SIZE || board[index] !== null) {
    throw new Error(`Cell ${index} is not available.`);
  }
  const next = [...board];
  next[index] = mark;
  return next;
}

export function getGameStatus(board: Board): GameStatus {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    const mark = board[a];
    if (mark !== null && mark === board[b] && mark === board[c]) {
      return { state: 'won', winner: mark, line };
    }
  }
  if (getEmptyCells(board).length === 0) {
    return { state: 'draw' };
  }
  return { state: 'playing' };
}

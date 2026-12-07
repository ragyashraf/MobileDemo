import { Board, getEmptyCells, getGameStatus, getOtherMark, Mark, placeMark, WINNING_LINES } from './gameRules';

export type Difficulty = 'easy' | 'medium' | 'hard';

/** Returns a number from 0 (inclusive) to 1 (exclusive). Passed in so tests can control it. */
type RandomSource = () => number;

/** Picks the cell (0-8) the computer plays, based on the difficulty level. */
export function chooseComputerMove(
  board: Board,
  computerMark: Mark,
  difficulty: Difficulty,
  random: RandomSource = Math.random
): number {
  const emptyCells = getEmptyCells(board);
  if (emptyCells.length === 0) {
    throw new Error('The board is full.');
  }

  switch (difficulty) {
    case 'easy':
      return pickRandom(emptyCells, random);
    case 'medium':
      return chooseMediumMove(board, computerMark, emptyCells, random);
    case 'hard':
      return chooseBestMove(board, computerMark);
  }
}

function pickRandom(cells: number[], random: RandomSource): number {
  return cells[Math.floor(random() * cells.length)];
}

/** Medium: take a winning square, otherwise block the player's win, otherwise play anywhere. */
function chooseMediumMove(board: Board, computerMark: Mark, emptyCells: number[], random: RandomSource): number {
  const winningMove = findCompletingMove(board, computerMark);
  if (winningMove !== null) return winningMove;

  const blockingMove = findCompletingMove(board, getOtherMark(computerMark));
  if (blockingMove !== null) return blockingMove;

  return pickRandom(emptyCells, random);
}

/** Finds a cell that would give `mark` three in a row, or null if there is none. */
export function findCompletingMove(board: Board, mark: Mark): number | null {
  for (const line of WINNING_LINES) {
    const marks = line.map((index) => board[index]);
    const ownCount = marks.filter((cell) => cell === mark).length;
    const emptyIndex = line.find((index) => board[index] === null);
    if (ownCount === 2 && emptyIndex !== undefined) {
      return emptyIndex;
    }
  }
  return null;
}

/** Hard: minimax search, so the computer never loses. */
function chooseBestMove(board: Board, computerMark: Mark): number {
  let bestScore = -Infinity;
  let bestMove = getEmptyCells(board)[0];

  for (const index of getEmptyCells(board)) {
    const score = minimax(placeMark(board, index, computerMark), computerMark, false, 1);
    if (score > bestScore) {
      bestScore = score;
      bestMove = index;
    }
  }
  return bestMove;
}

/**
 * Scores a board from the computer's point of view: a win is positive, a loss negative, a draw 0.
 * `depth` makes quicker wins (and slower losses) score better.
 */
function minimax(board: Board, computerMark: Mark, isComputerTurn: boolean, depth: number): number {
  const status = getGameStatus(board);
  if (status.state === 'won') {
    return status.winner === computerMark ? 10 - depth : depth - 10;
  }
  if (status.state === 'draw') {
    return 0;
  }

  const mark = isComputerTurn ? computerMark : getOtherMark(computerMark);
  const scores = getEmptyCells(board).map((index) =>
    minimax(placeMark(board, index, mark), computerMark, !isComputerTurn, depth + 1)
  );
  return isComputerTurn ? Math.max(...scores) : Math.min(...scores);
}

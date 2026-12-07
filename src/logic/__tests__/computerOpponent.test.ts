import { describe, expect, test } from '@jest/globals';
import { boardFrom } from '@/testing/boardFrom';

import { chooseComputerMove, findCompletingMove } from '../computerOpponent';
import { Board, getEmptyCells, getGameStatus, getOtherMark, Mark, placeMark } from '../gameRules';

describe('computerOpponent', () => {
  test('easy always picks an empty cell', () => {
    const board = boardFrom('XOXO.X.O.');
    for (let i = 0; i < 20; i++) {
      expect(board[chooseComputerMove(board, 'O', 'easy')]).toBeNull();
    }
  });

  test('medium takes a winning square', () => {
    // O can win at 2 (top row).
    expect(chooseComputerMove(boardFrom('OO.XX....'), 'O', 'medium', () => 0)).toBe(2);
  });

  test("medium blocks the player's winning square", () => {
    // X threatens 2; O has no win of its own.
    expect(chooseComputerMove(boardFrom('XX..O....'), 'O', 'medium', () => 0)).toBe(2);
  });

  test('findCompletingMove returns null when there is no two-in-a-row', () => {
    expect(findCompletingMove(boardFrom('X...O....'), 'X')).toBeNull();
  });

  test('hard takes a win immediately', () => {
    expect(chooseComputerMove(boardFrom('OO.XX.X..'), 'O', 'hard')).toBe(2);
  });

  test('hard never loses, whatever the player does (every possible game)', () => {
    let gamesPlayed = 0;
    let computerLosses = 0;

    const explore = (board: Board, turn: Mark) => {
      const status = getGameStatus(board);
      if (status.state !== 'playing') {
        gamesPlayed++;
        if (status.state === 'won' && status.winner === 'X') computerLosses++;
        return;
      }
      if (turn === 'O') {
        explore(placeMark(board, chooseComputerMove(board, 'O', 'hard'), 'O'), 'X');
      } else {
        for (const index of getEmptyCells(board)) explore(placeMark(board, index, 'X'), getOtherMark(turn));
      }
    };

    explore(boardFrom('.........'), 'X'); // player goes first
    explore(boardFrom('.........'), 'O'); // computer goes first
    expect(gamesPlayed).toBeGreaterThan(0);
    expect(computerLosses).toBe(0);
  });
});

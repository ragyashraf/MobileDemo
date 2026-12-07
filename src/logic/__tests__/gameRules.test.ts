import { describe, expect, test } from '@jest/globals';
import { boardFrom } from '@/testing/boardFrom';

import { createEmptyBoard, getEmptyCells, getGameStatus, getOtherMark, placeMark } from '../gameRules';

describe('gameRules', () => {
  test('a new board has 9 empty cells', () => {
    expect(createEmptyBoard()).toHaveLength(9);
    expect(getEmptyCells(createEmptyBoard())).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  });

  test('placeMark returns a new board and leaves the old one unchanged', () => {
    const board = createEmptyBoard();
    const next = placeMark(board, 4, 'X');
    expect(next[4]).toBe('X');
    expect(board[4]).toBeNull();
  });

  test('placeMark refuses a taken or out-of-range cell', () => {
    const board = placeMark(createEmptyBoard(), 0, 'X');
    expect(() => placeMark(board, 0, 'O')).toThrow();
    expect(() => placeMark(board, 9, 'O')).toThrow();
  });

  test('detects a win across, down and diagonally, with the winning line', () => {
    expect(getGameStatus(boardFrom('XXX.OO...'))).toEqual({ state: 'won', winner: 'X', line: [0, 1, 2] });
    expect(getGameStatus(boardFrom('OX.OX.O..'))).toEqual({ state: 'won', winner: 'O', line: [0, 3, 6] });
    expect(getGameStatus(boardFrom('X.O.XO..X'))).toEqual({ state: 'won', winner: 'X', line: [0, 4, 8] });
  });

  test('detects a draw when the board is full with no line', () => {
    expect(getGameStatus(boardFrom('XOXXOOOXX'))).toEqual({ state: 'draw' });
  });

  test('a game in progress is still playing', () => {
    expect(getGameStatus(boardFrom('XO.......'))).toEqual({ state: 'playing' });
  });

  test('getOtherMark swaps X and O', () => {
    expect(getOtherMark('X')).toBe('O');
    expect(getOtherMark('O')).toBe('X');
  });
});

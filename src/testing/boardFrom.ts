import { Board } from '@/logic/gameRules';

/** Test helper: builds a board from a 9-character string, e.g. 'XO.......' ('.' = empty). */
export function boardFrom(layout: string): Board {
  return layout.split('').map((c) => (c === 'X' || c === 'O' ? c : null));
}

import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { loadSavedValue, saveValue, STORAGE_KEYS } from '@/storage/deviceStorage';

/** The player's record against the computer. */
export type Scores = { wins: number; draws: number; losses: number };
export type GameResult = 'win' | 'draw' | 'loss';

const EMPTY_SCORES: Scores = { wins: 0, draws: 0, losses: 0 };

type ScoresContextValue = {
  scores: Scores;
  isLoaded: boolean;
  recordResult: (result: GameResult) => void;
  resetScores: () => void;
};

const ScoresContext = createContext<ScoresContextValue | null>(null);

export function ScoresProvider({ children }: { children: ReactNode }) {
  const [scores, setScores] = useState<Scores>(EMPTY_SCORES);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    loadSavedValue(STORAGE_KEYS.scores, EMPTY_SCORES).then((saved) => {
      setScores(saved);
      setIsLoaded(true);
    });
  }, []);

  // Save every change, once the saved scores have been loaded (so they are never overwritten with zeros).
  useEffect(() => {
    if (isLoaded) saveValue(STORAGE_KEYS.scores, scores);
  }, [scores, isLoaded]);

  const recordResult = (result: GameResult) => {
    setScores((current) => ({
      wins: current.wins + (result === 'win' ? 1 : 0),
      draws: current.draws + (result === 'draw' ? 1 : 0),
      losses: current.losses + (result === 'loss' ? 1 : 0),
    }));
  };

  const resetScores = () => setScores(EMPTY_SCORES);

  return (
    <ScoresContext.Provider value={{ scores, isLoaded, recordResult, resetScores }}>
      {children}
    </ScoresContext.Provider>
  );
}

export function useScores() {
  const context = useContext(ScoresContext);
  if (!context) throw new Error('useScores must be used inside <ScoresProvider>');
  return context;
}

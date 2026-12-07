import { useAudioPlayer } from 'expo-audio';
import { Vibration } from 'react-native';

import { useSettings } from '@/context/SettingsContext';

// Architecture Decision Issue 5: the speaker and vibration are the only hardware used,
// and both can be turned off in Settings.
const moveSound = require('../../assets/sounds/move.wav');
const winSound = require('../../assets/sounds/win.wav');
const drawSound = require('../../assets/sounds/draw.wav');

/** Short sound and vibration feedback for game events, respecting the Sound and Vibration settings. */
export function useGameFeedback() {
  const { settings } = useSettings();
  const movePlayer = useAudioPlayer(moveSound);
  const winPlayer = useAudioPlayer(winSound);
  const drawPlayer = useAudioPlayer(drawSound);

  const play = (player: typeof movePlayer, vibrationPattern: number | number[]) => {
    if (settings.sound) {
      try {
        player.seekTo(0);
        player.play();
      } catch {
        // A sound failing to play must never interrupt the game.
      }
    }
    if (settings.vibration) {
      Vibration.vibrate(vibrationPattern);
    }
  };

  return {
    onMove: () => play(movePlayer, 30),
    onWin: () => play(winPlayer, [0, 80, 60, 80]),
    onDraw: () => play(drawPlayer, 120),
  };
}

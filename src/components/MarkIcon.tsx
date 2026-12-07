import { StyleSheet, View } from 'react-native';

import { Mark } from '@/logic/gameRules';
import { useThemeColors } from '@/theme/useThemeColors';

type MarkIconProps = { mark: Mark; size: number };

/** Draws a blue X (two crossed bars) or an orange O (a ring), as in the mock-up. */
export function MarkIcon({ mark, size }: MarkIconProps) {
  const colors = useThemeColors();
  const stroke = Math.max(3, size * 0.12);

  if (mark === 'O') {
    const diameter = size * 0.6;
    return (
      <View style={[styles.box, { width: size, height: size }]}>
        <View
          style={{ width: diameter, height: diameter, borderRadius: diameter / 2, borderWidth: stroke, borderColor: colors.o }}
        />
      </View>
    );
  }

  const barLength = size * 0.8;
  const bar = { position: 'absolute' as const, width: barLength, height: stroke, borderRadius: stroke / 2, backgroundColor: colors.x };
  return (
    <View style={[styles.box, { width: size, height: size }]}>
      <View style={[bar, { transform: [{ rotate: '45deg' }] }]} />
      <View style={[bar, { transform: [{ rotate: '-45deg' }] }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: 'center', justifyContent: 'center' },
});

import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { layout } from '@/theme/themeColors';
import { useThemeColors } from '@/theme/useThemeColors';

type ScreenWithDockProps = {
  children: ReactNode;
  /** Buttons shown in the bar docked at the bottom, within thumb reach (Phase 3 design). */
  dock: ReactNode;
};

/** Shared screen frame: scrolling content on the paper background, buttons docked at the bottom. */
export function ScreenWithDock({ children, dock }: ScreenWithDockProps) {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { backgroundColor: colors.paper }]}>
      <ScrollView contentContainerStyle={[styles.content, { paddingTop: insets.top + 28 }]}>
        <View style={styles.column}>{children}</View>
      </ScrollView>
      <View
        style={[
          styles.dock,
          { backgroundColor: colors.surface, borderTopColor: colors.ink, paddingBottom: insets.bottom + 12 },
        ]}
      >
        <View style={[styles.column, styles.dockRow]}>{dock}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { paddingHorizontal: layout.screenPadding, paddingBottom: 24 },
  column: { width: '100%', maxWidth: layout.maxWidth, alignSelf: 'center' },
  dock: { borderTopWidth: 2, paddingTop: 12, paddingHorizontal: 16 },
  dockRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});

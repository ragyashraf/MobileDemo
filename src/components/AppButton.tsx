import { Pressable, StyleSheet, Text } from 'react-native';

import { layout } from '@/theme/themeColors';
import { useThemeColors } from '@/theme/useThemeColors';

type Variant = 'primary' | 'secondary' | 'danger';

type AppButtonProps = {
  title: string;
  onPress: () => void;
  variant?: Variant;
  /** Takes the full width of the dock instead of sharing a row. */
  wide?: boolean;
};

/** The mock-up's .btn styles: primary (filled), secondary (outlined) and danger (red outline). */
export function AppButton({ title, onPress, variant = 'primary', wide = false }: AppButtonProps) {
  const colors = useThemeColors();
  const variantStyle = {
    primary: { backgroundColor: colors.primary, borderColor: colors.primary, color: colors.onPrimary },
    secondary: { backgroundColor: colors.surface, borderColor: colors.ink, color: colors.ink },
    danger: { backgroundColor: 'transparent', borderColor: colors.danger, color: colors.danger },
  }[variant];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        wide ? styles.wide : styles.shared,
        { backgroundColor: variantStyle.backgroundColor, borderColor: variantStyle.borderColor },
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, { color: variantStyle.color }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: layout.tapHeight,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 2,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shared: { flexGrow: 1, flexBasis: 140 },
  wide: { flexBasis: '100%' },
  pressed: { opacity: 0.8 },
  text: { fontSize: 17, fontWeight: '700', textAlign: 'center' },
});

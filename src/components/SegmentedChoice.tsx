import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useThemeColors } from '@/theme/useThemeColors';

type Option<T extends string> = { value: T; label: string };

type SegmentedChoiceProps<T extends string> = {
  label: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
};

/** A row of options where exactly one is selected (the mock-up's radio-button segments). */
export function SegmentedChoice<T extends string>({ label, options, value, onChange }: SegmentedChoiceProps<T>) {
  const colors = useThemeColors();

  return (
    <View style={styles.group}>
      <Text style={[styles.label, { color: colors.ink }]}>{label}</Text>
      <View style={[styles.track, { backgroundColor: colors.track }]} accessibilityRole="radiogroup">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <Pressable
              key={option.value}
              onPress={() => onChange(option.value)}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              style={[styles.segment, selected && { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.segmentText, { color: selected ? colors.onPrimary : colors.ink }]}>
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  group: { marginBottom: 18 },
  label: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  track: { flexDirection: 'row', gap: 6, padding: 5, borderRadius: 14 },
  segment: {
    flex: 1,
    minHeight: 48,
    paddingVertical: 6,
    paddingHorizontal: 8,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentText: { fontSize: 16, fontWeight: '600', textAlign: 'center' },
});

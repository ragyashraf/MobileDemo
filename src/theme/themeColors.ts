/**
 * The colour palette from the Phase 3 mock-up (css/styles.css), as a light and a dark set.
 * Architecture Decision Issue 3: every colour in the app comes from this file.
 */
export type ThemeColors = {
  paper: string;
  surface: string;
  track: string;
  line: string;
  ink: string;
  inkSoft: string;
  x: string;
  o: string;
  primary: string;
  onPrimary: string;
  danger: string;
  winHighlight: string;
};

export const lightColors: ThemeColors = {
  paper: '#F4F6FB',
  surface: '#FFFFFF',
  track: '#E6EBF5',
  line: '#C4CDE0',
  ink: '#151B2E',
  inkSoft: '#4A5470',
  x: '#1D4ED8',
  o: '#C2410C',
  primary: '#1D4ED8',
  onPrimary: '#FFFFFF',
  danger: '#B42318',
  winHighlight: '#FEF3C7',
};

export const darkColors: ThemeColors = {
  paper: '#0F1424',
  surface: '#1A2138',
  track: '#11172B',
  line: '#38426A',
  ink: '#EEF1FA',
  inkSoft: '#AAB4D0',
  x: '#7EA5FF',
  o: '#FF9D6E',
  primary: '#7EA5FF',
  onPrimary: '#0F1424',
  danger: '#FF8F84',
  winHighlight: '#3B3415',
};

/** Shared sizes from the mock-up. */
export const layout = {
  radius: 16,
  tapHeight: 52, // minimum height of anything you tap
  screenPadding: 20,
  maxWidth: 430,
};

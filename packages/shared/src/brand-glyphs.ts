export interface ChamferedGlyph {
  /** Filled evenodd path(s) if custom polygon, otherwise stroked centerline path(s) on 24x28 grid */
  fillPath?: string;
  strokePaths?: string[];
}

/**
 * Geometric 45-degree chamfered glyph definitions on a 0..24 x 0..28 grid.
 * Matches the angular industrial brand mark ("D.") across all A-Z and 0-9 characters.
 */
export const CHAMFERED_GLYPHS: Record<string, ChamferedGlyph> = {
  A: {
    strokePaths: [
      'M4.5 26 V10 L10 4.5 H14 L19.5 10 V26',
      'M4.5 16.5 H19.5',
    ],
  },
  B: {
    strokePaths: [
      'M4.5 4.5 H15 L19 8.5 V11.5 L15.5 14 H4.5 Z',
      'M4.5 14 H16 L19.5 17.5 V20 L15.5 23.5 H4.5 Z',
    ],
  },
  C: {
    strokePaths: ['M19.5 9.5 L15 4.5 H9 L4.5 9.5 V18.5 L9 23.5 H15 L19.5 18.5'],
  },
  D: {
    fillPath:
      'M2 2 H15 L22 9 V19 L15 26 H2 Z M7 7 V21 H14 L17 18 V10 L14 7 Z',
  },
  E: {
    strokePaths: ['M19.5 4.5 H4.5 V23.5 H19.5', 'M4.5 14 H16.5'],
  },
  F: {
    strokePaths: ['M19.5 4.5 H4.5 V26', 'M4.5 14 H16.5'],
  },
  G: {
    strokePaths: [
      'M19.5 9 L15 4.5 H9 L4.5 9 V19 L9 23.5 H15.5 L19.5 19.5 V14.5 H12.5',
    ],
  },
  H: {
    strokePaths: ['M4.5 2 V26', 'M19.5 2 V26', 'M4.5 14 H19.5'],
  },
  I: {
    strokePaths: ['M6 4.5 H18', 'M12 4.5 V23.5', 'M6 23.5 H18'],
  },
  J: {
    strokePaths: ['M18.5 2 V19 L14 23.5 H8.5 L4.5 19.5 V17'],
  },
  K: {
    strokePaths: ['M4.5 2 V26', 'M19.5 3.5 L6 14 L19.5 24.5'],
  },
  L: {
    strokePaths: ['M4.5 2 V23.5 H19.5'],
  },
  M: {
    strokePaths: ['M3.5 26 V4.5 H7 L12 15 L17 4.5 H20.5 V26'],
  },
  N: {
    strokePaths: ['M4.5 26 V4.5 H7.5 L16.5 23.5 H19.5 V2'],
  },
  O: {
    strokePaths: ['M9 4.5 H15 L19.5 9 V19 L15 23.5 H9 L4.5 19 V9 Z'],
  },
  P: {
    strokePaths: ['M4.5 26 V4.5 H15.5 L19.5 8.5 V12.5 L15.5 16 H4.5'],
  },
  Q: {
    strokePaths: [
      'M9 4.5 H15 L19.5 9 V19 L15 23.5 H9 L4.5 19 V9 Z',
      'M14 18 L21 25',
    ],
  },
  R: {
    strokePaths: [
      'M4.5 26 V4.5 H15.5 L19.5 8.5 V12 L15.5 15.5 H4.5',
      'M13.5 15.5 L19.5 25.5',
    ],
  },
  S: {
    strokePaths: [
      'M19.5 8.5 L15.5 4.5 H8.5 L4.5 8.5 V11.5 L8 14 H16 L19.5 16.5 V19.5 L15.5 23.5 H8.5 L4.5 19.5',
    ],
  },
  T: {
    strokePaths: ['M2.5 4.5 H21.5', 'M12 4.5 V26'],
  },
  U: {
    strokePaths: ['M4.5 2 V19 L9 23.5 H15 L19.5 19 V2'],
  },
  V: {
    strokePaths: ['M4 3 L10.5 23.5 H13.5 L20 3'],
  },
  W: {
    strokePaths: ['M3 3 L6.5 23.5 H9 L12 12 L15 23.5 H17.5 L21 3'],
  },
  X: {
    strokePaths: ['M4 3.5 L20 24.5', 'M20 3.5 L4 24.5'],
  },
  Y: {
    strokePaths: ['M4 3 L12 14.5 L20 3', 'M12 14.5 V26'],
  },
  Z: {
    strokePaths: ['M4 4.5 H19.5 L4.5 23.5 H20'],
  },
  '0': {
    strokePaths: ['M9 4.5 H15 L19.5 9 V19 L15 23.5 H9 L4.5 19 V9 Z'],
  },
  '1': {
    strokePaths: ['M7 8 L12 4.5 V23.5', 'M6.5 23.5 H17.5'],
  },
  '2': {
    strokePaths: ['M4.5 8.5 L8.5 4.5 H15.5 L19.5 8.5 V12.5 L5 23.5 H19.5'],
  },
  '3': {
    strokePaths: [
      'M4.5 4.5 H15.5 L19.5 8.5 V11.5 L16 14 H10',
      'M16 14 L19.5 16.5 V19.5 L15.5 23.5 H4.5',
    ],
  },
  '4': {
    strokePaths: ['M16.5 26 V4.5 L4.5 17.5 H20'],
  },
  '5': {
    strokePaths: ['M19.5 4.5 H4.5 V13.5 H15.5 L19.5 17.5 V19.5 L15.5 23.5 H4.5'],
  },
  '6': {
    strokePaths: [
      'M18.5 6.5 L15.5 4.5 H9 L4.5 9 V19 L9 23.5 H15.5 L19.5 19.5 V16 L16 13.5 H4.5',
    ],
  },
  '7': {
    strokePaths: ['M4 4.5 H19.5 L10 25.5'],
  },
  '8': {
    strokePaths: [
      'M8.5 4.5 H15.5 L19 8 V11.5 L16 14 H8 L5 11.5 V8 Z',
      'M8 14 H16 L19.5 17 V20 L15.5 23.5 H8.5 L4.5 20 V17 Z',
    ],
  },
  '9': {
    strokePaths: [
      'M19.5 14 H8 L4.5 11 V8 L8.5 4.5 H15.5 L19.5 8.5 V19 L15 23.5 H8.5',
    ],
  },
};

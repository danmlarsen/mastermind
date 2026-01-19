export const ROWS = 10;
export const COLS = 4;
export const COLORS = ['R', 'G', 'B', 'Y', 'P', 'O'] as const;
export type Color = (typeof COLORS)[number];
export type Code = readonly [Color, Color, Color, Color];
export type Guess = (Color | null)[];
export type Board = Guess[];
export type Matches = ('R' | 'W' | null)[];

export const COLORMAP = new Map<Color, string>([
  ['R', '#a01c19'],
  ['G', '#7ea044'],
  ['B', '	#356ea8'],
  ['Y', '#F1C232'],
  ['P', '#9c339c'],
  ['O', '#E69138'],
]);

export function generateBoard() {
  return Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => null));
}

export function generateMatches(r: number, w: number): Matches {
  const matches = [Array.from({ length: r }, () => 'R'), Array.from({ length: w }, () => 'W')].flat();

  return [...matches, ...Array(4 - matches.length).fill(null)].slice(0, 4);
}

export function generateCode(): Code {
  return Array.from({ length: 4 }, () => COLORS[Math.floor(Math.random() * COLORS.length)]) as unknown as Code;
}

export function isFullMatch(n: number) {
  return n === 4;
}

export function checkGameOver(board: Board) {
  return board.every(guess => guess[0] !== null);
}

export function getMatchingColors(code: Code, guess: Guess) {
  const codeCopy = [...code];
  const guessCopy = guess.filter((c): c is Color => c !== null);

  let matches = 0;
  for (const color of guessCopy) {
    const idx = codeCopy.indexOf(color);
    if (idx !== -1) {
      matches++;
      codeCopy.splice(idx, 1);
    }
  }

  return matches;
}

export function getMatchingPosAndColors(code: Code, guess: Guess) {
  let numMatching = 0;
  for (let i = 0; i < 4; i++) {
    if (code[i] === guess[i]) {
      numMatching++;
    }
  }
  return numMatching;
}

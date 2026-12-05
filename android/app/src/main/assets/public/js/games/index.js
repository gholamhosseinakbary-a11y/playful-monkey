/* -----------------------------------------------------------
 * میمون بازیگوش - رجیستری مینی‌گیم‌ها
 * ----------------------------------------------------------- */
import { lettersGame } from './letters.js';
import { countingGame } from './counting.js';
import { colorsGame } from './colors.js';
import { matchingGame } from './matching.js';
import { patternsGame } from './patterns.js';
import { puzzleGame } from './puzzle.js';
import { differenceGame } from './difference.js';

export const GAME_REGISTRY = {
  letters: lettersGame,
  counting: countingGame,
  colors: colorsGame,
  matching: matchingGame,
  patterns: patternsGame,
  puzzle: puzzleGame,
  difference: differenceGame,
};

import { describe, test, expect } from 'vitest';
import TreeLogic from '../TreeLogic.js';
import { CHOP_DURATION } from '../../config/constants.js';

describe('TreeLogic', () => {
  test('T7: updateChop akkumulerer progress og returnerer true kun ved fuld completion', () => {
    const t = new TreeLogic(); // Én instans, sekventielle kald
    t.startChop();
    // Næsten færdig — ikke done endnu
    expect(t.updateChop(CHOP_DURATION - 1)).toBe(false);
    // Det sidste ms på SAMME instans → done
    expect(t.updateChop(1)).toBe(true);
  });
});

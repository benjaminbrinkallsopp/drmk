import { describe, test, expect } from 'vitest';
import CrocodileLogic from '../CrocodileLogic.js';

describe('CrocodileLogic', () => {
  test('T6: canAttack er false umiddelbart efter angreb', () => {
    const croc = new CrocodileLogic();
    expect(croc.canAttack()).toBe(true);
    croc.registerAttack();
    expect(croc.canAttack()).toBe(false);
  });

  test('T8: isPositionInsideZone returnerer korrekt', () => {
    const croc = new CrocodileLogic();
    const cfX = 400, cfY = 300, radius = 100;
    // 50px fra centrum → inde i 100px radius → blokér
    expect(croc.isPositionInsideZone(450, 300, cfX, cfY, radius)).toBe(true);
    // 150px fra centrum → udenfor → fri bevægelse
    expect(croc.isPositionInsideZone(550, 300, cfX, cfY, radius)).toBe(false);
  });
});

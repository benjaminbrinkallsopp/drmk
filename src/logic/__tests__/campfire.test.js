import { describe, test, expect } from 'vitest';
import CampfireLogic from '../CampfireLogic.js';
import { CAMPFIRE_RADIUS_PER_LOG } from '../../config/constants.js';

describe('CampfireLogic', () => {
  test('T1: burn reducerer woodStock over tid', () => {
    const c = new CampfireLogic(10);
    c.burn(1000); // 1 sekund
    expect(c.woodStock).toBeLessThan(10);
  });

  test('T2: getProtectionRadius er 0 når woodStock er 0', () => {
    const c = new CampfireLogic(0);
    expect(c.getProtectionRadius()).toBe(0);
  });

  test('T3a: isInsideZone returnerer true for punkt indenfor radius', () => {
    // woodStock=5 → radius = 5 * 20 = 100px
    const c = new CampfireLogic(5);
    expect(c.isInsideZone(400, 300, 420, 300)).toBe(true); // 20px væk
  });

  test('T3b: isInsideZone returnerer false for punkt udenfor radius', () => {
    // woodStock=5 → radius = 100px
    const c = new CampfireLogic(5);
    expect(c.isInsideZone(400, 300, 550, 300)).toBe(false); // 150px væk
  });
});

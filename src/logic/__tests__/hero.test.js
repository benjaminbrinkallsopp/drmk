import { describe, test, expect } from 'vitest';
import HeroLogic from '../HeroLogic.js';

describe('HeroLogic', () => {
  test('T4: takeDamage reducerer liv men aldrig under 0', () => {
    const h = new HeroLogic(); // life = HERO_MAX_LIFE = 5
    h.takeDamage(10);
    expect(h.life).toBe(0);
  });

  test('T5: deliverLog giver aldrig mere end 1 frø uanset antal leveringer', () => {
    const h = new HeroLogic();
    // Første levering
    h.pickupLog(); h.deliverLog(); // seeds = 1
    // Anden levering
    h.pickupLog(); h.deliverLog(); // seeds forbliver 1
    // Tredje levering — overflow-check
    h.pickupLog(); h.deliverLog();
    expect(h.seeds).toBe(1);
    expect(h.seeds).not.toBeGreaterThan(1);
  });
});

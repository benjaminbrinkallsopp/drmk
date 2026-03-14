import { CAMPFIRE_RADIUS_PER_LOG, FIRE_BURN_RATE } from '../config/constants.js';

export default class CampfireLogic {
  constructor(startWood) {
    this.woodStock = startWood;
  }

  addLog() {
    this.woodStock += 1;
  }

  burn(delta) {
    this.woodStock = Math.max(0, this.woodStock - FIRE_BURN_RATE * (delta / 1000));
  }

  getProtectionRadius() {
    return this.woodStock * CAMPFIRE_RADIUS_PER_LOG;
  }

  isInsideZone(cfX, cfY, x, y) {
    const dx = x - cfX;
    const dy = y - cfY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return dist < this.getProtectionRadius();
  }
}

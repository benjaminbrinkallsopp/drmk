import { HERO_MAX_LIFE } from '../config/constants.js';

export default class HeroLogic {
  constructor() {
    this.life = HERO_MAX_LIFE;
    this.carryingLog = false;
    this.seeds = 0;       // 0 or 1
    this.isChopping = false;
    this.justDamaged = false;
  }

  takeDamage(amount) {
    this.life = Math.max(0, this.life - amount);
    this.justDamaged = true;
  }

  isDead() {
    return this.life <= 0;
  }

  startChopping() {
    this.isChopping = true;
  }

  finishChopping() {
    this.isChopping = false;
  }

  pickupLog() {
    this.carryingLog = true;
    this.isChopping = false;
  }

  deliverLog() {
    if (!this.carryingLog) return false;
    this.carryingLog = false;
    if (this.seeds < 1) {
      this.seeds = 1;
    }
    return true;
  }

  plantSeed() {
    if (this.seeds <= 0 || this.isChopping) return false;
    this.seeds = 0;
    return true;
  }

  getSeeds() {
    return this.seeds;
  }
}

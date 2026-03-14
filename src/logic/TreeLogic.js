import { CHOP_DURATION } from '../config/constants.js';

export default class TreeLogic {
  constructor() {
    this.chopProgress = 0;
    this.isBeingChopped = false;
  }

  // Resume (or start) chopping — progress is preserved
  startChop() {
    this.isBeingChopped = true;
  }

  // Pause chopping without losing progress
  pauseChop() {
    this.isBeingChopped = false;
  }

  // Returns true when chopping is complete
  updateChop(delta) {
    if (!this.isBeingChopped) return false;
    this.chopProgress += delta;
    return this.chopProgress >= CHOP_DURATION;
  }

  // Reset for future use (e.g. if mechanic changes)
  reset() {
    this.isBeingChopped = false;
    this.chopProgress = 0;
  }
}

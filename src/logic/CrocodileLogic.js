import { CROC_SPEED, CROC_ATTACK_COOLDOWN, CROC_WANDER_INTERVAL, CROC_CHASE_RANGE, CROC_MAX_ZONE_PRESSES } from '../config/constants.js';

export default class CrocodileLogic {
  constructor() {
    this.vx = 0;
    this.vy = 0;
    this.attackCooldown = 0;
    this.wanderCooldown = Math.random() * CROC_WANDER_INTERVAL;
    this.consecutivePresses = 0;
    this.changeDirection();
  }

  // Called with no args on init (random direction).
  // Called with position info during gameplay to decide: chase, press on zone, or wander.
  changeDirection(myX, myY, heroX, heroY, heroOutsideZone, cfX, cfY) {
    let angle;

    if (myX !== undefined) {
      if (heroOutsideZone) {
        this.consecutivePresses = 0;
        const dx = heroX - myX;
        const dy = heroY - myY;
        if (Math.sqrt(dx * dx + dy * dy) < CROC_CHASE_RANGE) {
          // Chase hero with slight randomness so it doesn't feel robotic
          angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.5;
        }
      } else if (this.consecutivePresses < CROC_MAX_ZONE_PRESSES) {
        // Hero is safe in zone — press toward campfire a limited number of times
        const dx = cfX - myX;
        const dy = cfY - myY;
        angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.2;
        this.consecutivePresses++;
        // After max presses: angle stays undefined → random wander
      }
    }

    if (angle === undefined) {
      angle = Math.random() * Math.PI * 2;
    }

    this.vx = Math.cos(angle) * CROC_SPEED;
    this.vy = Math.sin(angle) * CROC_SPEED;
  }

  tickCooldown(delta) {
    if (this.attackCooldown > 0) this.attackCooldown -= delta;
    this.wanderCooldown -= delta;
  }

  shouldChangeDirection() {
    return this.wanderCooldown <= 0;
  }

  resetWanderCooldown() {
    // Add per-croc variation so they don't all update direction simultaneously
    this.wanderCooldown = CROC_WANDER_INTERVAL * (0.7 + Math.random() * 0.8);
  }

  canAttack() {
    return this.attackCooldown <= 0;
  }

  registerAttack() {
    this.attackCooldown = CROC_ATTACK_COOLDOWN;
  }

  // Point-in-circle test: returns true if proposed position is inside the protection zone
  isPositionInsideZone(newX, newY, cfX, cfY, radius) {
    if (radius <= 0) return false;
    const dx = newX - cfX;
    const dy = newY - cfY;
    return Math.sqrt(dx * dx + dy * dy) < radius;
  }
}

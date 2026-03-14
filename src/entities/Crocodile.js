import Phaser from 'phaser';
import CrocodileLogic from '../logic/CrocodileLogic.js';
import { CROC_ATTACK_RANGE, CROC_ATTACK_DAMAGE } from '../config/constants.js';

export default class Crocodile extends Phaser.GameObjects.Container {
  constructor(scene, x, y) {
    super(scene, x, y);
    this.logic = new CrocodileLogic();

    this.gfx = scene.add.graphics();
    this.add(this.gfx);
    this.drawCroc();

    scene.add.existing(this);
  }

  drawCroc() {
    this.gfx.clear();
    // Green body rectangle
    this.gfx.fillStyle(0x2d6a2d, 1);
    this.gfx.fillRect(-16, -8, 32, 16);
    // Darker snout
    this.gfx.fillStyle(0x1a4a1a, 1);
    this.gfx.fillRect(12, -5, 8, 10);
    // Eyes
    this.gfx.fillStyle(0xff4400, 1);
    this.gfx.fillCircle(-8, -6, 3);
    this.gfx.fillCircle(4, -6, 3);
    // Eye pupils
    this.gfx.fillStyle(0x000000, 1);
    this.gfx.fillCircle(-8, -6, 1.5);
    this.gfx.fillCircle(4, -6, 1.5);
  }

  tick(delta, campfireLogic, cfX, cfY, heroLogic, heroX, heroY) {
    this.logic.tickCooldown(delta);

    const heroOutsideZone = !campfireLogic.isInsideZone(cfX, cfY, heroX, heroY);

    // Update direction on interval
    if (this.logic.shouldChangeDirection()) {
      this.logic.changeDirection(this.x, this.y, heroX, heroY, heroOutsideZone, cfX, cfY);
      this.logic.resetWanderCooldown();
    }

    const newX = this.x + this.logic.vx * (delta / 1000);
    const newY = this.y + this.logic.vy * (delta / 1000);

    // Block movement into protection zone
    if (this.logic.isPositionInsideZone(newX, newY, cfX, cfY, campfireLogic.getProtectionRadius())) {
      this.logic.changeDirection(this.x, this.y, heroX, heroY, heroOutsideZone, cfX, cfY);
      this.logic.resetWanderCooldown();
    } else {
      this.x = Phaser.Math.Clamp(newX, 20, 780);
      this.y = Phaser.Math.Clamp(newY, 20, 580);
      if (this.x !== newX || this.y !== newY) {
        this.logic.changeDirection(this.x, this.y, heroX, heroY, heroOutsideZone, cfX, cfY);
        this.logic.resetWanderCooldown();
      }
    }

    // Attack hero if in range and outside zone
    if (heroOutsideZone && this.logic.canAttack()) {
      const dx = heroX - this.x;
      const dy = heroY - this.y;
      if (Math.sqrt(dx * dx + dy * dy) < CROC_ATTACK_RANGE) {
        heroLogic.takeDamage(CROC_ATTACK_DAMAGE);
        this.logic.registerAttack();
      }
    }
  }

  destroy(fromScene) {
    super.destroy(fromScene);
  }
}

import Phaser from 'phaser';
import { SEED_GROW_DURATION } from '../config/constants.js';

export default class Seed extends Phaser.GameObjects.Container {
  constructor(scene, x, y, onGrown) {
    super(scene, x, y);
    this.onGrown = onGrown;

    this.gfx = scene.add.graphics();
    this.gfx.fillStyle(0x8b6914, 1);
    this.gfx.fillCircle(0, 0, 4);
    this.add(this.gfx);

    // Store timer reference for cancellation in shutdown()
    this.timer = scene.time.addEvent({
      delay: SEED_GROW_DURATION,
      callback: this.grow,
      callbackScope: this,
    });

    scene.add.existing(this);
  }

  grow() {
    // Guard against callback firing after scene destruction
    if (!this.active) return;
    const x = this.x;
    const y = this.y;
    this.cancel();
    if (this.onGrown) this.onGrown(x, y);
  }

  cancel() {
    if (this.timer) {
      this.timer.remove();
      this.timer = null;
    }
    this.destroy();
  }
}

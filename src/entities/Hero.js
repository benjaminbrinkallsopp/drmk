import Phaser from 'phaser';
import HeroLogic from '../logic/HeroLogic.js';
import { HERO_SPEED } from '../config/constants.js';

export default class Hero extends Phaser.GameObjects.Container {
  constructor(scene, x, y) {
    super(scene, x, y);
    this.logic = new HeroLogic();

    this.gfx = scene.add.graphics();
    this.add(this.gfx);

    this.logIcon = scene.add.graphics();
    this.add(this.logIcon);

    this.keys = scene.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
    });

    this.isFlashing = false;
    this.drawHero();
    scene.add.existing(this);
  }

  drawHero() {
    this.gfx.clear();
    // Pink/purple circle body
    this.gfx.fillStyle(0xcc44cc, 1);
    this.gfx.fillCircle(0, 0, 12);
    // Skirt triangle
    this.gfx.fillStyle(0xff88ff, 1);
    this.gfx.fillTriangle(-10, 8, 10, 8, 0, 20);
    // Face dot
    this.gfx.fillStyle(0xffffff, 1);
    this.gfx.fillCircle(0, -4, 5);
  }

  flash() {
    if (this.isFlashing) return;
    this.isFlashing = true;
    this.gfx.clear();
    this.gfx.fillStyle(0xff2222, 1);
    this.gfx.fillCircle(0, 0, 12);
    this.gfx.fillStyle(0xff6666, 1);
    this.gfx.fillTriangle(-10, 8, 10, 8, 0, 20);
    this.gfx.fillStyle(0xffffff, 1);
    this.gfx.fillCircle(0, -4, 5);
    this.scene.time.delayedCall(300, () => {
      this.isFlashing = false;
      this.drawHero();
    });
  }

  move(delta) {

    let vx = 0;
    let vy = 0;
    if (this.keys.left.isDown) vx -= 1;
    if (this.keys.right.isDown) vx += 1;
    if (this.keys.up.isDown) vy -= 1;
    if (this.keys.down.isDown) vy += 1;

    // Normalize diagonal movement
    if (vx !== 0 && vy !== 0) {
      vx *= 0.707;
      vy *= 0.707;
    }

    this.x += vx * HERO_SPEED * (delta / 1000);
    this.y += vy * HERO_SPEED * (delta / 1000);

    // Clamp to world bounds
    this.x = Phaser.Math.Clamp(this.x, 20, 780);
    this.y = Phaser.Math.Clamp(this.y, 20, 580);
  }

  updateVisuals() {
    this.logIcon.clear();
    if (this.logic.carryingLog) {
      // Small brown rectangle above hero = carried log
      this.logIcon.fillStyle(0x8b4513, 1);
      this.logIcon.fillRect(-8, -30, 16, 8);
    }
  }
}

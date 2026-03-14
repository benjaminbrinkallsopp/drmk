import Phaser from 'phaser';
import TreeLogic from '../logic/TreeLogic.js';
import { CHOP_DURATION } from '../config/constants.js';

export default class Tree extends Phaser.GameObjects.Container {
  constructor(scene, x, y) {
    super(scene, x, y);
    this.logic = new TreeLogic();

    this.gfx = scene.add.graphics();
    this.add(this.gfx);

    this.progressBg = scene.add.graphics();
    this.add(this.progressBg);

    this.drawTree();
    scene.add.existing(this);
  }

  drawTree() {
    this.gfx.clear();
    // Brown trunk
    this.gfx.fillStyle(0x8b4513, 1);
    this.gfx.fillRect(-4, 4, 8, 12);
    // Green crown
    this.gfx.fillStyle(0x228b22, 1);
    this.gfx.fillCircle(0, -4, 14);
    // Darker green detail
    this.gfx.fillStyle(0x006400, 1);
    this.gfx.fillCircle(-4, -6, 7);
  }

  updateProgressBar() {
    this.progressBg.clear();
    if (!this.logic.isBeingChopped) return;

    const progress = Math.min(1, this.logic.chopProgress / CHOP_DURATION);
    const barW = 30;
    const barH = 4;
    const barY = 22;

    // Background
    this.progressBg.fillStyle(0x333333, 1);
    this.progressBg.fillRect(-barW / 2, barY, barW, barH);
    // Fill
    this.progressBg.fillStyle(0xffcc00, 1);
    this.progressBg.fillRect(-barW / 2, barY, barW * progress, barH);
  }
}

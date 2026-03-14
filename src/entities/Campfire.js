import Phaser from 'phaser';
import CampfireLogic from '../logic/CampfireLogic.js';
import { CAMPFIRE_START_WOOD } from '../config/constants.js';

export default class Campfire extends Phaser.GameObjects.Container {
  constructor(scene, x, y) {
    super(scene, x, y);
    this.logic = new CampfireLogic(CAMPFIRE_START_WOOD);

    // Protection zone circle (drawn behind everything)
    this.zone = scene.add.graphics();
    this.add(this.zone);

    // Fire base
    this.fireGfx = scene.add.graphics();
    this.add(this.fireGfx);

    this.logPile = scene.add.graphics();
    this.add(this.logPile);

    this.drawFire();
    scene.add.existing(this);
  }

  drawFire() {
    this.fireGfx.clear();
    // Orange base circle
    this.fireGfx.fillStyle(0xff6600, 1);
    this.fireGfx.fillCircle(0, 0, 14);
    // Yellow flame triangles
    this.fireGfx.fillStyle(0xffdd00, 1);
    this.fireGfx.fillTriangle(-8, -8, 0, -22, 8, -8);
    this.fireGfx.fillTriangle(-5, -6, 5, -16, 10, -4);
    this.fireGfx.fillTriangle(-10, -4, -5, -16, 2, -6);
  }

  preUpdate() {
    const radius = this.logic.getProtectionRadius();
    this.zone.clear();
    if (radius > 0) {
      this.zone.fillStyle(0x44ff44, 0.12);
      this.zone.fillCircle(0, 0, radius);
      this.zone.lineStyle(2, 0x44ff44, 0.4);
      this.zone.strokeCircle(0, 0, radius);
    }
    this.drawLogPile(Math.ceil(this.logic.woodStock));
  }

  drawLogPile(count) {
    this.logPile.clear();
    const display = Math.min(count, 15);
    if (display <= 0) return;

    const logW = 14;
    const logH = 4;
    const gap = 1;
    const logsPerRow = 3;
    const rowCount = Math.ceil(display / logsPerRow);
    const startX = -(logsPerRow * (logW + gap) - gap) / 2;

    for (let i = 0; i < display; i++) {
      const row = Math.floor(i / logsPerRow);
      const col = i % logsPerRow;
      const x = startX + col * (logW + gap);
      const y = 22 + (rowCount - 1 - row) * (logH + gap); // stack upward from base
      this.logPile.fillStyle(0x8b4513, 1);
      this.logPile.fillRect(x, y, logW, logH);
      this.logPile.fillStyle(0x5c2d0a, 1);
      this.logPile.fillRect(x, y, 2, logH);
      this.logPile.fillRect(x + logW - 2, y, 2, logH);
    }
  }

  getProtectionRadius() {
    return this.logic.getProtectionRadius();
  }
}

import Phaser from 'phaser';
import { HERO_MAX_LIFE } from '../config/constants.js';

export default class LifeBar extends Phaser.GameObjects.Container {
  constructor(scene) {
    super(scene, 10, 10);
    this.setScrollFactor(0);

    this.hearts = [];
    for (let i = 0; i < HERO_MAX_LIFE; i++) {
      const heart = scene.add.graphics();
      heart.x = i * 22;
      this.add(heart);
      this.hearts.push(heart);
    }

    this.update(HERO_MAX_LIFE);
    scene.add.existing(this);
  }

  update(currentLife) {
    this.hearts.forEach((heart, i) => {
      heart.clear();
      if (i < currentLife) {
        heart.fillStyle(0xff2244, 1);
      } else {
        heart.fillStyle(0x553333, 1);
      }
      // Simple heart shape: circle + triangle
      heart.fillCircle(-4, 0, 6);
      heart.fillCircle(4, 0, 6);
      heart.fillTriangle(-9, 3, 9, 3, 0, 12);
    });
  }
}

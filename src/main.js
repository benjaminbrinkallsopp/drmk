import Phaser from 'phaser';
import GameScene from './scenes/GameScene.js';
import GameOverScene from './scenes/GameOverScene.js';
import CreditsScene from './scenes/CreditsScene.js';

const config = {
  type: Phaser.CANVAS,
  width: 800,
  height: 600,
  backgroundColor: '#1a1a1a',
  scene: [GameScene, GameOverScene, CreditsScene],
};

new Phaser.Game(config);

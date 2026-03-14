import Phaser from 'phaser';

export default class CreditsScene extends Phaser.Scene {
  constructor() {
    super({ key: 'CreditsScene' });
  }

  create() {
    this.add.rectangle(400, 300, 800, 600, 0x0d0d1a);

    this.add.text(400, 160, '🐊 Det Regner med Krokodiller 🐊', {
      fontSize: '26px',
      fontFamily: 'monospace',
      color: '#44ff88',
    }).setOrigin(0.5);

    this.add.text(400, 260, 'Lavet af', {
      fontSize: '20px',
      fontFamily: 'monospace',
      color: '#888888',
    }).setOrigin(0.5);

    this.add.text(400, 310, 'Dunia', {
      fontSize: '48px',
      fontFamily: 'monospace',
      color: '#ffffff',
    }).setOrigin(0.5);

    this.add.text(400, 375, 'med lidt hjælp fra sin far', {
      fontSize: '20px',
      fontFamily: 'monospace',
      color: '#aaaaaa',
    }).setOrigin(0.5);

    // Back button
    const backBtn = this.add.text(400, 470, '←  Tilbage', {
      fontSize: '22px',
      fontFamily: 'monospace',
      color: '#aaaaaa',
      backgroundColor: '#1a1a2a',
      padding: { x: 16, y: 8 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    backBtn.on('pointerover', () => backBtn.setColor('#ffffff'));
    backBtn.on('pointerout', () => backBtn.setColor('#aaaaaa'));
    backBtn.on('pointerdown', () => this.scene.start('GameOverScene'));
  }
}

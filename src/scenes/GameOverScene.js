import Phaser from 'phaser';

export default class GameOverScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameOverScene' });
  }

  create() {
    this.add.rectangle(400, 300, 800, 600, 0x0a0a0a);

    this.add.text(400, 180, 'Game Over', {
      fontSize: '64px',
      fontFamily: 'monospace',
      color: '#ff2244',
    }).setOrigin(0.5);

    this.add.text(400, 260, '🐊 Krokodillen spiste din helt 🐊', {
      fontSize: '20px',
      fontFamily: 'monospace',
      color: '#aaaaaa',
    }).setOrigin(0.5);

    // Restart button
    const restartBtn = this.add.text(400, 370, '▶  Spil igen', {
      fontSize: '28px',
      fontFamily: 'monospace',
      color: '#ffffff',
      backgroundColor: '#224422',
      padding: { x: 20, y: 10 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    restartBtn.on('pointerover', () => restartBtn.setColor('#aaffaa'));
    restartBtn.on('pointerout', () => restartBtn.setColor('#ffffff'));
    restartBtn.on('pointerdown', () => this.scene.start('GameScene'));

    // Credits button
    const creditsBtn = this.add.text(400, 450, '★  Credits', {
      fontSize: '22px',
      fontFamily: 'monospace',
      color: '#aaaaaa',
      backgroundColor: '#222233',
      padding: { x: 16, y: 8 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    creditsBtn.on('pointerover', () => creditsBtn.setColor('#ccccff'));
    creditsBtn.on('pointerout', () => creditsBtn.setColor('#aaaaaa'));
    creditsBtn.on('pointerdown', () => this.scene.start('CreditsScene'));
  }
}

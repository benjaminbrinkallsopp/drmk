import Phaser from 'phaser';

export default class SeedBar extends Phaser.GameObjects.Container {
  constructor(scene, onPlant) {
    // Position bottom-left for easy visibility
    super(scene, 10, 540);
    this.setScrollFactor(0);
    this.onPlant = onPlant;

    // Plant button background
    this.btnGfx = scene.add.graphics();
    this.add(this.btnGfx);

    // Plant button label — shows Q shortcut
    this.btnText = scene.add.text(10, 0, '🌱 Plant  [Q]', {
      fontSize: '18px',
      fontFamily: 'monospace',
      color: '#ffffff',
      padding: { x: 12, y: 8 },
    }).setOrigin(0, 0.5);
    this.add(this.btnText);

    // Make button interactive
    this.btnGfx.setInteractive(
      new Phaser.Geom.Rectangle(0, -22, 180, 44),
      Phaser.Geom.Rectangle.Contains
    );
    this.btnGfx.on('pointerdown', () => {
      if (this.active && this.isActive) this.onPlant();
    });

    this.isActive = false;
    this.update(0, false);
    scene.add.existing(this);
  }

  update(seeds, isOutsideZone) {
    this.isActive = seeds > 0 && isOutsideZone;

    // Button background
    this.btnGfx.clear();
    this.btnGfx.fillStyle(this.isActive ? 0x2a5c2a : 0x2a2a2a, 0.85);
    this.btnGfx.fillRoundedRect(0, -22, 180, 44, 8);
    this.btnGfx.lineStyle(2, this.isActive ? 0x66ff66 : 0x555555, 1);
    this.btnGfx.strokeRoundedRect(0, -22, 180, 44, 8);

    this.btnText.setColor(this.isActive ? '#aaffaa' : '#555555');

    // Show reason if inactive
    if (!this.isActive) {
      const reason = seeds <= 0 ? '(ingen frø)' : '(gå ud af zonen)';
      this.btnText.setText(`🌱 Plant  [Q]  ${reason}`);
      this.btnText.setFontSize(13);
    } else {
      this.btnText.setText('🌱 Plant  [Q]');
      this.btnText.setFontSize(18);
    }
  }
}

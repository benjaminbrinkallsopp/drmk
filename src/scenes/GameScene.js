import Phaser from 'phaser';
import Campfire from '../entities/Campfire.js';
import Hero from '../entities/Hero.js';
import Tree from '../entities/Tree.js';
import Seed from '../entities/Seed.js';
import Crocodile from '../entities/Crocodile.js';
import LifeBar from '../ui/LifeBar.js';
import SeedBar from '../ui/SeedBar.js';
import {
  CROC_COUNT, TREE_COUNT, TREE_SPAWN_MIN_DIST, CARRY_RANGE, DELIVER_RANGE,
} from '../config/constants.js';

const CF_X = 400;
const CF_Y = 300;

export default class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  create() {
    // Background
    this.add.rectangle(400, 300, 800, 600, 0xc4a35a);

    // Campfire at center
    this.campfire = new Campfire(this, CF_X, CF_Y);

    // Trees — spawn outside max zone radius
    this.trees = [];
    for (let i = 0; i < TREE_COUNT; i++) {
      this.spawnTree();
    }

    // Crocodiles — spawn near world edges
    this.crocs = [];
    for (let i = 0; i < CROC_COUNT; i++) {
      const edge = Math.floor(Math.random() * 4);
      let cx, cy;
      if (edge === 0) { cx = Phaser.Math.Between(50, 750); cy = 30; }
      else if (edge === 1) { cx = Phaser.Math.Between(50, 750); cy = 570; }
      else if (edge === 2) { cx = 30; cy = Phaser.Math.Between(50, 550); }
      else { cx = 770; cy = Phaser.Math.Between(50, 550); }
      this.crocs.push(new Crocodile(this, cx, cy));
    }

    // Hero — starts next to campfire
    this.hero = new Hero(this, CF_X + 60, CF_Y);

    // HUD
    this.lifeBar = new LifeBar(this);
    this.seedBar = new SeedBar(this, () => this.plantSeed());

    // Q key shortcut for planting
    this.qKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Q);

    // Seeds in progress
    this.seeds = [];

    // Active tree being chopped
    this.activeTree = null;
  }

  spawnTree(x, y) {
    if (x === undefined) {
      // Random position at least TREE_SPAWN_MIN_DIST from center
      let tx, ty;
      let attempts = 0;
      do {
        tx = Phaser.Math.Between(40, 760);
        ty = Phaser.Math.Between(40, 560);
        const dx = tx - CF_X;
        const dy = ty - CF_Y;
        attempts++;
      } while (Math.sqrt((tx - CF_X) ** 2 + (ty - CF_Y) ** 2) < TREE_SPAWN_MIN_DIST && attempts < 50);
      x = tx; y = ty;
    }
    const tree = new Tree(this, x, y);
    this.trees.push(tree);
    return tree;
  }

  plantSeed() {
    if (this.campfire.logic.isInsideZone(CF_X, CF_Y, this.hero.x, this.hero.y)) return;
    if (!this.hero.logic.plantSeed()) return;
    const seed = new Seed(this, this.hero.x, this.hero.y, (sx, sy) => {
      // Remove seed from array and spawn tree
      this.seeds = this.seeds.filter(s => s !== seed);
      this.spawnTree(sx, sy);
    });
    this.seeds.push(seed);
  }

  update(time, delta) {
    // 1. Burn fire
    this.campfire.logic.burn(delta);
    this.campfire.preUpdate();

    // 1b. Burn any trees inside the protection zone
    this.trees = this.trees.filter(tree => {
      const dx = tree.x - CF_X;
      const dy = tree.y - CF_Y;
      if (Math.sqrt(dx * dx + dy * dy) < this.campfire.logic.getProtectionRadius()) {
        if (this.activeTree === tree) {
          this.hero.logic.finishChopping();
          this.activeTree = null;
        }
        tree.destroy();
        return false;
      }
      return true;
    });

    // 2. Move hero
    this.hero.move(delta);

    // 3. Is hero outside zone?
    const heroOutsideZone = !this.campfire.logic.isInsideZone(CF_X, CF_Y, this.hero.x, this.hero.y);

    // Q key — plant seed shortcut
    if (Phaser.Input.Keyboard.JustDown(this.qKey)) {
      this.plantSeed();
    }

    // 4. Chop progress — continues while hero stays near tree, pauses when they walk away
    if (this.activeTree) {
      const dx = this.hero.x - this.activeTree.x;
      const dy = this.hero.y - this.activeTree.y;
      if (Math.sqrt(dx * dx + dy * dy) < CARRY_RANGE) {
        const done = this.activeTree.logic.updateChop(delta);
        this.activeTree.updateProgressBar();
        if (done) {
          this.activeTree.destroy();
          this.trees = this.trees.filter(t => t !== this.activeTree);
          this.activeTree = null;
          this.hero.logic.pickupLog();
        }
      } else {
        // Hero walked away — pause, progress saved on tree
        this.activeTree.logic.pauseChop();
        this.activeTree.updateProgressBar();
        this.hero.logic.finishChopping();
        this.activeTree = null;
      }
    }

    // 5. Chop detection — outside zone, not already at a tree, not carrying
    if (heroOutsideZone && !this.activeTree && !this.hero.logic.carryingLog) {
      for (const tree of this.trees) {
        const dx = this.hero.x - tree.x;
        const dy = this.hero.y - tree.y;
        if (Math.sqrt(dx * dx + dy * dy) < CARRY_RANGE) {
          this.hero.logic.startChopping();
          tree.logic.startChop();
          this.activeTree = tree;
          break;
        }
      }
    }

    // 6. Delivery — carrying log + near campfire
    if (this.hero.logic.carryingLog) {
      const dx = this.hero.x - CF_X;
      const dy = this.hero.y - CF_Y;
      if (Math.sqrt(dx * dx + dy * dy) < DELIVER_RANGE) {
        this.hero.logic.deliverLog();
        this.campfire.logic.addLog();
      }
    }

    // 7. Crocodile ticks
    for (const croc of this.crocs) {
      croc.tick(delta, this.campfire.logic, CF_X, CF_Y, this.hero.logic, this.hero.x, this.hero.y);
    }

    // 7b. Damage feedback
    if (this.hero.logic.justDamaged) {
      this.hero.logic.justDamaged = false;
      this.hero.flash();
      this.cameras.main.shake(150, 0.008);
      // Interrupt chopping — progress is saved on the tree
      if (this.activeTree) {
        this.activeTree.logic.pauseChop();
        this.activeTree.updateProgressBar();
        this.hero.logic.finishChopping();
        this.activeTree = null;
      }
    }

    // 8. Death check
    if (this.hero.logic.isDead()) {
      this.scene.start('GameOverScene');
      return;
    }

    // 9. Update visuals
    this.hero.updateVisuals();
    this.lifeBar.update(this.hero.logic.life);
    this.seedBar.update(this.hero.logic.seeds, heroOutsideZone);
  }

  shutdown() {
    // Cancel all seed timers first (prevents callback on destroyed scene)
    if (this.seeds) {
      for (const seed of this.seeds) seed.cancel();
      this.seeds = [];
    }
    // Destroy all entities
    if (this.campfire) this.campfire.destroy();
    if (this.hero) this.hero.destroy();
    if (this.trees) { this.trees.forEach(t => t.destroy()); this.trees = []; }
    if (this.crocs) { this.crocs.forEach(c => c.destroy()); this.crocs = []; }
    if (this.lifeBar) this.lifeBar.destroy();
    if (this.seedBar) this.seedBar.destroy();
    this.activeTree = null;
  }
}

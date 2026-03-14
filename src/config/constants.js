// ─── DIFFICULTY: CAMPFIRE ────────────────────────────────────────────────────
// Zone radius = START_WOOD × RADIUS_PER_LOG (start: 5×10 = 50px)
export const CAMPFIRE_START_WOOD = 6;
export const CAMPFIRE_RADIUS_PER_LOG = 10;   // px per log. ↑ = bigger zone per log
export const FIRE_BURN_RATE = 0.05;          // logs/sec burned. ↑ = fire dies faster

// ─── DIFFICULTY: HERO ────────────────────────────────────────────────────────
export const HERO_SPEED = 150;               // px/sec. ↑ = easier to escape
export const HERO_MAX_LIFE = 5;              // hearts. ↑ = more forgiving
export const CHOP_DURATION = 2000;          // ms to fell a tree. ↑ = slower
export const CARRY_RANGE = 28;              // px to trigger chop/pickup. ↑ = easier
export const DELIVER_RANGE = 50;            // px to deliver log to campfire. ↑ = easier

// ─── DIFFICULTY: CROCODILES ──────────────────────────────────────────────────
export const CROC_COUNT = 4;                // number of crocs. ↑ = harder
export const CROC_SPEED = 60;               // px/sec. ↑ = harder (was 80)
export const CROC_CHASE_RANGE = 200;        // px detection radius. ↑ = smarter/harder (was 280)
export const CROC_WANDER_INTERVAL = 800;   // ms base interval between direction updates. ↓ = smarter chase
export const CROC_MAX_ZONE_PRESSES = 3;    // presses against zone before croc gives up and wanders. ↑ = more persistent
export const CROC_ATTACK_RANGE = 40;        // px to trigger attack. ↑ = harder
export const CROC_ATTACK_DAMAGE = 1;        // life lost per hit. ↑ = harder
export const CROC_ATTACK_COOLDOWN = 1000;   // ms between attacks. ↓ = harder

// ─── WORLD ───────────────────────────────────────────────────────────────────
export const TREE_COUNT = 17;
export const TREE_MIN_DIST_FROM_ZONE = 80;  // extra px beyond zone radius for tree spawn
export const SEED_GROW_DURATION = 30000;    // ms for seed to grow into tree

// ─── DERIVED (do not edit) ───────────────────────────────────────────────────
export const MAX_ZONE_RADIUS = CAMPFIRE_START_WOOD * CAMPFIRE_RADIUS_PER_LOG;
export const TREE_SPAWN_MIN_DIST = MAX_ZONE_RADIUS + TREE_MIN_DIST_FROM_ZONE;

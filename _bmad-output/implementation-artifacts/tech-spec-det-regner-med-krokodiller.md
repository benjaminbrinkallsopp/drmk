---
title: 'Det Regner med Krokodiller'
slug: 'det-regner-med-krokodiller'
created: '2026-02-20'
status: 'implementation-complete'
stepsCompleted: [1, 2, 3, 4]
tech_stack: ['Phaser.js v3', 'Vanilla JS (ES6 modules)', 'HTML5 Canvas', 'Vercel']
files_to_modify:
  - index.html
  - package.json
  - vercel.json
  - src/main.js
  - src/config/constants.js
  - src/scenes/GameScene.js
  - src/scenes/GameOverScene.js
  - src/scenes/CreditsScene.js
  - src/entities/Hero.js
  - src/entities/Campfire.js
  - src/entities/Crocodile.js
  - src/entities/Tree.js
  - src/entities/Seed.js
  - src/ui/LifeBar.js
  - src/ui/SeedBar.js
code_patterns:
  - 'Phaser Scene-baseret arkitektur'
  - 'Entity-klasser der extender Phaser.GameObjects.Container'
  - 'Geometrisk rendering via Phaser Graphics API (ingen billeder)'
  - 'Update-loop til dynamisk bålradius og AI-adfærd'
  - 'GameScene.shutdown() destroyer alle entities ved scene-skift'
test_patterns:
  - 'Vitest unit tests for ren spil-logik (ingen Phaser-afhængighed)'
  - 'Logik-klasser adskilt fra Phaser Container/Graphics'
  - 'Manuel test-tjekliste for gameplay og balance'
---

# Tech-Spec: Det Regner med Krokodiller

**Created:** 2026-02-20

## Overview

### Problem Statement

Byg et browser-baseret overlevelsespil hvor spilleren balancerer ressource-styring (træ til bålet) med personlig sikkerhed. Helten er en pige der skal hente træ udenfor bålens beskyttelseszone — mens krokodiller patruljerer udenfor. Gør hun ingenting, krymper zonen og krokodillerne kommer tættere og tættere.

### Solution

Top-down web-spil implementeret med Phaser.js v3 og Vanilla JS ES6. Helten styres med WASD. Verdenen renderes med programmatisk geometri. Deploy som statisk site på Vercel.

### Scope

**In Scope:**
- 🗺️ Top-down kort med minimalistisk geometri (små ikoner, synligt område)
- 🔥 Bålplads i midten med dynamisk beskyttelseszone (radius krymper/vokser med træbeholdning)
- 🧍‍♀️ Helt (pige) styret med WASD — fremtidig mulighed for at vælge køn
- 🪵 Træfældning udenfor zonen (tager tid, nærheds-baseret) — max 1 træ ad gangen
- 🌱 Frømekanik: helten får 1 frø per leveret log. Kan kun bære 1 frø ad gangen. Planter via dedikeret synlig knap.
- 🐊 Krokodiller vandrer tilfældigt UDENFOR zonen — angriber helten når hun er udenfor og indenfor angrebsafstand
- ❤️ Liv-indikator (HUD), game over KUN ved krokodilledrab (liv = 0)
- 📜 Credits-side: "Lavet af Dunia med lidt hjælp fra sin far"
- 🚀 Deploy på Vercel

**Out of Scope:**
- Lyd/musik (første version)
- Valg af heltens køn (fremtidig feature)
- Multiple levels
- Highscore/leaderboard
- Mobile touch controls

---

## Context for Development

### Kerne-gameplay loop

```
1. Helten starter ved bålet (medium beskyttelseszone)
2. Bålet brænder træ langsomt → zonen krymper
3. Helten forlader zonen → fælder træ → bærer det hjem
4. Log leveres til bålet → zonen vokser + helten får 1 frø
5. Helten kan plante frø udenfor zonen → frø gror til nyt træ (30s)
6. Krokodiller angriber helten udenfor zonen
7. Liv = 0 → Game Over
8. Gør helten ingenting → zonen krymper → krokodiller kommer tættere → hun dør
```

### Rumlig layout (vigtigt!)

- **Bålet**: Centrum af verdenen
- **Beskyttelseszone**: Cirkulær radius rundt om bålet — krymper/vokser
- **Træer**: Spawner ALTID udenfor zonen, selv når zonen er på maksimum. Træerne er relativt langt fra zone-kanten.
- **Krokodiller**: Vandrer frit UDENFOR zonen — stopper ved zone-grænsen
- **Ingen rumlig tvetydighed**: Helten kan aldrig interagere med træer mens hun er i zonen

### Codebase Patterns

Confirmed Clean Slate — greenfield Phaser.js projekt.

- **Scene-flow**: `main.js` → `GameScene` → `GameOverScene` / `CreditsScene`
- **Entities**: Extender `Phaser.GameObjects.Container`, tegnes via `Phaser.GameObjects.Graphics`
- **AI**: Tilfældig vandring med retningsskift hvert ~1-2s. Angrebscooldown ~1s. Stopper ved zone-grænsen.
- **Dynamisk zone**: `Campfire.burn(delta)` reducerer `woodStock` → `getProtectionRadius()` returnerer `woodStock * CAMPFIRE_RADIUS_PER_LOG`. Når `woodStock = 0` er radius = 0 — ingen beskyttelse.
- **Logik adskilt fra rendering**: `CampfireLogic`, `HeroLogic`, `CrocodileLogic`, `TreeLogic` er rene JS-klasser uden Phaser-afhængighed — kan testes med Vitest. Phaser Container-klasser wrapper disse og håndterer rendering.
- **Interaktion**: Distance-check i GameScene update-loop (ikke Phaser Physics)
- **Frø-økonomi**: 1 frø optjenes per log leveret til bålet. Max 1 frø i beholdning ad gangen.
- **Shutdown**: `GameScene` implementerer `shutdown()` der kalder `destroy()` på alle entities — forhindrer memory leak ved scene-restart

### Files to Reference

| File | Purpose |
| ---- | ------- |
| `index.html` | Entry point — canvas mount |
| `package.json` | Phaser v3 + Vite dependency + scripts |
| `vercel.json` | Statisk site config + SPA rewrite-regel |
| `src/main.js` | Phaser game config og scene-registrering |
| `src/config/constants.js` | Alle gameplay-konstanter med tuning-ranges |
| `src/scenes/GameScene.js` | Hoved-gameplay + shutdown handler |
| `src/scenes/GameOverScene.js` | Game over med restart og credits-knap |
| `src/scenes/CreditsScene.js` | Credits: "Lavet af Dunia med lidt hjælp fra sin far" |
| `src/entities/Hero.js` | Helt (pige): WASD, bær-tilstand, liv, frø-beholdning |
| `src/entities/Campfire.js` | Bål: woodStock, burn, dynamisk radius |
| `src/entities/Crocodile.js` | Krokodille: vandring, zone-check, angreb + cooldown |
| `src/entities/Tree.js` | Træ: fældnings-timer + progressbar |
| `src/entities/Seed.js` | Frø: vækst-timer → spawner nyt Tree |
| `src/ui/LifeBar.js` | HUD: liv-indikator (hjerter) |
| `src/ui/SeedBar.js` | HUD: frø-indikator (0 eller 1 frø) + "Plant frø"-knap |

### Technical Decisions

- **Framework**: Phaser.js v3
- **Dev server**: Vite (hurtig, zero-config ES6 modules)
- **Renderer**: Canvas for simplicitet og bred browserkompatibilitet
- **Grafik**: Programmatisk geometri via Phaser Graphics API — ingen billedfiler
- **Deploy**: Vercel statisk site via `vite build` → `dist/`
- **Konstanter**: Samlet i `src/config/constants.js` med tuning-ranges i kommentarer

---

## Implementation Plan

### Tasks

- [x] **Task 1: Projektscaffolding**
  - Filer: `package.json`, `index.html`, `src/main.js`
  - Action: Initialiser npm-projekt med Phaser v3 og Vite. `index.html` med canvas-mount. `main.js` med `Phaser.Game` config: Canvas renderer, 800×600, scene-liste `[GameScene, GameOverScene, CreditsScene]`. Scripts: `"dev": "vite"`, `"build": "vite build"`.
  - Notes: Brug `import Phaser from 'phaser'` i ES6 module-stil.

- [x] **Task 2: Konstanter og config**
  - Fil: `src/config/constants.js`
  - Action: Eksportér alle gameplay-konstanter med tuning-ranges i kommentarer:
    ```js
    export const CAMPFIRE_START_WOOD = 10;       // Starting logs in fire
    export const CAMPFIRE_RADIUS_PER_LOG = 20;   // Pixels per log. Range: 15–30
    export const FIRE_BURN_RATE = 0.05;          // Logs/second. Range: 0.03–0.1
    // NOTE: No minimum radius — zone CAN reach 0. Hero fully exposed when fire dies.
    export const HERO_SPEED = 150;               // Pixels/second. Range: 100–200
    export const HERO_MAX_LIFE = 5;              // Number of hearts
    export const CHOP_DURATION = 3000;           // Ms to fell a tree. Range: 2000–5000
    export const CARRY_RANGE = 60;               // Distance to trigger log pickup
    export const DELIVER_RANGE = 80;             // Distance to deliver log to fire
    export const CROC_SPEED = 80;                // Pixels/second. Range: 50–120
    export const CROC_COUNT = 4;                 // Number of crocodiles
    export const CROC_WANDER_INTERVAL = 1500;    // Ms between direction changes
    export const CROC_ATTACK_RANGE = 40;         // Attack distance in pixels
    export const CROC_ATTACK_DAMAGE = 1;         // Life lost per attack
    export const CROC_ATTACK_COOLDOWN = 1000;    // Ms between attacks
    export const TREE_COUNT = 6;                 // Starting tree clusters
    // Trees spawn at distance from campfire CENTER = max_zone_radius + TREE_MIN_DIST_FROM_ZONE
    // = (CAMPFIRE_START_WOOD * CAMPFIRE_RADIUS_PER_LOG) + TREE_MIN_DIST_FROM_ZONE = 200 + 80 = 280px
    export const TREE_MIN_DIST_FROM_ZONE = 80;   // Extra px beyond max zone radius (280px from center)
    export const SEED_GROW_DURATION = 30000;     // Ms for seed to grow. Range: 20000–60000
    ```
  - Notes: Ingen minimum radius. Zonen KAN forsvinde helt (woodStock = 0 → radius = 0). Helten er da fuldt eksponeret.

- [x] **Task 3: Campfire entity**
  - Fil: `src/entities/Campfire.js`
  - Action: Split i to dele:
    1. **`src/logic/CampfireLogic.js`** (ren JS, ingen Phaser): Hold `woodStock`. Metoder: `addLog()`, `burn(delta)` (reducér med `FIRE_BURN_RATE * delta/1000`, aldrig under 0), `getProtectionRadius()` → `woodStock * CAMPFIRE_RADIUS_PER_LOG`, `isInsideZone(cx, cy, x, y)` → distance-check mod radius.
    2. **`src/entities/Campfire.js`** (Phaser Container): Wrapper der bruger `CampfireLogic`. Tegn bål (orange cirkel + gule trekanter). Opdatér og tegn beskyttelsescirkel (halv-transparent grøn) hvert frame baseret på `logic.getProtectionRadius()`.
  - Notes: Ingen minimum radius — zonen forsvinder når `woodStock = 0`.

- [x] **Task 4: Hero entity**
  - Fil: `src/entities/Hero.js`
  - Action: Split i to dele:
    1. **`src/logic/HeroLogic.js`** (ren JS): Hold `life`, `carryingLog`, `seeds`, `isChopping`. Metoder: `takeDamage(amount)` (aldrig under 0), `pickupLog()` (sæt carryingLog=true, isChopping=false), `deliverLog()` → returnér true + incrementér seeds (max 1), `plantSeed()` → returnér true og sæt seeds=0 KUN hvis seeds > 0 OG `isChopping === false`, `isDead()` → `life <= 0`, `startChopping()` (sæt isChopping=true), `finishChopping()` (sæt isChopping=false).
    2. **`src/entities/Hero.js`** (Phaser Container): Wrapper. Pink/lilla cirkel + kjole-trekant. `move(cursors, delta)`: returnér tidligt (ingen bevægelse) hvis `logic.isChopping === true`. WASD via `scene.input.keyboard.addKeys`. Vis log-ikon over helten når `logic.carryingLog`.
  - Notes: Frø-indikator opdateres via SeedBar baseret på `logic.seeds`.

- [x] **Task 5: Tree entity**
  - Fil: `src/entities/Tree.js`
  - Action: Split i to dele:
    1. **`src/logic/TreeLogic.js`** (ren JS): Hold `chopProgress`, `isBeingChopped`. Metoder: `startChop()` (sæt isBeingChopped=true, **reset chopProgress=0** — ny fældning starter altid forfra), `updateChop(delta)` → returnér `true` når `chopProgress >= CHOP_DURATION`, `reset()` (sæt isBeingChopped=false, chopProgress=0 — bruges hvis helten afbryder fældning ved at bevæge sig; ikke muligt i v1 men afklaret: helten KAN ikke bevæge sig mens hun fælder, så `reset()` er aldrig kaldt i gameplay — beholdes til fremtidig brug).
    2. **`src/entities/Tree.js`** (Phaser Container): Wrapper. Grøn cirkel + brun stamme. Progressbar under træet.
  - Notes: Når fældet: fjernes fra scene, helten sættes til carryingLog.

- [x] **Task 6: Seed entity**
  - Fil: `src/entities/Seed.js`
  - Action: Klasse der extender `Phaser.GameObjects.Container`. Tegn frø: lille brun cirkel. Hold timer-reference: `this.timer = scene.time.addEvent({ delay: SEED_GROW_DURATION, callback: this.grow, callbackScope: this })`. `grow()`: check `if (!this.active) return` (guard mod destroyed scene), destruér Graphics og Container, kald `this.onGrown(this.x, this.y)`. `cancel()`: kald `this.timer.remove()` og destruér entity — bruges af GameScene.shutdown().
  - Notes: `onGrown` callback og `scene` passes ind ved konstruktion. `cancel()` SKAL kaldes i shutdown for at forhindre timer-callback på destroyed scene.

- [x] **Task 7: Crocodile entity**
  - Fil: `src/entities/Crocodile.js`
  - Action: Split i to dele:
    1. **`src/logic/CrocodileLogic.js`** (ren JS): Hold `vx`, `vy`, `attackCooldown`. Metoder: `changeDirection()` (tilfældig vinkel → vx/vy), `tickCooldown(delta)`, `canAttack()` → `attackCooldown <= 0`, `registerAttack()` → sæt `attackCooldown = CROC_ATTACK_COOLDOWN`, `isPositionInsideZone(newX, newY, cfX, cfY, radius)` → `distance(newX,newY,cfX,cfY) < radius` (punkt-i-cirkel tjek: returnér true hvis den foreslåede nye position er inde i zonen — Phaser-wrapper bruger dette til at blokere bevægelsen og kalde `changeDirection()`).
    2. **`src/entities/Crocodile.js`** (Phaser Container): Wrapper. Grøn rektangel + øjne. Vandring via `scene.time.addEvent`. `preUpdate(delta, campfireLogic, cfX, cfY, heroLogic, heroX, heroY, crocX, crocY)`: kald `logic.tickCooldown(delta)`, beregn ny position, kald `logic.wouldEnterZone(...)` — hvis true: stop (sæt vx/vy=0 og kald `changeDirection()`), ellers flyt. Check angreb.
  - Notes: Krokodiller spawner ved verdenskanten ved opstart.

- [x] **Task 8: HUD — LifeBar og SeedBar**
  - Filer: `src/ui/LifeBar.js`, `src/ui/SeedBar.js`
  - Action:
    - `LifeBar`: Tegn `HERO_MAX_LIFE` hjerter (røde cirkler). `update(currentLife)` opdaterer hvilke hjerter er fyldte/tomme. `setScrollFactor(0)` — fast i kameraet.
    - `SeedBar`: Tegn frø-ikon (fyldt = har frø, tomt = ingen frø). Vis synlig "🌱 Plant"-knap (Phaser Graphics + Text, klikbar via `setInteractive()`). Ved klik: kald `hero.plantSeed(scene, hero.x, hero.y)`. `setScrollFactor(0)`.
  - Notes: "Plant"-knappen er aktiv (lys) KUN når `hero.getSeeds() > 0` OG helten er udenfor beskyttelseszonen. Begge betingelser skal være opfyldt. `update(seeds, isOutsideZone)` tager begge parametre.

- [x] **Task 9: GameScene — samling og shutdown**
  - Fil: `src/scenes/GameScene.js`
  - Action:
    - `create()`: Tegn baggrundsfarve (mørk sand `#c4a35a`). Placer `Campfire` i centrum `(400, 300)`. Spawn `TREE_COUNT` træer i tilfældige positioner, minimum `campfire.getProtectionRadius() + TREE_MIN_DIST_FROM_ZONE` fra centrum (selv ved max zone). Spawn `CROC_COUNT` krokodiller udenfor zonen ved verdenskanten. Opret `Hero` ved siden af bålet. Opret `LifeBar` og `SeedBar`. Setup WASD cursors.
    - `update(time, delta)`: 1) `campfire.burn(delta)`. 2) `hero.move(cursors, delta)` — returnerer tidligt hvis `hero.logic.isChopping`. 3) Beregn `heroOutsideZone = !campfire.logic.isInsideZone(cfX, cfY, hero.x, hero.y)`. 4) Chop-progress: Hvis `hero.logic.isChopping` og `this.activeTree.logic.updateChop(delta)` returnerer true → `hero.logic.finishChopping()`, `hero.logic.pickupLog()`, fjern `this.activeTree` fra scene, sæt `this.activeTree = null`. 5) Chop-detection: Kun hvis `heroOutsideZone` OG `!hero.logic.isChopping` OG `!hero.logic.carryingLog` — find nærmeste træ med `dist < CARRY_RANGE` → `hero.logic.startChopping()`, `tree.logic.startChop()`, gem `this.activeTree = tree`. 6) Delivery: Hvis `hero.logic.carryingLog` og dist til bålet `< DELIVER_RANGE` → `hero.logic.deliverLog()`, `campfire.logic.addLog()`. 7) For alle krokodiller: `croc.preUpdate(delta, campfire.logic, cfX, cfY, hero.logic, hero.x, hero.y, croc.x, croc.y)`. 8) Check `hero.logic.isDead()` → `this.scene.start('GameOverScene')`. 9) `lifeBar.update(hero.logic.life)`. 10) `seedBar.update(hero.logic.seeds, heroOutsideZone)`.
    - **Design-beslutning (F8):** På den frame hvor `woodStock` rammer 0, kan en krokodille angribe i samme frame — ingen grace period. Dette er intentionelt og skaber dramatik. Den visuelle zone-cirkel forsvinder gradvist og synligt, så spilleren har visuel advarsel inden det sker.
    - `shutdown()`: 1) Kald `seed.cancel()` på alle aktive frø (fjerner Phaser-timers inden de fyres på destroyed scene). 2) Kald `destroy()` på alle øvrige entities: `campfire`, `hero`, alle træer, alle krokodiller, `lifeBar`, `seedBar`. Hold `this.seeds = []` array for cleanup.
  - Notes: Hold `this.trees = []`, `this.crocs = []`, `this.seeds = []` for shutdown-cleanup og spawn/despawn.

- [x] **Task 10: GameOverScene**
  - Fil: `src/scenes/GameOverScene.js`
  - Action: Sort baggrund. Centered tekst: "Game Over" (stor, rød). To knapper: "Spil igen" → `this.scene.start('GameScene')`, "Credits" → `this.scene.start('CreditsScene')`.
  - Notes: Implementér som Phaser Scene med `create()`. Ingen `update()` nødvendig.

- [x] **Task 11: CreditsScene**
  - Fil: `src/scenes/CreditsScene.js`
  - Action: Mørk baggrund. Centret tekst: "Det Regner med Krokodiller" (titel), "Lavet af Dunia" (stor), "med lidt hjælp fra sin far" (mindre). Knap: "Tilbage" → `this.scene.start('GameOverScene')`.
  - Notes: Simpel, ren layout. Ingen `update()` nødvendig.

- [x] **Task 12: Vercel deploy**
  - Fil: `vercel.json`
  - Action: Opret `vercel.json`:
    ```json
    {
      "buildCommand": "npm run build",
      "outputDirectory": "dist",
      "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
    }
    ```
    Test: `npm run build` → verificer `dist/` genereres. Deploy: `vercel --prod` eller GitHub-integration.
  - Notes: SPA rewrite-reglen sikrer at Phaser scene-navigation ikke giver 404 på Vercel.

---

### Acceptance Criteria

- [ ] **AC 1:** Given spillet er startet, when spilleren trykker W/A/S/D, then bevæger helten sig i den tilsvarende retning — og stopper når ingen tast holdes.

- [ ] **AC 2:** Given bålet har træ, when spillet kører, then krymper beskyttelseszonen gradvist. Når woodStock = 0 er zonen helt væk og helten er fuldt eksponeret for krokodiller.

- [ ] **AC 3:** Given helten er tæt på et træ (indenfor `CARRY_RANGE`) og ikke allerede bærer noget, when nærheds-check udløser fældning, then starter progressbaren — helten bærer træet automatisk når progress er fuld. Helten kan ikke bevæge sig mens hun fælder.

- [ ] **AC 4:** Given helten bærer et træ og er tæt på bålet (indenfor `DELIVER_RANGE`), when nærheds-check udløser levering, then fjernes træet fra heltens beholdning, bålets woodStock stiger, zonen vokser, og helten modtager 1 frø (hvis hun ikke allerede har et).

- [ ] **AC 5:** Given helten har 1 frø og trykker "Plant"-knappen, when der klikkes, then spawnes et frø på heltens position — efter `SEED_GROW_DURATION` ms vokser det til et nyt træ. Knappen er deaktiveret (grå) når helten ikke har frø.

- [ ] **AC 6:** Given en krokodille vandrer rundt, when den når kanten af beskyttelseszonen, then stopper/vender den om — den kan ikke gå indenfor zone-grænsen. (Verificeres via T8 unit test + manuel test)

- [ ] **AC 12:** Given helten er inde i beskyttelseszonen, when hun er tæt på et træ (edge case: zone vokser rundt om et plantet frø), then starter fældning IKKE og "Plant"-knappen er grå/inaktiv.

- [ ] **AC 7:** Given helten er udenfor beskyttelseszonen og en krokodille er indenfor `CROC_ATTACK_RANGE`, when krokodillen angriber (maks ét angreb per `CROC_ATTACK_COOLDOWN`), then mister helten `CROC_ATTACK_DAMAGE` liv og liv-indikatoren opdateres.

- [ ] **AC 8:** Given heltens liv når 0, when næste frame, then starter `GameOverScene` med "Game Over" tekst.

- [ ] **AC 9:** Given spilleren klikker "Spil igen", when der klikkes, then startes `GameScene` forfra — ingen memory leak (alle tidligere entities er destroyed).

- [ ] **AC 10:** Given spilleren navigerer til CreditsScene, when siden vises, then ses: "Lavet af Dunia" og "med lidt hjælp fra sin far".

- [ ] **AC 11:** Given `npm run build` køres, when bygget er færdigt, then genereres `dist/` mappen og spillet loader korrekt i browser via Vercel URL.

---

## Additional Context

### Dependencies

- `phaser` v3 (npm)
- `vite` (dev server + bundler)
- `vitest` (automatiserede unit tests)
- Vercel CLI eller GitHub-integration til deploy
- Ingen backend, ingen API, ingen database

**Nye filer (logik-lag):**
- `src/logic/CampfireLogic.js`
- `src/logic/HeroLogic.js`
- `src/logic/CrocodileLogic.js`
- `src/logic/TreeLogic.js`
- `src/logic/__tests__/campfire.test.js`
- `src/logic/__tests__/hero.test.js`
- `src/logic/__tests__/crocodile.test.js`
- `src/logic/__tests__/tree.test.js`

### Testing Strategy

#### Automatiserede tests — Vitest (7 tests)

Framework: **Vitest** (installeres med `npm i -D vitest`). Tests ligger i `src/logic/__tests__/`.
Alle tests importerer KUN logik-klasser — ingen Phaser-afhængighed.

Tilføj til `package.json`: `"test": "vitest run"`

**9 tests i alt** (T1–T8 + T3 splittet i T3a og T3b).

**`campfire.test.js`** (4 tests):
```js
// T1: Zone krymper ved burn
test('burn reducerer woodStock over tid', () => {
  const c = new CampfireLogic(10); // starter med 10 logs
  c.burn(1000); // 1 sekund → reduceres med FIRE_BURN_RATE * 1 = 0.05
  expect(c.woodStock).toBeLessThan(10);
});

// T2: Zone forsvinder helt — ingen minimum
test('getProtectionRadius er 0 når woodStock er 0', () => {
  const c = new CampfireLogic(0);
  expect(c.getProtectionRadius()).toBe(0);
});

// T3a: isInsideZone — punkt inde i zonen
test('isInsideZone returnerer true for punkt indenfor radius', () => {
  // woodStock=5 → radius = 5 * CAMPFIRE_RADIUS_PER_LOG = 5 * 20 = 100px
  const c = new CampfireLogic(5);
  // Campfire center (400,300), punkt 20px væk → inde i 100px radius
  expect(c.isInsideZone(400, 300, 420, 300)).toBe(true);
});

// T3b: isInsideZone — punkt udenfor zonen
test('isInsideZone returnerer false for punkt udenfor radius', () => {
  // woodStock=5 → radius = 100px
  const c = new CampfireLogic(5);
  // Campfire center (400,300), punkt 150px væk → udenfor 100px radius
  expect(c.isInsideZone(400, 300, 550, 300)).toBe(false);
});
```

**`hero.test.js`** (2 tests):
```js
// T4: Liv aldrig under 0
test('takeDamage reducerer liv men aldrig under 0', () => {
  const h = new HeroLogic(); // life = HERO_MAX_LIFE = 5
  h.takeDamage(10); // Mere end max liv
  expect(h.life).toBe(0);
});

// T5: Frø-økonomi — max 1 frø, overflow er umulig (sekventielle kald på samme instans)
test('deliverLog giver aldrig mere end 1 frø uanset antal leveringer', () => {
  const h = new HeroLogic();
  // Første levering
  h.pickupLog(); h.deliverLog(); // seeds = 1
  // Anden levering
  h.pickupLog(); h.deliverLog(); // seeds forbliver 1
  // Tredje levering — overflow-check
  h.pickupLog(); h.deliverLog(); // seeds MÅ IKKE være 2 eller 3
  expect(h.seeds).toBe(1);
  expect(h.seeds).not.toBeGreaterThan(1); // eksplicit overflow-guard
});
```

**`crocodile.test.js`** (2 tests):
```js
// T6: Angrebscooldown virker
test('canAttack er false umiddelbart efter angreb', () => {
  const croc = new CrocodileLogic();
  expect(croc.canAttack()).toBe(true);
  croc.registerAttack();
  expect(croc.canAttack()).toBe(false);
});

// T8: isPositionInsideZone — punkt-i-cirkel tjek (bruges til at blokere krokodille-bevægelse)
test('isPositionInsideZone returnerer korrekt for positioner inden og udenfor zonen', () => {
  const croc = new CrocodileLogic();
  const cfX = 400, cfY = 300, radius = 100;
  // 50px fra centrum → inde i 100px radius → krokodille blokeres
  expect(croc.isPositionInsideZone(450, 300, cfX, cfY, radius)).toBe(true);
  // 150px fra centrum → udenfor 100px radius → krokodille bevæger sig frit
  expect(croc.isPositionInsideZone(550, 300, cfX, cfY, radius)).toBe(false);
});
```

**`tree.test.js`** (1 test):
```js
// T7: Træ-fældning akkumulerer korrekt (sekventielle kald på SAMME instans)
test('updateChop akkumulerer progress og returnerer true kun ved fuld completion', () => {
  const t = new TreeLogic(); // Én instans, to sekventielle kald
  t.startChop();
  // Første kald: akkumulér næsten al progress
  const notDoneYet = t.updateChop(CHOP_DURATION - 1);
  expect(notDoneYet).toBe(false);
  // Andet kald på SAMME instans: det sidste ms → done
  const done = t.updateChop(1);
  expect(done).toBe(true);
});
```

#### Manuel test-tjekliste (gameplay)

1. Start spil — alle entities renderes korrekt
2. WASD — smooth bevægelse
3. Gå til træ — progressbar, helten stopper, auto-pickup
4. Lever log — zone vokser, frø-indikator viser 1
5. "Plant" med frø — frø spawner og gror (~30s)
6. "Plant" uden frø — knap grå, intet sker
7. Lad bålet dø helt — zonen forsvinder, helten fuldt eksponeret
8. Lad helten blive bidt 5 gange — Game Over
9. "Spil igen" × 5 — ingen performance-forringelse
10. Credits — korrekt tekst
11. `npm run build` + Vercel — virker i browser

**Balance-mål:** Aktiv spiller overlever uendeligt. Passiv spiller dør inden ~60s.

### Notes

**High-risk punkter:**
- **Zone/balance**: `FIRE_BURN_RATE` vs `SEED_GROW_DURATION` er kritisk — aktiv spiller SKAL kunne overleve, men det skal føles presset
- **Fældnings-interaktion**: Helten kan ikke bevæge sig mens hun fælder — dette er en bevidst designbeslutning der skaber spænding
- **Scene-restart memory leak**: Løst via `shutdown()` handler i GameScene — KRITISK at implementere korrekt

**Fremtidige features (out of scope v1):**
- Valg af heltens køn (dreng/pige)
- Lyd: bålknitren, krokodillelyde, fældningslyd
- Dag/nat-cyklus der påvirker krokodilleaktivitet
- Highscore baseret på overlevelsestid
- Mobile touch controls

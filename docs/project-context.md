# Det Regner med Krokodiller — Project Context

## Hvad er dette?

Et browser-overlevelsespil bygget med Phaser.js v3 + Vanilla JS, deployed på Vercel.
Lavet af **Dunia** med lidt hjælp fra sin far.

## Kom i gang

```bash
npm run dev     # Start dev server → http://localhost:5173 (eller 5174)
npm test        # Kør 9 unit tests
npm run build   # Byg til production → dist/
```

## Sådan spiller man

| Tast | Handling |
|------|----------|
| **W A S D** | Bevæg helten |
| **Q** | Plant et frø (kræver frø + udenfor zonen) |

### Gameplay loop
1. Bålet brænder træ → beskyttelseszonen krymper
2. Gå **ud** af zonen → fæld et træ (automatisk ved nærheds-kontakt)
3. Bær træet hjem → lever det til bålet (automatisk ved nærheds-kontakt)
4. Zonen vokser + du får 1 frø
5. Tryk **Q** udenfor zonen → plant frø → vokser til nyt træ om 30s
6. Krokodiller angriber udenfor zonen — mister du alt liv er det Game Over
7. Lader du bålet gå ud → zonen forsvinder → du dør

## Projektstruktur

```
src/
├── main.js                    # Phaser game config (800x600 Canvas)
├── config/
│   └── constants.js           # ALLE gameplay-konstanter med tuning-ranges
├── logic/                     # Ren JS-logik (ingen Phaser — testbar med Vitest)
│   ├── CampfireLogic.js       # woodStock, burn(), getProtectionRadius(), isInsideZone()
│   ├── HeroLogic.js           # life, carryingLog, seeds, isChopping — al hero-state
│   ├── TreeLogic.js           # chopProgress, startChop(), updateChop()
│   ├── CrocodileLogic.js      # vx/vy, attackCooldown, isPositionInsideZone()
│   └── __tests__/             # 9 Vitest unit tests
├── entities/                  # Phaser Container-wrappers (rendering)
│   ├── Campfire.js            # Wrapper + grøn beskyttelsescirkel
│   ├── Hero.js                # Wrapper + WASD input
│   ├── Tree.js                # Wrapper + progressbar
│   ├── Seed.js                # Phaser timer → onGrown() callback
│   └── Crocodile.js           # Wrapper + wanderTimer
├── ui/
│   ├── LifeBar.js             # Hjerter HUD (øverst venstre)
│   └── SeedBar.js             # 🌱 Plant [Q] knap (nederst venstre)
└── scenes/
    ├── GameScene.js           # Hoved-gameplay + shutdown() memory cleanup
    ├── GameOverScene.js       # "Game Over" + restart + credits
    └── CreditsScene.js        # "Lavet af Dunia med lidt hjælp fra sin far"
```

## Vigtige designbeslutninger

- **Logik/rendering split**: Al spilregik er i `src/logic/` — ingen Phaser-afhængighed
- **Ingen minimum zone**: Zonen KAN gå til 0 — helten er fuldt eksponeret
- **Fældning bloker bevægelse**: Helten kan ikke bevæge sig mens hun hugger
- **1 frø ad gangen**: Optjenes per leveret log, maks 1 i beholdning
- **Frø-timer cancel**: `Seed.cancel()` kaldes i `shutdown()` — forhindrer crash ved scene-skift
- **Q-tast**: Genvej for plantning (+ klikbar knap nederst venstre)

## Balance-konstanter (justér i constants.js)

```js
FIRE_BURN_RATE = 0.05        // Logs/sekund — lavere = lettere
CAMPFIRE_RADIUS_PER_LOG = 20 // Zone-radius per log
CHOP_DURATION = 3000         // Ms at fælde træ — lavere = hurtigere
SEED_GROW_DURATION = 30000   // Ms for frø at gro
CROC_SPEED = 80              // Krokodille-hastighed
CROC_COUNT = 4               // Antal krokodiller
```

## Tech stack

- **Phaser.js v3** — game engine
- **Vite** — dev server + bundler
- **Vitest** — unit tests
- **Vercel** — deploy (vercel.json konfigureret)

## Kendte fremtidige features (out of scope v1)

- Valg af heltens køn (dreng/pige)
- Lyd: bålknitren, krokodillelyde
- Highscore baseret på overlevelsestid
- Mobile touch controls

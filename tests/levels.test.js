/* tests/levels.test.js — Level geometry, water zone bounds, and collectible placement checks */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const sandbox = { window: {}, console };
sandbox.window = sandbox;

vm.runInNewContext(fs.readFileSync(path.join(root, 'js/levels.js'), 'utf8'), sandbox, {
  filename: 'js/levels.js'
});

const MA = sandbox.MA;
assert.strictEqual(MA.levels.ALL.length, 3, 'Game must expose exactly 3 levels');

for (const cfg of MA.levels.ALL) {
  const summary = MA.levels.getLevelSummary(cfg.id);
  assert.strictEqual(summary.id, cfg.id);
  assert(summary.distanceMeters >= 400, `Level ${cfg.id} distance too short`);

  // Verify terrain x coordinates are strictly increasing and cover finishX
  for (let i = 1; i < cfg.terrain.length; i++) {
    assert(
      cfg.terrain[i].x > cfg.terrain[i - 1].x,
      `Level ${cfg.id} terrain node ${i} must have increasing x`
    );
  }
  assert(
    cfg.terrain[cfg.terrain.length - 1].x >= cfg.finishX,
    `Level ${cfg.id} terrain must extend past finishX`
  );

  // Verify water zones have positive width and valid density
  for (const z of cfg.waterZones) {
    assert(z.x2 > z.x1, `Level ${cfg.id} water zone must have x2 > x1`);
    assert(z.density > 0, `Level ${cfg.id} water density must be positive`);
  }

  // Verify runtime build succeeds and collectibles lie within level bounds
  const rt = MA.levels.buildRuntimeLevel(cfg.id);
  assert.strictEqual(rt.collectibles.length, summary.collectibleCount);
  for (const c of rt.collectibles) {
    assert(c.x > rt.startX && c.x < cfg.finishX, `Level ${cfg.id} collectible out of bounds at x=${c.x}`);
  }

  console.log(
    `PASS Level ${cfg.id} geometry (${summary.distanceMeters}m, ${summary.waterZoneCount} water zones, ${summary.collectibleCount} collectibles)`
  );
}

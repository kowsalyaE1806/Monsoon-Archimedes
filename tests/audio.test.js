/* tests/audio.test.js — Web Audio fallback, mute toggle, and dispose lifecycle checks */
'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.resolve(__dirname, '..');
const sandbox = {
  console,
  Math,
  Promise,
  setInterval: () => 42,
  clearInterval: () => {}
};
sandbox.window = sandbox;

vm.runInNewContext(fs.readFileSync(path.join(root, 'js/audio.js'), 'utf8'), sandbox, {
  filename: 'js/audio.js'
});

const audio = sandbox.MA.audio;
assert(audio, 'MA.audio should be instantiated');
assert.strictEqual(audio.enabled, true);

// Safe no-op behavior when AudioContext is unavailable
audio.init();
assert.strictEqual(audio.initialized, false, 'Should remain uninitialized without AudioContext');

assert.strictEqual(audio.toggle(), false, 'First toggle should mute audio');
assert.strictEqual(audio.toggle(), true, 'Second toggle should re-enable audio');

audio.setGameplayState(true, 1.0);
audio.updateTelemetry(0.5, 0.4, true);
audio.playSplash(0.8);
audio.playCollect('energy');
audio.playImpact(0.5);
audio.playVictory();
audio.playGameOver();
audio.dispose();

assert.strictEqual(audio.initialized, false);
console.log('PASS Audio engine fallback & lifecycle tests');

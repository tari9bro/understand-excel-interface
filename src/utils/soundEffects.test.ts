import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildClapSchedule,
  getClickPreset,
  isSoundMuted,
  playApplauseSound,
  playClickSound,
  setSoundMuted,
} from './soundEffects';

test('getClickPreset returns distinct positive audio envelopes per UI control type', () => {
  const tab = getClickPreset('tab');
  const cell = getClickPreset('cell');
  const btn = getClickPreset('button');
  const menu = getClickPreset('menu');

  assert.ok(tab.startFreq > cell.startFreq);
  assert.ok(btn.durationSec > 0 && btn.gain > 0);
  assert.ok(menu.noiseFreq > 1000);
});

test('buildClapSchedule generates sorted multi-hand applause events within safe bounds', () => {
  const schedule = buildClapSchedule(28, 1.65);
  assert.equal(schedule.length, 28);

  for (let i = 0; i < schedule.length; i += 1) {
    const evt = schedule[i];
    assert.ok(evt.offsetSec >= 0);
    assert.ok(evt.freqHz >= 750 && evt.freqHz <= 2200);
    assert.ok(evt.gain > 0 && evt.gain <= 0.3);
    assert.ok(evt.pan >= -1 && evt.pan <= 1);
    assert.ok(evt.decaySec >= 0.03 && evt.decaySec <= 0.12);
    if (i > 0) {
      assert.ok(evt.offsetSec >= schedule[i - 1].offsetSec);
    }
  }
});

test('mute toggle and headless audio calls degrade safely without throwing', () => {
  setSoundMuted(true);
  assert.equal(isSoundMuted(), true);
  assert.equal(playClickSound('button'), false);
  assert.equal(playApplauseSound(), false);

  setSoundMuted(false);
  assert.equal(isSoundMuted(), false);
  assert.equal(playClickSound('tab'), false);
  assert.equal(playApplauseSound(), false);
});

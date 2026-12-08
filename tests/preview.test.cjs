const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const vm = require("node:vm");

test("preview starts paused and supports stepping, replay and motion preference changes", () => {
  function control() {
    return { addEventListener(type, fn) { this[type] = fn; }, setAttribute(key, value) { this[key] = value; } };
  }
  const elements = new Map();
  const host = {
    querySelector(selector) {
      if (!elements.has(selector)) elements.set(selector, control());
      return elements.get(selector);
    },
    querySelectorAll() { return []; }
  };
  const media = control();
  const document = Object.assign(control(), { getElementById: () => host });
  let tick;
  const window = {
    matchMedia: () => media,
    setInterval(fn) { tick = fn; return 1; },
    clearInterval() { tick = undefined; }
  };
  const source = readFileSync(resolve(__dirname, "../preview.js"), "utf8");
  vm.runInNewContext(source, { window, document });
  const cue = host.querySelector(".vc-movement__cue");
  const next = host.querySelector(".vc-movement__next");
  const toggle = host.querySelector(".vc-movement__toggle");
  assert.equal(tick, undefined);
  assert.match(cue.textContent, /Count 1/);
  for (const count of [2, 3, 4, 1]) {
    next.click();
    assert.match(cue.textContent, new RegExp("Count " + count));
  }
  toggle.click();
  tick();
  assert.match(cue.textContent, /Count 2/);
  media.change({ matches: true });
  assert.equal(tick, undefined);
  toggle.click();
  toggle.click();
  assert.equal(tick, undefined);
  toggle.click();
  document.hidden = true;
  document.visibilitychange();
  assert.equal(tick, undefined);
});

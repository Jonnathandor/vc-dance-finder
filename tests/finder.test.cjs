const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");
const vm = require("node:vm");

const root = resolve(__dirname, "..");
const read = file => readFileSync(resolve(root, file), "utf8");

function loadFinder(address) {
  const location = new URL(address);
  const targets = new Map();
  const choices = ["beginner", "experienced"].map(value => ({
    value,
    addEventListener(type, callback) { this[type] = callback; }
  }));
  function querySelector(key) {
    if (!targets.has(key)) targets.set(key, { scrollIntoView() {} });
    return targets.get(key);
  }
  const context = vm.createContext({
    URL, URLSearchParams, location,
    document: { querySelector, querySelectorAll: () => choices },
    history: { replaceState(_state, _title, url) { location.href = url.href; } }
  });
  for (const file of ["classes.js", "finder.js"]) {
    vm.runInContext(read(file), context, { filename: file });
  }
  return { choices, location, querySelector };
}

test("both ad choices resolve on Pages project paths and local files", () => {
  const ad = read("ad/index.html");
  const action = ad.match(/<form[^>]+action="([^"]+)"/)[1];
  const levels = Array.from(ad.matchAll(/name="level" value="([^"]+)"/g), match => match[1]);
  assert.deepEqual(levels, ["beginner", "experienced"]);
  for (const base of ["file:///Users/demo/Projects/vc-dance-finder/", "https://example.org/vc-dance-finder/"]) {
    for (const level of levels) {
      const url = new URL(action, base + "ad/index.html");
      url.searchParams.set("level", level);
      assert.equal(url.pathname, new URL("index.html", base).pathname);
      const { choices, querySelector } = loadFinder(url);
      assert.equal(choices.find(choice => choice.checked).value, level);
      assert.equal(querySelector("#match-level").textContent, level === "beginner" ? "Level 1" : "Level 1.5");
    }
  }
});

test("changing the selection updates the match, session and link", () => {
  const { choices, location, querySelector } = loadFinder("https://example.org/demo/?utm_source=ad");
  choices[1].change();
  assert.equal(querySelector("#match-title").textContent, "Build on the basics");
  assert.match(querySelector("#match-session").textContent, /noon/);
  assert.equal(location.searchParams.get("level"), "experienced");
  assert.equal(location.searchParams.get("utm_source"), "ad");
  choices[0].change();
  assert.equal(querySelector("#match-level").textContent, "Level 1");
  assert.match(querySelector("#match-session").textContent, /11 a.m./);
});

test("unknown and malformed levels use the beginner match", () => {
  for (const query of ["", "?level=", "?level=__proto__", "?level=constructor", "?level=%zz"]) {
    const { choices } = loadFinder("https://example.org/demo/" + query);
    assert.equal(choices[0].checked, true);
  }
});

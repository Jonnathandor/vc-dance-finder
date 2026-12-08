"use strict";

const danceLevels = Object.freeze({
  beginner: {
    level: "Level 1",
    title: "Kizomba foundations",
    session: "Dec 5, 2026 · 11 a.m. · Winnipeg",
    description: "Build a comfortable basic step, hear the pulse and get familiar with a partner’s weight changes."
  },
  experienced: {
    level: "Level 1.5",
    title: "Build on the basics",
    session: "Dec 5, 2026 · noon · Winnipeg",
    description: "Connect familiar steps into longer phrases and explore how timing and direction change the feel of a dance."
  }
});

function getDanceLevel(search) {
  const requested = new URLSearchParams(search).get("level");
  return Object.hasOwn(danceLevels, requested) ? requested : "beginner";
}

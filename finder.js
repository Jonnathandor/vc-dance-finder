"use strict";

const experienceChoices = document.querySelectorAll('input[name="experience"]');

function showMatch(level) {
  const match = danceLevels[level];
  for (const choice of experienceChoices) {
    choice.checked = choice.value === level;
  }
  document.querySelector("#match-session").textContent = match.session;
  document.querySelector("#match-level").textContent = match.level;
  document.querySelector("#match-title").textContent = match.title;
  document.querySelector("#match-description").textContent = match.description;
}

for (const choice of experienceChoices) {
  choice.addEventListener("change", () => {
    showMatch(choice.value);
    if (location.protocol === "file:") return;
    const url = new URL(location.href);
    url.searchParams.set("level", choice.value);
    history.replaceState(null, "", url);
  });
}

showMatch(getDanceLevel(location.search));
if (new URLSearchParams(location.search).has("level") && !location.hash) {
  document.querySelector("#class-finder").scrollIntoView({ behavior: "instant" });
}

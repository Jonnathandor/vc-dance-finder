"use strict";

const finder = document.getElementById("finder");
const action = document.getElementById("action");

function updateAction() {
  const isBeginner = finder.elements.level.value === "beginner";
  action.textContent = isBeginner ? "Explore Level 1" : "Explore Level 1.5";
}

finder.addEventListener("change", updateAction);
window.addEventListener("pageshow", updateAction);
updateAction();

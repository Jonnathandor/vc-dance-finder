(() => {
  "use strict";

  const host = document.getElementById("movement-preview");
  if (!host) return;

  // Each step shifts emphasis between the four feet. This is an abstract timing
  // exercise that can be explored one count at a time or played on a loop.
  const steps = [
    { feet: ["a-left", "b-right"], label: "Settle into the first count." },
    { feet: ["a-right", "b-left"], label: "Shift your weight to the other side." },
    { feet: ["a-left", "b-right"], label: "Return to the first side." },
    { feet: ["a-right", "b-left"], label: "Shift again and let the phrase repeat." }
  ];

  host.innerHTML = `
    <section class="vc-movement" aria-label="Four-count weight shift preview">
      <div class="vc-movement__floor">
        <svg viewBox="0 0 300 180" class="vc-movement__drawing" aria-hidden="true">
          <defs>
            <path id="vc-sole" d="M-7.9-25C-7.4-28 1.5-29.8 6.4-25.8C11.6-21.5 11.2-12.8 8.5-5.1C6.2 1.5 3.4 4.1 3.3 9.3L3.7 16.5C3.8 20.6 2 23.7-2.4 24.4C-7.8 25.1-11.2 21.9-11.1 17.8C-10.9 11.7-8.1 7.9-8.5 2.3C-9.2-7.2-12.4-17.2-7.9-25Z"/>
            <pattern id="vc-floor-grid" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r=".7" fill="#ffdccd" opacity=".25"/>
            </pattern>
          </defs>
          <rect width="300" height="180" fill="url(#vc-floor-grid)"/>
          <g fill="none" stroke="#f9c1a5" opacity=".27">
            <circle cx="150" cy="90" r="74" stroke-dasharray="1 5"/>
            <path d="M47 90H253M150 10V170" stroke-dasharray="4 6"/>
          </g>
          <g transform="translate(136 49) rotate(171)"><g data-foot="b-right"><use href="#vc-sole"/></g></g>
          <g transform="translate(171 51) rotate(193) scale(-1 1)"><g data-foot="b-left"><use href="#vc-sole"/></g></g>
          <g transform="translate(126 131) rotate(-9)"><g data-foot="a-left"><use href="#vc-sole"/></g></g>
          <g transform="translate(162 133) rotate(10) scale(-1 1)"><g data-foot="a-right"><use href="#vc-sole"/></g></g>
        </svg>
      </div>
      <div class="vc-movement__panel">
        <div class="vc-movement__counts" aria-hidden="true">
          ${steps.map((_, i) => `<span data-count="${i}">${i + 1}</span>`).join("")}
        </div>
        <p class="vc-movement__cue" aria-live="off"></p>
        <div class="vc-movement__actions">
          <button type="button" class="vc-movement__toggle">
            <span class="vc-movement__icon" aria-hidden="true">▶</span>
            <span class="vc-movement__action-label">Play counts</span>
          </button>
          <button type="button" class="vc-movement__next">Next count <span aria-hidden="true">→</span></button>
        </div>
      </div>
    </section>`;

  const cue = host.querySelector(".vc-movement__cue");
  const toggle = host.querySelector(".vc-movement__toggle");
  const next = host.querySelector(".vc-movement__next");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let count = 0;
  let timer = null;

  function renderCount() {
    const step = steps[count];
    for (const foot of host.querySelectorAll("[data-foot]")) {
      foot.classList.toggle("vc-is-weighted", step.feet.includes(foot.dataset.foot));
    }
    for (const tick of host.querySelectorAll("[data-count]")) {
      tick.classList.toggle("vc-is-current", Number(tick.dataset.count) === count);
    }
    cue.textContent = `Count ${count + 1}. ${step.label}`;
  }

  function advance() {
    count = (count + 1) % steps.length;
    renderCount();
  }

  function setPlaying(playing) {
    if (timer !== null) window.clearInterval(timer);
    timer = playing ? window.setInterval(advance, 1100) : null;
    host.querySelector(".vc-movement__icon").textContent = playing ? "Ⅱ" : "▶";
    host.querySelector(".vc-movement__action-label").textContent = playing ? "Pause counts" : "Play counts";
    cue.setAttribute("aria-live", playing ? "off" : "polite");
  }

  toggle.addEventListener("click", () => setPlaying(timer === null));
  next.addEventListener("click", () => {
    setPlaying(false);
    advance();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) setPlaying(false);
  });
  reducedMotion.addEventListener("change", event => {
    if (event.matches) setPlaying(false);
  });

  renderCount();
})();

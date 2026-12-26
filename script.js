// The Real-Life Fire-Breathing Dragon: A Jet Engine
// Plain vanilla JS — zero dependencies.

const STAGE_INFO = {
  1: {
    kicker: "Phase 01 · Cold Air In",
    title: "The Air Intake — The Dragon’s Mouth",
    text: "Slows rushing outside air down and builds initial pressure without wasting a drop of its energy. Go supersonic and shock waves enter the chat.",
    href: "#stage-1",
    linkText: "Jump to Stage 1 ↓"
  },
  2: {
    kicker: "Phase 02 · High Pressure",
    title: "The Compressor — Squeezing Air",
    text: "Alternating rows of spinning rotors and still stators step the pressure up bit by bit—shrinking as the air gets denser.",
    href: "#stage-2",
    linkText: "Jump to Stage 2 ↓"
  },
  3: {
    kicker: "Phase 03 · 1,800–2,000 °C",
    title: "The Combustion Chamber — Lighting a Match in a Hurricane",
    text: "Creates a calm zone inside a high-pressure wind tunnel, mixes fuel with air, and burns it hotter than volcanic lava—while cooling itself.",
    href: "#stage-3",
    linkText: "Jump to Stage 3 ↓"
  },
  4: {
    kicker: "Stage 04 · Extreme RPM",
    title: "The Turbine — Stealing Energy Back",
    text: "Single-crystal superalloy blades steal energy from the exhaust to spin the compressor up front, surviving hotter than their own melting point.",
    href: "#stage-4",
    linkText: "Jump to Stage 4 ↓"
  },
  5: {
    kicker: "Stage 05 · Thrust",
    title: "The Exhaust Nozzle — Where Everything Pays Off",
    text: "Adds no heat and no pressure. It just shapes the exit to turn leftover energy into raw velocity and push the plane forward.",
    href: "#stage-5",
    linkText: "Jump to Stage 5 ↓"
  }
};

// Interactive cutaway map (Fig. 0)
const mapStages = document.querySelectorAll(".map-stage");
const readoutKicker = document.getElementById("readout-kicker");
const readoutTitle = document.getElementById("readout-title");
const readoutText = document.getElementById("readout-text");
const readoutLink = document.getElementById("readout-link");

function selectStage(stageNum) {
  const info = STAGE_INFO[stageNum];
  if (!info) return;

  mapStages.forEach((el) => {
    el.classList.toggle("is-active", el.dataset.stage === String(stageNum));
  });

  readoutKicker.textContent = info.kicker;
  readoutTitle.textContent = info.title;
  readoutText.textContent = info.text;
  readoutLink.href = info.href;
  readoutLink.textContent = info.linkText;
}

mapStages.forEach((el) => {
  const num = Number(el.dataset.stage);
  el.addEventListener("click", () => selectStage(num));
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectStage(num);
    }
  });
});

// Reading progress bar along top edge
const progressFill = document.getElementById("progress-fill");
function updateProgress() {
  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
  progressFill.style.width = `${pct}%`;
}

window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

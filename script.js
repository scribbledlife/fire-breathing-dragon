// The Real-Life Fire-Breathing Dragon: A Jet Engine
// Plain vanilla JS — zero dependencies.

const STAGE_INFO = {
  1: {
    kicker: "Chamber I · Rune of Breath",
    title: "The Air Intake — The Dragon’s Mouth",
    text: "Slows rushing outside air down and builds initial pressure without wasting a drop of its energy. Go supersonic and shock waves enter the scroll.",
    href: "#stage-1",
    linkText: "Read Chamber I ↓"
  },
  2: {
    kicker: "Chamber II · Rune of Pressure",
    title: "The Compressor — Squeezing Air",
    text: "Alternating rows of spinning rotors and still stators step the pressure up bit by bit—shrinking as the air gets denser.",
    href: "#stage-2",
    linkText: "Read Chamber II ↓"
  },
  3: {
    kicker: "Chamber III · Rune of Fire",
    title: "The Combustion Chamber — A Match in a Hurricane",
    text: "Carves a calm zone inside a high-pressure wind tunnel, mixes fuel with air, and burns hotter than volcanic lava—while cooling itself.",
    href: "#stage-3",
    linkText: "Read Chamber III ↓"
  },
  4: {
    kicker: "Chamber IV · Rune of the Iron Heart",
    title: "The Turbine — Surviving Its Own Melting Point",
    text: "Single-crystal superalloy blades steal energy from the exhaust to spin the compressor up front, hotter than their own melting point.",
    href: "#stage-4",
    linkText: "Read Chamber IV ↓"
  },
  5: {
    kicker: "Chamber V · Rune of the Gale",
    title: "The Exhaust Nozzle — Where Everything Pays Off",
    text: "Adds no heat and no pressure. Just shapes the exit to turn leftover energy into raw velocity and hurl the plane forward.",
    href: "#stage-5",
    linkText: "Read Chamber V ↓"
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

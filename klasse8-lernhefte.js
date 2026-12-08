
"use strict";

const theme = document.querySelector("#theme");
function setTheme(value) {
  document.body.dataset.theme = value;
  theme.setAttribute("aria-pressed", String(value === "dark"));
  theme.textContent = value === "dark" ? "Hellmodus" : "Dunkelmodus";
}
try { setTheme(localStorage.getItem("chemie-theme") || "light"); }
catch { setTheme("light"); }
theme.addEventListener("click", () => {
  const value = document.body.dataset.theme === "dark" ? "light" : "dark";
  setTheme(value);
  try { localStorage.setItem("chemie-theme", value); } catch {}
});

document.querySelectorAll(".quiz form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();
    let correct = 0;
    for (const question of form.querySelectorAll("fieldset")) {
      const selected = question.querySelector("input:checked");
      const feedback = question.querySelector("output");
      const matches = selected.value === question.dataset.answer;
      correct += Number(matches);
      feedback.textContent = (matches ? "Richtig. " : "Schau noch einmal. ") + feedback.dataset.explanation;
    }
    form.querySelector(".score").textContent = correct + " von " + form.querySelectorAll("fieldset").length + " richtig.";
  });
});

const system = document.querySelector("#system");
if (system) {
  const updateMass = () => {
    const open = system.value === "offen";
    document.querySelector("#mass-result").textContent = open
      ? "Nachher 116 g im Gefäß. 4 g CO₂ sind in die Umgebung gelangt. Gesamtmasse: 120 g."
      : "Nachher 120 g im Gefäß. Die 4 g CO₂ bleiben im System.";
  };
  system.addEventListener("change", updateMass);
  updateMass();
}

const graph = document.querySelector("#energy-graph");
if (graph) {
  const context = graph.getContext("2d");
  const type = document.querySelector("#energy-type");
  const catalyst = document.querySelector("#catalyst");
  const updateGraph = () => {
    const endothermic = type.value === "endo";
    const start = 136;
    const end = endothermic ? 86 : 185;
    const peak = catalyst.checked ? 58 : 25;
    if (context) {
      context.clearRect(0, 0, graph.width, graph.height);
      context.strokeStyle = "#637771";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(65, 16);
      context.lineTo(65, 210);
      context.lineTo(555, 210);
      context.stroke();
      context.fillStyle = "#172e31";
      context.font = "16px system-ui";
      context.fillText("Energie", 8, 18);
      context.fillText("Reaktionsverlauf →", 395, 239);
      context.fillText("Edukte", 90, start + 23);
      context.fillText("Produkte", 455, end - 10);
      context.strokeStyle = "#175b49";
      context.lineWidth = 4;
      context.beginPath();
      context.moveTo(86, start);
      context.lineTo(160, start);
      context.bezierCurveTo(226, start, 234, peak, 295, peak);
      context.bezierCurveTo(354, peak, 368, end, 434, end);
      context.lineTo(539, end);
      context.stroke();
    }
    document.querySelector("#energy-result").textContent = (endothermic
      ? "Produkte liegen höher als Edukte. Das System nimmt Energie auf."
      : "Produkte liegen tiefer als Edukte. Das System gibt Energie ab.") +
      (catalyst.checked ? " Der Katalysator senkt den Gipfel." : " Die Kurve zeigt den Reaktionsweg ohne Katalysator.");
  };
  type.addEventListener("change", updateGraph);
  catalyst.addEventListener("change", updateGraph);
  updateGraph();
}

const oxygen = document.querySelector("#oxygen-recipient");
if (oxygen) oxygen.addEventListener("change", () => {
  document.querySelector("#oxygen-result").textContent = oxygen.value === "mg"
    ? "Richtig. Sauerstoff geht vom Kupfer(II)-oxid auf Magnesium über. Es entstehen Kupfer und Magnesiumoxid."
    : "Verfolge den Sauerstoff vom Edukt Kupfer(II)-oxid aus. Welches andere Edukt nimmt ihn auf?";
});

const balance = document.querySelector("#balance");
if (balance) {
  const coefficients = [...balance.querySelectorAll("input")];
  const result = document.querySelector("#balance-result");
  const count = () => {
    const [magnesium, oxygenFactor, oxide] = coefficients.map(input => input.valueAsNumber);
    if (!coefficients.every(input => input.validity.valid)) {
      result.textContent = "Gib vor jeder Formel eine ganze Zahl von 1 bis 20 ein.";
      return;
    }
    result.textContent = "Links: " + magnesium + " Mg, " + (2 * oxygenFactor) + " O. Rechts: " + oxide + " Mg, " + oxide + " O. " +
      (magnesium !== oxide || oxygenFactor * 2 !== oxide ? "Die Atomzahlen unterscheiden sich." :
        oxygenFactor === 1 ? "Ausgeglichen mit den kleinsten ganzzahligen Faktoren." : "Ausgeglichen. Kürze die Faktoren noch auf die kleinsten ganzen Zahlen.");
  };
  balance.addEventListener("input", count);
  count();
}

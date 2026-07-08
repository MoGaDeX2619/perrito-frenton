// 🐶 Perrito Candy — interactividad

const escena = document.getElementById("escena");
const perrito = document.getElementById("perrito");
const globo = document.getElementById("globo");
const btnBailar = document.getElementById("btnBailar");
const btnDulces = document.getElementById("btnDulces");

// ---------- Partículas flotantes de fondo ----------
const EMOJIS_FLOTANTES = ["✨", "💖", "🍬", "🍭", "⭐", "💕", "🧁"];

function crearParticula() {
  const p = document.createElement("span");
  p.className = "particula";
  p.textContent = EMOJIS_FLOTANTES[Math.floor(Math.random() * EMOJIS_FLOTANTES.length)];
  p.style.left = Math.random() * 96 + "vw";
  p.style.fontSize = 0.9 + Math.random() * 1.1 + "rem";
  p.style.animationDuration = 6 + Math.random() * 6 + "s";
  escena.appendChild(p);
  p.addEventListener("animationend", () => p.remove());
}

setInterval(crearParticula, 900);
for (let i = 0; i < 4; i++) crearParticula();

// ---------- Sonido "guau" con WebAudio (sin archivos) ----------
let audioCtx = null;

function sonidoGuau() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime;
    // dos ladriditos cortos
    [[0, 320, 150], [0.16, 360, 170]].forEach(([retraso, f1, f2]) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(f1, t + retraso);
      osc.frequency.exponentialRampToValueAtTime(f2, t + retraso + 0.1);
      gain.gain.setValueAtTime(0.001, t + retraso);
      gain.gain.exponentialRampToValueAtTime(0.22, t + retraso + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + retraso + 0.13);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(t + retraso);
      osc.stop(t + retraso + 0.15);
    });
  } catch (e) {
    // si el navegador bloquea el audio, no pasa nada
  }
}

// ---------- Tocar al perrito: salta, ladra y suelta corazones ----------
let globoTimer = null;

perrito.addEventListener("click", () => {
  perrito.classList.remove("saltando");
  void perrito.offsetWidth; // reinicia la animación
  perrito.classList.add("saltando");

  sonidoGuau();

  globo.classList.add("visible");
  clearTimeout(globoTimer);
  globoTimer = setTimeout(() => globo.classList.remove("visible"), 1100);

  explosionCorazones();
});

function explosionCorazones() {
  const rect = perrito.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 3;

  for (let i = 0; i < 8; i++) {
    const c = document.createElement("span");
    c.className = "corazon";
    c.textContent = ["💖", "💕", "💗", "🩷"][i % 4];
    const angulo = (Math.PI * 2 * i) / 8;
    const dist = 70 + Math.random() * 60;
    c.style.left = cx + "px";
    c.style.top = cy + "px";
    c.style.setProperty("--tx", Math.cos(angulo) * dist + "px");
    c.style.setProperty("--ty", Math.sin(angulo) * dist - 40 + "px");
    escena.appendChild(c);
    c.addEventListener("animationend", () => c.remove());
  }
}

// ---------- Botón turbo baile ----------
// el perrito siempre baila; este botón acelera el ritmo y suelta notas
let notasTimer = null;

btnBailar.addEventListener("click", () => {
  const turbo = escena.classList.toggle("bailando");
  btnBailar.textContent = turbo ? "🌸 Baile normal" : "⚡ ¡Turbo baile!";

  if (turbo) {
    notasTimer = setInterval(crearNota, 350);
  } else {
    clearInterval(notasTimer);
  }
});

function crearNota() {
  const rect = perrito.getBoundingClientRect();
  const n = document.createElement("span");
  n.className = "nota";
  n.textContent = Math.random() > 0.5 ? "🎵" : "🎶";
  n.style.left = rect.left + Math.random() * rect.width + "px";
  n.style.top = rect.top + "px";
  escena.appendChild(n);
  n.addEventListener("animationend", () => n.remove());
}

// ---------- Botón lluvia de dulces ----------
const DULCES = ["🍬", "🍭", "🧁", "🍪", "🍩", "🍫", "🍡"];

btnDulces.addEventListener("click", () => {
  for (let i = 0; i < 28; i++) {
    const d = document.createElement("span");
    d.className = "dulce";
    d.textContent = DULCES[Math.floor(Math.random() * DULCES.length)];
    d.style.left = Math.random() * 97 + "vw";
    d.style.animationDuration = 2 + Math.random() * 2.5 + "s";
    d.style.animationDelay = Math.random() * 1.2 + "s";
    escena.appendChild(d);
    d.addEventListener("animationend", () => d.remove());
  }
});

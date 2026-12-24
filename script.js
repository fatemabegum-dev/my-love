const CORRECT_PASSCODE = "1234";
let enteredCode = "";
let typingRunId = 0;

const dots = Array.from(document.querySelectorAll("#passcode-dots span"));
const keypad = document.getElementById("keypad");
const heartRing = document.getElementById("heart-ring");

if (heartRing) {
  const total = 32;
  for (let i = 0; i < total; i++) {
    const angle = (i / total) * Math.PI * 2;
    const x = Math.cos(angle) * 124;
    const y = Math.sin(angle) * 144;
    const span = document.createElement("span");
    span.className = "ring-heart";
    span.textContent = i % 3 === 0 ? "⭐" : i % 2 === 0 ? "❤️" : "🤎";
    span.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`;
    heartRing.appendChild(span);
  }
}

const decorSpots = [
  { top: "8%", left: "7%", icon: "⭐", delay: "0s" },
  { top: "14%", right: "9%", icon: "💕", delay: "0.4s" },
  { top: "30%", left: "4%", icon: "✨", delay: "0.8s" },
  { top: "58%", left: "6%", icon: "💖", delay: "1.2s" },
  { top: "78%", left: "12%", icon: "⭐", delay: "0.3s" },
  { top: "28%", right: "5%", icon: "✨", delay: "0.9s" },
  { top: "62%", right: "7%", icon: "💕", delay: "1.4s" },
  { top: "82%", right: "14%", icon: "⭐", delay: "0.6s" }
];

document.querySelectorAll(".decor-layer").forEach((layer) => {
  decorSpots.forEach((spot) => {
    const el = document.createElement("span");
    el.className = "decor-item";
    el.textContent = spot.icon;
    el.style.top = spot.top || "auto";
    el.style.left = spot.left || "auto";
    el.style.right = spot.right || "auto";
    el.style.fontSize = "20px";
    el.style.animationDelay = spot.delay;
    layer.appendChild(el);
  });
});

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runTypewriterForScreen(screenEl) {
  const runId = ++typingRunId;
  const targets = Array.from(screenEl.querySelectorAll(".type-target"));
  targets.forEach((el) => (el.textContent = ""));

  for (const el of targets) {
    const text = el.dataset.text || "";
    const speed = el.classList.contains("slow") ? 28 : 55;
    for (let i = 0; i < text.length; i++) {
      if (runId !== typingRunId) return;
      el.textContent += text[i];
      await sleep(speed);
    }
  }
}

function renderDots() {
  dots.forEach((dot, idx) => {
    dot.textContent = enteredCode[idx] ? "•" : "";
  });
}

function goToScreen(screenId) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(screenId);
  target.classList.add("active");
  runTypewriterForScreen(target);
}

keypad.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const key = btn.dataset.key;

  if (key === "clear") {
    enteredCode = "";
    renderDots();
    return;
  }
  if (key === "del") {
    enteredCode = enteredCode.slice(0, -1);
    renderDots();
    return;
  }
  if (enteredCode.length < 4) {
    enteredCode += key;
    renderDots();
  }
  if (enteredCode.length === 4) {
    setTimeout(() => {
      if (enteredCode === CORRECT_PASSCODE) goToScreen("screen-prompt");
      else goToScreen("screen-wrong");
      enteredCode = "";
      renderDots();
    }, 180);
  }
});

document.getElementById("final-yes-btn").addEventListener("click", () => {
  document.getElementById("final-msg").textContent = "Yay! Happy NEW YEAR! 🎉💞";
});

runTypewriterForScreen(document.getElementById("screen-passcode"));
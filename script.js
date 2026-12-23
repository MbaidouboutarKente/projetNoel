const wishButton = document.querySelector(".wish-button");
const giftDialog = document.querySelector(".gift-dialog");
const closeButton = document.querySelector(".close-button");
const shareButton = document.querySelector(".share-button");
const soundButton = document.querySelector(".sound-button");
const music = document.querySelector("#christmas-music");
const card = document.querySelector("#christmas-card");
const recipientLabel = document.querySelector("#recipientLabel");
const giftTitle = document.querySelector("#gift-title");
const friendPersonalizer = document.querySelector("#friend-personalizer");
const friendNameInput = document.querySelector("#friend-name");
const toneButtons = document.querySelectorAll("[data-tone]");
const welcomeScreen = document.querySelector("#welcome-screen");
const enterExperience = document.querySelector("#enter-experience");

const params = new URLSearchParams(window.location.search);
const recipient = params.get("name")?.trim();
const sender = params.get("from")?.trim();
const customMessage = params.get("message")?.trim();

const wishMessages = {
  elegant: {
    label: "Élégant",
    message:
      "Que cette nuit de Noël apporte à votre cœur la sérénité des lumières, la douceur des instants partagés et l’élégance de nouveaux commencements.",
  },
  warm: {
    label: "Chaleureux",
    message:
      "En cette période de fêtes, je pense à toi avec une immense gratitude. Que ton foyer retrouve sa chaleur, que ton sourire reste longtemps présent et que cette année t’offre tout ce que ton cœur souhaite.",
  },
  deep: {
    label: "Profond",
    message:
      "Parmi toutes les étoiles de cette saison, l’amitié est celle qui éclaire le chemin avec le plus de douceur. Merci d’avoir pris place dans mon histoire ; je te souhaite une année fidèle à tes rêves les plus vrais.",
  },
  funny: {
    label: "Drôle",
    message:
      "Joyeux Noël ! Puisse ton sapin être brillant, ton chocolat chaud toujours bien chaud, et ta liste de contacts Facebook vraiment bref. Entre nous, tu as encore gagné le droit de manger une dernière part de bûche.",
  },
  family: {
    label: "Famille",
    message:
      "Que Noël réunisse ceux qui comptent, ravive les souvenirs précieux et transforme chaque instant simple en un moment de bonheur partagé. À nous tous, que cette nouvelle année soit douce et généreuse.",
  },
  romantic: {
    label: "Romantique",
    message:
      "Si les lumières de Noël avaient un sourire, elles ressembleraient au tien. Que cette saison nous offre des instants tendres, des souvenirs gravés dans le temps et une nouvelle année encore plus belle à vivre ensemble.",
  },
  solemn: {
    label: "Solennel",
    message:
      "En cette nuit de lumière, recevez mes voeux les plus sincères de santé, de paix et de prospérité. Que l’année à venir honore vos projets, fortifie vos liens et ouvre devant vous de belles perspectives.",
  },
};

const countdownElements = {
  days: document.querySelector("#countdown-days"),
  hours: document.querySelector("#countdown-hours"),
  minutes: document.querySelector("#countdown-minutes"),
  seconds: document.querySelector("#countdown-seconds"),
  label: document.querySelector(".countdown-label"),
};

function getCountdownTarget() {
  const openingDate = params.get("open")?.trim();
  if (openingDate) {
    const customTarget = new Date(openingDate);
    if (!Number.isNaN(customTarget.getTime())) return customTarget;
  }

  const now = new Date();
  let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);
  if (now >= target) target = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0);
  return target;
}

const countdownTarget = getCountdownTarget();

function updateCountdown() {
  const remaining = countdownTarget.getTime() - Date.now();

  if (remaining <= 0) {
    countdownElements.label.textContent = "La magie est arrivée";
    countdownElements.days.textContent = "00";
    countdownElements.hours.textContent = "00";
    countdownElements.minutes.textContent = "00";
    countdownElements.seconds.textContent = "00";
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  countdownElements.days.textContent = String(days).padStart(2, "0");
  countdownElements.hours.textContent = String(hours).padStart(2, "0");
  countdownElements.minutes.textContent = String(minutes).padStart(2, "0");
  countdownElements.seconds.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

if (recipient) {
  recipientLabel.textContent = `Pour ${recipient}`;
  giftTitle.textContent = `${recipient}, merci d'être dans ma vie`;
  friendNameInput.value = recipient;
}

if (sender) {
  document.querySelector("#senderName").textContent = sender;
}

if (customMessage) {
  document.querySelector(".message").textContent = customMessage;
}

function applyTone(tone) {
  const wish = wishMessages[tone] || wishMessages.elegant;
  card.dataset.tone = tone;
  if (!customMessage) {
    document.querySelector(".message").textContent = wish.message;
  }

  toneButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.tone === tone);
  });

  params.set("tone", tone);
  const query = params.toString();
  history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
}

toneButtons.forEach((button) => {
  button.addEventListener("click", () => applyTone(button.dataset.tone));
});

applyTone(params.get("tone")?.trim() || "elegant");

document.querySelectorAll("[data-friend]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-friend]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const name = button.dataset.friend;
    applyFriendName(name === "Mes amis" ? "" : name);
  });
});

friendPersonalizer.addEventListener("submit", (event) => {
  event.preventDefault();
  applyFriendName(friendNameInput.value.trim());
});

function applyFriendName(name) {
  document.querySelectorAll("[data-friend]").forEach((item) => item.classList.remove("active"));

  if (name) {
    recipientLabel.textContent = `Pour ${name}`;
    giftTitle.textContent = `${name}, merci d'être dans ma vie`;
    friendNameInput.value = name;
    params.set("name", name);
  } else {
    recipientLabel.textContent = "Pour mes amis préférés";
    giftTitle.textContent = "Merci d'être dans ma vie";
    friendNameInput.value = "";
    params.delete("name");
  }

  const query = params.toString();
  history.replaceState(null, "", `${window.location.pathname}${query ? `?${query}` : ""}`);
}

card.addEventListener("pointermove", (event) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  card.style.transform = `rotateY(${x * 5}deg) rotateX(${y * -5}deg) translateZ(0)`;
});

card.addEventListener("pointerleave", () => {
  card.style.transform = "";
});

wishButton.addEventListener("click", () => {
  giftDialog.showModal();
  playChime();
  createConfetti();
});

closeButton.addEventListener("click", () => {
  giftDialog.close();
});

giftDialog.addEventListener("click", (event) => {
  if (event.target === giftDialog) {
    giftDialog.close();
  }
});

shareButton.addEventListener("click", async () => {
  const personalizedRecipient = params.get("name")?.trim();
  const shareText = personalizedRecipient
    ? `${personalizedRecipient}, j'ai un petit cadeau de Noël pour toi.`
    : "J'ai un petit cadeau de Noël pour toi.";
  const shareData = {
    title: "Joyeux Noël",
    text: shareText,
    url: window.location.href,
  };

  if (navigator.share) {
    await navigator.share(shareData);
  } else {
    await navigator.clipboard.writeText(window.location.href);
    shareButton.textContent = "Lien copie";
  }
});

soundButton.addEventListener("click", () => {
  const isPlaying = soundButton.getAttribute("aria-pressed") === "true";

  if (isPlaying) {
    music.pause();
    music.muted = false;
    soundButton.setAttribute("aria-pressed", "false");
    soundButton.setAttribute("aria-label", "Lancer la musique");
  } else {
    music.muted = false;
    music.play().then(() => {
      soundButton.setAttribute("aria-pressed", "true");
      soundButton.setAttribute("aria-label", "Couper la musique");
    }).catch(() => {
      soundButton.setAttribute("aria-label", "Impossible de lancer la musique");
    });
  }
});

function startMusicWhenAllowed() {
  music.muted = false;
  music.play().then(() => {
    soundButton.setAttribute("aria-pressed", "true");
    soundButton.setAttribute("aria-label", "Couper la musique");
  }).catch(() => {
    soundButton.setAttribute("aria-pressed", "false");
    soundButton.setAttribute("aria-label", "Lancer la musique");
  });
}

enterExperience.addEventListener("click", () => {
  startMusicWhenAllowed();
  welcomeScreen.classList.add("hidden");
  createConfetti();
}, { once: true });

function playChime() {
  if (soundButton.getAttribute("aria-pressed") === "true") return;

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const context = new AudioContext();
  [523.25, 659.25, 783.99].forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0, context.currentTime + index * 0.12);
    gain.gain.linearRampToValueAtTime(0.08, context.currentTime + index * 0.12 + 0.02);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      context.currentTime + index * 0.12 + 0.7,
    );
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(context.currentTime + index * 0.12);
    oscillator.stop(context.currentTime + index * 0.12 + 0.72);
  });
}

function createConfetti() {
  const colors = ["#dcbf76", "#f1d99a", "#fff7e8", "#9d2f34", "#397b5a"];

  for (let i = 0; i < 60; i += 1) {
    const piece = document.createElement("span");
    piece.style.cssText = `
      position: fixed;
      z-index: 20;
      width: ${4 + Math.random() * 5}px;
      height: ${8 + Math.random() * 8}px;
      left: ${45 + Math.random() * 10}%;
      top: 48%;
      border-radius: 2px;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      pointer-events: none;
    `;
    document.body.appendChild(piece);

    const angle = Math.random() * Math.PI * 2;
    const distance = 120 + Math.random() * 260;
    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance + 180;

    piece.animate(
      [
        { transform: "translate(0, 0) rotate(0deg)", opacity: 1 },
        { transform: `translate(${x}px, ${y}px) rotate(${540 + Math.random() * 720}deg)`, opacity: 0 },
      ],
      {
        duration: 1400 + Math.random() * 700,
        easing: "cubic-bezier(.12,.7,.25,1)",
      },
    ).finished.then(() => piece.remove());
  }
}

const snowCanvas = document.querySelector("#snow-canvas");
const snowContext = snowCanvas.getContext("2d");
let flakes = [];

function resizeSnow() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  snowCanvas.width = window.innerWidth * ratio;
  snowCanvas.height = window.innerHeight * ratio;
  snowCanvas.style.width = `${window.innerWidth}px`;
  snowCanvas.style.height = `${window.innerHeight}px`;
  snowContext.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(190, Math.floor(window.innerWidth / 7));
  flakes = Array.from({ length: count }, () => createFlake(true));
}

function createFlake(initial = false) {
  const depth = Math.random();
  return {
    x: Math.random() * window.innerWidth,
    y: initial ? Math.random() * window.innerHeight : -20,
    r: 0.6 + depth * 2.8,
    speed: 0.35 + depth * 1.25,
    drift: -0.35 + Math.random() * 0.7,
    swing: Math.random() * Math.PI * 2,
    alpha: 0.25 + depth * 0.65,
  };
}

function animateSnow() {
  snowContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (let i = 0; i < flakes.length; i += 1) {
    const flake = flakes[i];
    flake.swing += 0.012;
    flake.y += flake.speed;
    flake.x += flake.drift + Math.sin(flake.swing) * 0.28;

    if (flake.y > window.innerHeight + 25 || flake.x < -30 || flake.x > window.innerWidth + 30) {
      flakes[i] = createFlake();
    }

    const glow = snowContext.createRadialGradient(
      flake.x,
      flake.y,
      0,
      flake.x,
      flake.y,
      flake.r * 2,
    );
    glow.addColorStop(0, `rgba(255, 255, 255, ${flake.alpha})`);
    glow.addColorStop(1, "rgba(255, 255, 255, 0)");
    snowContext.fillStyle = glow;
    snowContext.beginPath();
    snowContext.arc(flake.x, flake.y, flake.r * 2, 0, Math.PI * 2);
    snowContext.fill();
  }

  requestAnimationFrame(animateSnow);
}

window.addEventListener("resize", resizeSnow);
resizeSnow();
animateSnow();

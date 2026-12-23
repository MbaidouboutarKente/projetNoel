import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js";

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
  if (event.pointerType === "touch") return;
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

window.addEventListener("load", startMusicWhenAllowed, { once: true });

document.addEventListener("pointerdown", () => {
  if (music.paused) startMusicWhenAllowed();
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
    r: 0.35 + depth * 3.8,
    speed: 0.25 + depth * 1.8,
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

function setupRealisticScene() {
  const canvas = document.querySelector("#three-scene");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0b2018, 0.012);

  const camera = new THREE.PerspectiveCamera(
    38,
    window.innerWidth / window.innerHeight,
    0.1,
    180,
  );
  camera.position.set(0, 7.5, 29);
  camera.lookAt(0, 3.5, 0);

  const hemisphere = new THREE.HemisphereLight(0xbfd9d1, 0x092016, 1.25);
  scene.add(hemisphere);

  const moonLight = new THREE.DirectionalLight(0xe6eee7, 2.4);
  moonLight.position.set(-15, 22, 12);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(1024, 1024);
  moonLight.shadow.camera.left = -25;
  moonLight.shadow.camera.right = 25;
  moonLight.shadow.camera.top = 25;
  moonLight.shadow.camera.bottom = -25;
  scene.add(moonLight);

  const snowGeometry = new THREE.PlaneGeometry(180, 180, 80, 80);
  const positions = snowGeometry.attributes.position;
  for (let i = 0; i < positions.count; i += 1) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    positions.setZ(
      i,
      Math.sin(x * 0.24) * 0.12 + Math.cos(y * 0.19) * 0.12 + Math.random() * 0.08,
    );
  }
  snowGeometry.computeVertexNormals();
  const snowMaterial = new THREE.MeshStandardMaterial({
    color: 0xcbdad2,
    roughness: 0.78,
    metalness: 0.02,
  });
  const ground = new THREE.Mesh(snowGeometry, snowMaterial);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.2;
  ground.receiveShadow = true;
  scene.add(ground);

  const createTree = (x, z, scale, seed) => {
    const group = new THREE.Group();
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28 * scale, 0.42 * scale, 2.2 * scale, 10),
      new THREE.MeshStandardMaterial({ color: 0x3b271b, roughness: 0.95 }),
    );
    trunk.position.y = 0.1 * scale;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    group.add(trunk);

    const foliageMaterial = new THREE.MeshStandardMaterial({
      color: 0x123a2b,
      roughness: 0.92,
      metalness: 0.02,
    });

    for (let level = 0; level < 6; level += 1) {
      const radius = (3.4 - level * 0.43) * scale;
      const height = (2.15 - level * 0.05) * scale;
      const foliage = new THREE.Mesh(
        new THREE.ConeGeometry(radius, height, 18, 3),
        foliageMaterial,
      );
      foliage.position.y = (1.8 + level * 1.45) * scale;
      foliage.rotation.y = seed + level * 0.57;
      foliage.castShadow = true;
      foliage.receiveShadow = true;
      group.add(foliage);

      const snowCap = new THREE.Mesh(
        new THREE.ConeGeometry(radius * 0.92, height * 0.22, 18),
        new THREE.MeshStandardMaterial({
          color: 0xdfe9e4,
          roughness: 0.72,
        }),
      );
      snowCap.position.y = (2.55 + level * 1.45) * scale;
      snowCap.rotation.y = seed + level * 0.57;
      snowCap.receiveShadow = true;
      group.add(snowCap);
    }

    for (let lightIndex = 0; lightIndex < 38; lightIndex += 1) {
      const angle = seed + lightIndex * 1.73;
      const level = lightIndex % 6;
      const radius = (2.75 - level * 0.42) * scale;
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.075 * scale, 8, 8),
        new THREE.MeshStandardMaterial({
          color: lightIndex % 5 === 0 ? 0xc94a50 : 0xffdf8a,
          emissive: lightIndex % 5 === 0 ? 0x7a161b : 0xc78a32,
          emissiveIntensity: 3,
          roughness: 0.3,
        }),
      );
      bulb.position.set(
        Math.cos(angle) * radius * 0.82,
        (2.15 + level * 1.38) * scale,
        Math.sin(angle) * radius * 0.82,
      );
      group.add(bulb);
    }

    group.position.set(x, -1.15, z);
    scene.add(group);
  };

  createTree(-12, -4, 1.05, 0.2);
  createTree(12, -5, 1.12, 1.1);
  createTree(-22, -12, 0.78, 0.8);
  createTree(22, -14, 0.72, 1.8);

  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(3.2, 32, 32),
    new THREE.MeshStandardMaterial({
      color: 0xf8f3cf,
      emissive: 0xf0e7b5,
      emissiveIntensity: 1.4,
      roughness: 0.8,
    }),
  );
  moon.position.set(-20, 18, -35);
  scene.add(moon);

  const starGeometry = new THREE.BufferGeometry();
  const starPositions = [];
  for (let i = 0; i < 900; i += 1) {
    starPositions.push(
      (Math.random() - 0.5) * 140,
      8 + Math.random() * 42,
      -20 - Math.random() * 90,
    );
  }
  starGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(starPositions, 3),
  );
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xfff6d1,
      size: 0.11,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    }),
  );
  scene.add(stars);

  let targetX = 0;
  let targetY = 0;
  window.addEventListener("pointermove", (event) => {
    targetX = (event.clientX / window.innerWidth - 0.5) * 1.5;
    targetY = (event.clientY / window.innerHeight - 0.5) * 0.7;
  });

  const clock = new THREE.Clock();
  function animate() {
    const elapsed = clock.getElapsedTime();
    camera.position.x += (targetX - camera.position.x) * 0.018;
    camera.position.y += (7.5 - targetY - camera.position.y) * 0.018;
    camera.lookAt(0, 3.5, 0);
    stars.rotation.y = elapsed * 0.006;
    moon.position.y = 18 + Math.sin(elapsed * 0.08) * 0.12;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", () => {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });

  animate();
}

setupRealisticScene();

function updateAppHeight() {
  const height = window.visualViewport?.height || window.innerHeight;
  document.documentElement.style.setProperty("--app-height", `${height}px`);
}

updateAppHeight();
window.addEventListener("resize", updateAppHeight);
window.visualViewport?.addEventListener("resize", updateAppHeight);

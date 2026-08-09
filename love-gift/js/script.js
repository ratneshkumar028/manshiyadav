const LOVE_CONFIG = {
  name: "Manshi Yadav",
  specialDate: "ADD_DATE_HERE",
  song: {
    title: "Romantic Manshi Theme",
    artist: "A soft love melody",
    file: "music/romantic-manshi-theme.wav"
  },
  video: {
    title: "A Few Seconds Of Us 🎬",
    file: "videos/our-video.mp4",
    poster: "images/video-poster.svg",
    caption: "Some memories are better watched than explained."
  },
  photos: [
    "images/photo-placeholder.svg",
    "images/photo-placeholder.svg",
    "images/photo-placeholder.svg",
    "images/photo-placeholder.svg",
    "images/photo-placeholder.svg",
    "images/photo-placeholder.svg",
    "images/photo-placeholder.svg",
    "images/photo-placeholder.svg",
    "images/photo-placeholder.svg",
    "images/photo-placeholder.svg"
  ],
  finalMessage: "I love you, Manshi. Today, tomorrow and always.",
  memories: [
    ["ADD_DATE", "The Smile I Fell For ❤️", "A moment that still lives rent-free in my heart."],
    ["ADD_DATE", "One Of My Favorite Days", "The kind of day I would replay a hundred times."],
    ["ADD_DATE", "You Looked So Beautiful Here", "Some photos feel like tiny love letters."],
    ["ADD_DATE", "A Moment Worth Remembering", "Simple, soft, and somehow unforgettable."],
    ["ADD_DATE", "Just You And Me ❤️", "The world felt quieter in the best way."],
    ["ADD_DATE", "The Laugh I Love", "Proof that happiness can have a sound."],
    ["ADD_DATE", "A Tiny Forever", "One small memory, one very big feeling."],
    ["ADD_DATE", "My Favorite View", "Because it had you in it."],
    ["ADD_DATE", "A Soft Memory", "The kind of thing my heart keeps carefully."],
    ["ADD_DATE", "Always You", "Every album needs its most special page."]
  ],
  timeline: [
    ["🌱 Chapter 01", "The Beginning", "Every beautiful story has a beginning."],
    ["😊 Chapter 02", "The First Special Moment", "A moment I didn't know would become a memory."],
    ["😂 Chapter 03", "The Crazy Memories", "The laughs, jokes, teasing, and silly moments."],
    ["🌧️ Chapter 04", "The Difficult Days", "Not every chapter is perfect, but every chapter matters."],
    ["❤️ Chapter 05", "Today", "And somehow, you're still one of my favorite parts of life."],
    ["♾️ Chapter 06", "The Future", "Hopefully, this story has many chapters left."]
  ]
};

const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const loaderProgress = $("#loaderProgress");
const enterBtn = $("#enterBtn");
const loader = $("#loader");
const app = $("#app");
const fxCanvas = $("#fxCanvas");
const skyCanvas = $("#skyCanvas");
const fx = fxCanvas.getContext("2d");
const sky = skyCanvas.getContext("2d");
let particles = [];
let stars = [];
let lightboxIndex = 0;

function sizeCanvases() {
  [fxCanvas, skyCanvas].forEach((canvas) => {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    canvas.getContext("2d").setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  });
}

function initSky() {
  stars = Array.from({ length: 180 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.8 + .2,
    a: Math.random() * .8 + .2,
    s: Math.random() * .04 + .01
  }));
}

function drawSky() {
  sky.clearRect(0, 0, window.innerWidth, window.innerHeight);
  stars.forEach((star) => {
    star.a += star.s;
    sky.globalAlpha = .25 + Math.abs(Math.sin(star.a)) * .75;
    sky.fillStyle = "#fff8f0";
    sky.beginPath();
    sky.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    sky.fill();
  });
  sky.globalAlpha = 1;
}

function addParticle(x, y, type = "heart", amount = 1) {
  if (prefersReduced) return;
  for (let i = 0; i < amount; i++) {
    particles.push({
      x, y,
      vx: (Math.random() - .5) * 5,
      vy: Math.random() * -4 - 1,
      life: 90 + Math.random() * 50,
      type,
      size: 12 + Math.random() * 16,
      spin: Math.random() * Math.PI
    });
  }
}

function animateFx() {
  fx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  particles = particles.filter((p) => p.life > 0);
  particles.forEach((p) => {
    p.life -= 1;
    p.x += p.vx;
    p.y += p.vy;
    p.vy += .045;
    p.spin += .06;
    fx.globalAlpha = Math.max(p.life / 120, 0);
    fx.font = `${p.size}px serif`;
    fx.save();
    fx.translate(p.x, p.y);
    fx.rotate(p.spin);
    fx.fillText(p.type === "petal" ? "🌹" : p.type === "spark" ? "✨" : "❤️", 0, 0);
    fx.restore();
  });
  fx.globalAlpha = 1;
}

function animationLoop() {
  drawSky();
  animateFx();
  requestAnimationFrame(animationLoop);
}

function startLoader() {
  const steps = ["❤️ 10%", "❤️ 50%", "❤️ 100%", "Ready?"];
  steps.forEach((step, index) => {
    setTimeout(() => {
      loaderProgress.textContent = step;
      if (index === steps.length - 1) enterBtn.hidden = false;
    }, index * 650 + 500);
  });
}

function unlockSite() {
  loader.classList.add("done");
  app.classList.add("unlocked");
  document.body.classList.remove("no-scroll");
  addParticle(window.innerWidth / 2, window.innerHeight / 2, "heart", 30);
}

function buildGallery() {
  const grid = $("#galleryGrid");
  grid.innerHTML = LOVE_CONFIG.memories.map((memory, index) => `
    <article class="memory-card tilt reveal" data-index="${index}">
      <img src="${LOVE_CONFIG.photos[index] || LOVE_CONFIG.photos[0]}" alt="${memory[1]}">
      <time>${memory[0]}</time>
      <h3>${memory[1]}</h3>
      <p>${memory[2]}</p>
      <span class="heart-count">❤️ ${90 + index * 17}</span>
    </article>
  `).join("");
}

function buildTimeline() {
  $("#timelineList").innerHTML = LOVE_CONFIG.timeline.map((item) => `
    <article class="chapter reveal">
      <time>${LOVE_CONFIG.specialDate}</time>
      <h3>${item[0]}</h3>
      <h4>${item[1]}</h4>
      <p>${item[2]}</p>
    </article>
  `).join("");
}

function buildReasons() {
  const reasons = [
    ["❤️", "Your Smile", "Because somehow it makes everything better."],
    ["🌸", "Your Heart", "You care more than you realize."],
    ["😂", "Your Craziness", "Life would be boring without it."],
    ["✨", "Your Personality", "There is simply nobody like you."],
    ["🤗", "Your Presence", "Sometimes just knowing you're there is enough."],
    ["💕", "Your Little Habits", "Even the smallest things about you became special to me."],
    ["🥹", "The Way You Care", "You make people feel important."],
    ["❤️", "The Way You Love", "And that's something I'll always treasure."]
  ];
  $("#reasonGrid").innerHTML = reasons.map((reason) => `
    <article class="reason-card tilt reveal">
      <span class="icon">${reason[0]}</span>
      <h3>${reason[1]}</h3>
      <p>${reason[2]}</p>
    </article>
  `).join("");
}

function buildLittleThings() {
  const things = [
    "Your Good Morning Messages ☀️", "Your Random Talks 💬", "Your Laugh 😂",
    "Your Voice 🎧", "Your Smile 😊", "Your Anger 😤❤️", "Your Care 🤗",
    "Your Random Moments 😂", "Your Presence ❤️", "Basically... You."
  ];
  $("#littleTrack").innerHTML = things.map((thing) => `<div class="little-card reveal">${thing}</div>`).join("");
}

function buildRoses() {
  $("#roseGarden").innerHTML = Array.from({ length: 18 }, (_, i) =>
    `<span class="rose" style="--h:${120 + (i % 5) * 32}px"></span>`
  ).join("");
}

function buildEmotion() {
  const lines = [
    "Manshi...", "If you could see yourself through my eyes...", "You would understand...",
    "Why your smile means so much to me.", "Why your presence matters.",
    "Why your happiness matters to me.", "And why...",
    "You will always have a special place in my heart. ❤️"
  ];
  $("#emotionLines").innerHTML = lines.map((line) => `<span>${line}</span>`).join("");
}

function setupRevealObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      if (entry.target.classList.contains("rose-section")) {
        $$(".rose").forEach((rose, index) => setTimeout(() => rose.classList.add("bloom"), index * 80));
      }
    });
  }, { threshold: .18 });
  $$(".reveal, .rose-section").forEach((el) => observer.observe(el));
}

function setupTypewriter() {
  const text = "I don't know exactly when you became such an important part of my life.\n\nMaybe it happened through a conversation. Maybe through your smile. Maybe through all those tiny moments that slowly became memories.\n\nBut somewhere along the way, you became someone I never want to lose.\n\nYou make ordinary moments feel special. You make difficult days feel a little easier. You make me smile without even trying.\n\nAnd sometimes I wonder how one person can become such a beautiful part of someone's life.\n\nManshi, I may not always find the perfect words. But there is one thing I will always know:";
  const target = $("#typewriter");
  let i = 0;
  const tick = () => {
    target.textContent = text.slice(0, i);
    i += prefersReduced ? 24 : 2;
    if (i <= text.length) setTimeout(tick, prefersReduced ? 1 : 22);
  };
  return tick;
}

function setupEnvelope() {
  const startTyping = setupTypewriter();
  $("#openEnvelope").addEventListener("click", () => {
    $("#envelope").classList.add("open");
    $("#openEnvelope").hidden = true;
    startTyping();
    addParticle(window.innerWidth / 2, window.innerHeight / 2, "petal", 18);
  });
}

function setupTilt() {
  document.addEventListener("pointermove", (event) => {
    $(".cursor-glow").style.left = `${event.clientX}px`;
    $(".cursor-glow").style.top = `${event.clientY}px`;
    addParticle(event.clientX, event.clientY, Math.random() > .7 ? "spark" : "heart", 1);
  });
  $$(".tilt").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - .5) * 12;
      const y = ((event.clientY - rect.top) / rect.height - .5) * -12;
      card.style.transform = `rotateY(${x}deg) rotateX(${y}deg) translateY(-3px)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });
}

function setupLightbox() {
  const lightbox = $("#lightbox");
  const img = $("#lightboxImg");
  const caption = $("#lightboxCaption");
  const open = (index) => {
    lightboxIndex = (index + LOVE_CONFIG.memories.length) % LOVE_CONFIG.memories.length;
    img.src = LOVE_CONFIG.photos[lightboxIndex] || LOVE_CONFIG.photos[0];
    caption.textContent = LOVE_CONFIG.memories[lightboxIndex][1];
    lightbox.classList.add("show");
  };
  $("#galleryGrid").addEventListener("click", (event) => {
    const card = event.target.closest(".memory-card");
    if (card) open(Number(card.dataset.index));
  });
  $("#closeLightbox").addEventListener("click", () => lightbox.classList.remove("show"));
  $("#prevPhoto").addEventListener("click", () => open(lightboxIndex - 1));
  $("#nextPhoto").addEventListener("click", () => open(lightboxIndex + 1));
}

function setupAudio() {
  const audio = $("#audio");
  audio.src = LOVE_CONFIG.song.file;
  $("#songTitle").textContent = LOVE_CONFIG.song.title;
  $("#songArtist").textContent = LOVE_CONFIG.song.artist;
  $("#volume").addEventListener("input", (event) => { audio.volume = Number(event.target.value); });
  $("#playSong").addEventListener("click", async () => {
    try {
      if (audio.paused) {
        await audio.play();
        $("#playSong").textContent = "⏸";
      } else {
        audio.pause();
        $("#playSong").textContent = "▶";
      }
    } catch {
      alert("Add your song file in the music folder, then press play again.");
    }
  });
  audio.addEventListener("timeupdate", () => {
    const progress = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    $("#trackFill").style.width = `${progress}%`;
  });
}

function setupVideo() {
  const video = $("#loveVideo");
  const source = $("#loveVideoSource");
  video.poster = LOVE_CONFIG.video.poster;
  source.src = LOVE_CONFIG.video.file;
  source.type = LOVE_CONFIG.video.file.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";
  $("#video h2").textContent = LOVE_CONFIG.video.title;
  $("#videoCaption").textContent = LOVE_CONFIG.video.caption;
  video.load();
}

function setupConstellation() {
  const area = $("#constellation");
  const heartPoints = [];
  for (let i = 0; i < 34; i++) {
    const t = (Math.PI * 2 * i) / 34;
    const x = 16 * Math.sin(t) ** 3;
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    heartPoints.push({ x: 50 + x * 2.1, y: 50 + y * 2.1 });
  }
  area.innerHTML = heartPoints.map((point, index) =>
    `<button class="star" data-index="${index}" style="left:${point.x}%;top:${point.y}%"></button>`
  ).join("");
  let clicked = 0;
  area.addEventListener("click", (event) => {
    const star = event.target.closest(".star");
    if (!star || star.classList.contains("lit")) return;
    star.classList.add("lit");
    clicked += 1;
    addParticle(event.clientX, event.clientY, "spark", 8);
    if (clicked >= 10) {
      $$(".star").forEach((s, i) => setTimeout(() => s.classList.add("lit"), i * 35));
      $("#wishText").innerHTML = `<span class="heart-message">Even the entire universe couldn't contain how much you mean to me. ❤️</span>`;
    }
  });
}

function setupGiftAndQuestion() {
  $("#openGift").addEventListener("click", () => {
    $("#giftBox").classList.add("open");
    $("#giftReveal").classList.add("show");
    addParticle(window.innerWidth / 2, window.innerHeight / 2, "heart", 80);
    addParticle(window.innerWidth / 2, window.innerHeight / 2, "spark", 80);
  });
  $$(".answer").forEach((button) => {
    button.addEventListener("click", () => {
      $("#answerText").classList.add("show");
      addParticle(window.innerWidth / 2, window.innerHeight / 2, "heart", 70);
    });
  });
}

function setupEmotionLines() {
  const lines = $$("#emotionLines span");
  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    lines.forEach((line, index) => setTimeout(() => line.classList.add("active"), index * 1100));
  }, { threshold: .4 });
  observer.observe($("#emotion"));
}

function setupSecretRoom() {
  let taps = 0;
  $("#secretHeart").addEventListener("click", () => {
    taps += 1;
    addParticle(window.innerWidth - 35, window.innerHeight - 35, "heart", 8);
    if (taps >= 5) $("#secretRoom").classList.add("show");
  });
  $("#closeSecret").addEventListener("click", () => $("#secretRoom").classList.remove("show"));
}

function init() {
  document.body.classList.add("no-scroll");
  sizeCanvases();
  initSky();
  if (!prefersReduced) animationLoop();
  startLoader();
  buildGallery();
  buildTimeline();
  buildReasons();
  buildLittleThings();
  buildRoses();
  buildEmotion();
  setupRevealObserver();
  setupEnvelope();
  setupTilt();
  setupLightbox();
  setupAudio();
  setupVideo();
  setupConstellation();
  setupGiftAndQuestion();
  setupEmotionLines();
  setupSecretRoom();
  enterBtn.addEventListener("click", unlockSite);
  $("#openHeart").addEventListener("click", () => {
    addParticle(window.innerWidth / 2, window.innerHeight / 2, "heart", 60);
    addParticle(window.innerWidth / 2, window.innerHeight / 2, "petal", 35);
    document.querySelector("#hero").scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  });
}

window.addEventListener("resize", () => {
  sizeCanvases();
  initSky();
});

init();

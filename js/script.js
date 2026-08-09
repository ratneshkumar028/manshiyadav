const LOVE_CONFIG = {
  name: "Manshi Yadav",
  specialDate: "ADD_DATE_HERE",
  song: {
    title: "OUR SONG",
    artist: "ARTIST",
    file: "music/our-song.mp3"
  },
  photos: [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg",
    "images/photo4.jpg",
    "images/photo5.jpg",
    "images/photo6.jpg",
    "images/photo7.jpg",
    "images/photo8.jpg",
    "images/photo9.jpg",
    "images/photo10.jpg"
  ],
  video: "videos/our-video.mp4",
  finalMessage: "I love you, Manshi. Today, tomorrow and always.",
  memories: [
    ["ADD_DATE", "The Smile I Fell For ❤️", "A tiny moment that somehow stayed forever."],
    ["ADD_DATE", "One Of My Favorite Days", "The kind of day I replay in my heart."],
    ["ADD_DATE", "You Looked So Beautiful Here", "Some photos feel like a whole feeling."],
    ["ADD_DATE", "A Moment Worth Remembering", "Soft, simple, and precious."],
    ["ADD_DATE", "Just You And Me ❤️", "The world felt quieter around us."],
    ["ADD_DATE", "Your Happy Face", "This one always makes me smile."],
    ["ADD_DATE", "The Little Memory", "Small seconds. Big place in my heart."],
    ["ADD_DATE", "A Perfect Pause", "A memory I never want to rush past."],
    ["ADD_DATE", "The Look", "Some things need no explanation."],
    ["ADD_DATE", "Forever Favorite", "Saved here because it matters."]
  ],
  timeline: [
    ["🌱 Chapter 01", "The Beginning", "Every beautiful story has a beginning.", "ADD_DATE"],
    ["😊 Chapter 02", "The First Special Moment", "A moment I didn't know would become a memory.", "ADD_DATE"],
    ["😂 Chapter 03", "The Crazy Memories", "The laughs, jokes, teasing, and silly moments.", "ADD_DATE"],
    ["🌧️ Chapter 04", "The Difficult Days", "Not every chapter is perfect, but every chapter matters.", "ADD_DATE"],
    ["❤️ Chapter 05", "Today", "And somehow, you're still one of my favorite parts of life.", "ADD_DATE"],
    ["♾️ Chapter 06", "The Future", "Hopefully, this story has many chapters left.", "ADD_DATE"]
  ]
};

const letter = `Dear Manshi,

I don't know exactly when you became such an important part of my life.

Maybe it happened through a conversation.

Maybe through your smile.

Maybe through all those tiny moments that slowly became memories.

But somewhere along the way, you became someone I never want to lose.

You make ordinary moments feel special.

You make difficult days feel a little easier.

You make me smile without even trying.

And sometimes I wonder how one person can become such a beautiful part of someone's life.

Manshi, I may not always find the perfect words.

But there is one thing I will always know:

I love you. ❤️

And if I could choose again...

I would still choose you.

Always. ❤️`;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

document.body.classList.add("loading");

function initLoader() {
  const percent = $("#loaderPercent");
  const enter = $("#enterBtn");
  const steps = ["❤️ 10%", "❤️ 50%", "❤️ 100%", "Ready?"];
  let index = 0;
  const timer = setInterval(() => {
    index += 1;
    percent.textContent = steps[index] || "Ready?";
    if (index === steps.length - 1) {
      clearInterval(timer);
      enter.classList.remove("hidden");
    }
  }, prefersReducedMotion ? 120 : 950);
  enter.addEventListener("click", () => {
    $("#loader").classList.add("done");
    document.body.classList.remove("loading");
    startAmbientAudio();
  });
}

function populateContent() {
  $("#audio").src = LOVE_CONFIG.song.file;
  $("#loveVideo source").src = LOVE_CONFIG.video;
  $("#loveVideo").load();

  const gallery = $("#galleryGrid");
  LOVE_CONFIG.memories.forEach((memory, index) => {
    const card = document.createElement("button");
    card.className = "memory-card reveal";
    card.type = "button";
    card.innerHTML = `
      <img src="${LOVE_CONFIG.photos[index]}" alt="${memory[1]}">
      <div>
        <small>${memory[0]}</small>
        <h3>${memory[1]}</h3>
        <p>${memory[2]}</p>
        <span class="heart-count">♡ ${24 + index * 7}</span>
      </div>`;
    card.addEventListener("click", () => openLightbox(index));
    gallery.appendChild(card);
  });

  const timeline = $("#timelineList");
  LOVE_CONFIG.timeline.forEach((item) => {
    const row = document.createElement("article");
    row.className = "timeline-item";
    row.innerHTML = `<div class="timeline-date">${item[3]}</div><div class="timeline-body"><small>${item[0]}</small><h3>${item[1]}</h3><p>${item[2]}</p></div>`;
    timeline.appendChild(row);
  });

  const loveCards = [
    ["❤️ Your Smile", "Because somehow it makes everything better."],
    ["🌸 Your Heart", "You care more than you realize."],
    ["😂 Your Craziness", "Life would be boring without it."],
    ["✨ Your Personality", "There is simply nobody like you."],
    ["🤗 Your Presence", "Sometimes just knowing you're there is enough."],
    ["💕 Your Little Habits", "Even the smallest things about you became special to me."],
    ["🥹 The Way You Care", "You make people feel important."],
    ["❤️ The Way You Love", "And that's something I'll always treasure."]
  ];
  $("#loveCards").innerHTML = loveCards.map((card) => `<article class="love-card reveal"><h3>${card[0]}</h3><p>${card[1]}</p></article>`).join("");

  const little = [
    "Your Good Morning Messages ☀️", "Your Random Talks 💬", "Your Laugh 😂",
    "Your Voice 🎧", "Your Smile 😊", "Your Anger 😤❤️",
    "Your Care 🤗", "Your Random Moments 😂", "Your Presence ❤️", "Basically... You."
  ];
  $("#littleTrack").innerHTML = little.map((text) => `<article class="little-card reveal">${text}</article>`).join("");

  const lines = [
    "Manshi...", "If you could see yourself through my eyes...", "You would understand...",
    "Why your smile means so much to me.", "Why your presence matters.",
    "Why your happiness matters to me.", "And why...",
    "You will always have a special place in my heart. ❤️"
  ];
  $("#emotionalLines").innerHTML = lines.map((text) => `<p>${text}</p>`).join("");
}

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.18 });
  $$(".reveal, .timeline-item").forEach((el) => observer.observe(el));
}

function initEnvelope() {
  $("#openEnvelopeBtn").addEventListener("click", () => {
    $("#envelope").classList.add("open");
    typeLetter();
    burst(innerWidth / 2, innerHeight / 2, 80, "petal");
  });
}

function typeLetter() {
  const target = $("#letterText");
  if (target.dataset.done) return;
  target.dataset.done = "true";
  if (prefersReducedMotion) {
    target.textContent = letter;
    return;
  }
  let index = 0;
  const timer = setInterval(() => {
    target.textContent = letter.slice(0, index++);
    if (index > letter.length) clearInterval(timer);
  }, 22);
}

let activePhoto = 0;
function openLightbox(index) {
  activePhoto = index;
  updateLightbox();
  $("#lightbox").classList.add("show");
}
function updateLightbox() {
  $("#lightboxImg").src = LOVE_CONFIG.photos[activePhoto];
  $("#lightboxCaption").textContent = LOVE_CONFIG.memories[activePhoto][1];
}
function initLightbox() {
  $("#closeLightbox").addEventListener("click", () => $("#lightbox").classList.remove("show"));
  $("#prevPhoto").addEventListener("click", () => {
    activePhoto = (activePhoto - 1 + LOVE_CONFIG.photos.length) % LOVE_CONFIG.photos.length;
    updateLightbox();
  });
  $("#nextPhoto").addEventListener("click", () => {
    activePhoto = (activePhoto + 1) % LOVE_CONFIG.photos.length;
    updateLightbox();
  });
}

function initTilt() {
  if (prefersReducedMotion) return;
  $$(".memory-card, .love-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateX(${y * -8}deg) rotateY(${x * 10}deg) translateY(-5px)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

function initMusic() {
  const audio = $("#audio");
  const play = $("#playSong");
  const progress = $("#songProgress");
  const volume = $("#volume");
  let fakeProgress = 0;

  play.addEventListener("click", () => {
    if (audio.paused) {
      audio.play().catch(() => {
        fakeProgress = fakeProgress || 1;
      });
      play.textContent = "⏸";
    } else {
      audio.pause();
      play.textContent = "▶";
    }
  });
  volume.addEventListener("input", () => audio.volume = volume.value);
  audio.addEventListener("timeupdate", () => {
    if (audio.duration) progress.value = (audio.currentTime / audio.duration) * 100;
  });
  progress.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (progress.value / 100) * audio.duration;
  });
  setInterval(() => {
    if (!audio.paused && !audio.duration) {
      fakeProgress = (fakeProgress + 1) % 100;
      progress.value = fakeProgress;
    }
  }, 700);
}

function startAmbientAudio() {
  const ctxClass = window.AudioContext || window.webkitAudioContext;
  if (!ctxClass || prefersReducedMotion) return;
  const ctx = new ctxClass();
  const gain = ctx.createGain();
  gain.gain.value = 0.018;
  gain.connect(ctx.destination);
  [120, 150].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.value = freq;
    osc.connect(gain);
    osc.start(ctx.currentTime + i * 0.08);
    osc.stop(ctx.currentTime + 1.2 + i * 0.08);
  });
}

function initConstellation() {
  const canvas = $("#starCanvas");
  const ctx = canvas.getContext("2d");
  let stars = [];
  let clicks = [];
  function size() {
    canvas.width = canvas.offsetWidth * devicePixelRatio;
    canvas.height = canvas.offsetHeight * devicePixelRatio;
    stars = Array.from({ length: 260 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.8 + 0.4,
      a: Math.random()
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const nebula = ctx.createRadialGradient(canvas.width * 0.55, canvas.height * 0.42, 0, canvas.width * 0.55, canvas.height * 0.42, canvas.width * 0.55);
    nebula.addColorStop(0, "rgba(255,95,148,.22)");
    nebula.addColorStop(0.45, "rgba(65,40,120,.18)");
    nebula.addColorStop(1, "rgba(2,3,12,0)");
    ctx.fillStyle = nebula;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    stars.forEach((s) => {
      ctx.globalAlpha = 0.35 + Math.sin(Date.now() / 900 + s.a * 9) * 0.25;
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    clicks.forEach((p) => {
      ctx.fillStyle = "#ffdba8";
      ctx.shadowColor = "#ff5f94";
      ctx.shadowBlur = 24;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5 * devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
    });
    if (clicks.length >= 7) drawHeartConstellation(ctx, canvas.width, canvas.height);
    if (!prefersReducedMotion) requestAnimationFrame(draw);
  }
  canvas.addEventListener("click", (event) => {
    const rect = canvas.getBoundingClientRect();
    clicks.push({ x: (event.clientX - rect.left) * devicePixelRatio, y: (event.clientY - rect.top) * devicePixelRatio });
    if (clicks.length >= 7) $("#wishReveal").classList.add("show");
  });
  window.addEventListener("resize", size);
  size();
  draw();
}

function drawHeartConstellation(ctx, width, height) {
  const points = [];
  for (let t = 0; t < Math.PI * 2; t += 0.22) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    points.push({ x: width / 2 + x * width / 55, y: height / 2 + y * height / 45 });
  }
  ctx.strokeStyle = "rgba(255, 219, 168, 0.9)";
  ctx.lineWidth = 2 * devicePixelRatio;
  ctx.shadowColor = "#ff5f94";
  ctx.shadowBlur = 22;
  ctx.beginPath();
  points.forEach((p, index) => index ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
  ctx.closePath();
  ctx.stroke();
}

function initGiftAndAnswers() {
  $("#openGiftBtn").addEventListener("click", () => {
    $("#giftBox").classList.add("shake");
    setTimeout(() => $("#giftBox").classList.add("open"), 950);
    setTimeout(() => {
      $("#giftReveal").classList.add("show");
      burst(innerWidth / 2, innerHeight / 2, 180, "confetti");
    }, 1550);
  });
  $$(".answer").forEach((button) => {
    button.addEventListener("click", () => {
      $("#answerReveal").classList.add("show");
      burst(innerWidth / 2, innerHeight * 0.55, 160, "firework");
    });
  });
}

function initSecret() {
  let taps = 0;
  $("#secretHeart").addEventListener("click", () => {
    taps += 1;
    burst(innerWidth - 30, innerHeight - 30, 16, "heart");
    if (taps >= 5) $("#secretRoom").classList.add("show");
  });
  $("#closeSecret").addEventListener("click", () => $("#secretRoom").classList.remove("show"));
}

function initEmotionalMessage() {
  const section = $("#message");
  const lines = $$("#emotionalLines p");
  let running = false;
  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting || running) return;
    running = true;
    lines.forEach((line, index) => {
      setTimeout(() => {
        lines.forEach((item) => item.classList.remove("active"));
        line.classList.add("active");
      }, index * (prefersReducedMotion ? 120 : 3300));
    });
  }, { threshold: 0.45 });
  observer.observe(section);
}

const particles = [];
function initFx() {
  const canvas = $("#fxCanvas");
  const ctx = canvas.getContext("2d");
  function resize() {
    canvas.width = innerWidth * devicePixelRatio;
    canvas.height = innerHeight * devicePixelRatio;
  }
  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!prefersReducedMotion && Math.random() < 0.16) {
      particles.push(makeParticle(Math.random() * innerWidth, innerHeight + 20, "petal"));
    }
    particles.forEach((p, index) => {
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 1;
      ctx.save();
      ctx.globalAlpha = Math.max(p.life / p.maxLife, 0);
      ctx.translate(p.x * devicePixelRatio, p.y * devicePixelRatio);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.font = `${p.size * devicePixelRatio}px serif`;
      ctx.fillText(p.char, 0, 0);
      ctx.restore();
      if (p.life <= 0) particles.splice(index, 1);
    });
    requestAnimationFrame(loop);
  }
  addEventListener("resize", resize);
  addEventListener("pointermove", (event) => {
    $("#cursorGlow").style.left = `${event.clientX}px`;
    $("#cursorGlow").style.top = `${event.clientY}px`;
    if (!prefersReducedMotion && Math.random() < 0.18) particles.push(makeParticle(event.clientX, event.clientY, "heart"));
  });
  resize();
  loop();
}

function makeParticle(x, y, type) {
  const chars = { heart: "♥", petal: "❧", confetti: "✦", firework: "✹" };
  const colors = ["#ff5f94", "#ffdba8", "#fff8fb", "#d94172", "#cda7ff"];
  return {
    x, y,
    vx: (Math.random() - 0.5) * (type === "petal" ? 1.2 : 7),
    vy: type === "petal" ? -Math.random() * 1.5 - 0.4 : (Math.random() - 0.9) * 8,
    rot: Math.random() * Math.PI,
    size: Math.random() * 14 + 10,
    life: 90 + Math.random() * 70,
    maxLife: 140,
    color: colors[Math.floor(Math.random() * colors.length)],
    char: chars[type] || "♥"
  };
}

function burst(x, y, count, type) {
  for (let i = 0; i < count; i += 1) particles.push(makeParticle(x, y, type));
}

function initOpenHeart() {
  $("#openHeartBtn").addEventListener("click", () => {
    burst(innerWidth / 2, innerHeight / 2, 160, "heart");
    document.body.style.background = "#fff";
    setTimeout(() => document.body.style.background = "", 180);
    location.hash = "#hero";
    startAmbientAudio();
  });
}

populateContent();
initLoader();
initReveal();
initEnvelope();
initLightbox();
initTilt();
initMusic();
initConstellation();
initGiftAndAnswers();
initSecret();
initEmotionalMessage();
initFx();

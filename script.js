// ================= EMBEDDED PRESENTATION ASSETS =================
const ASSETS = {
  hero_bg: "assets/hero_bg.jpg",
  logo_jandarma: "assets/logo_jandarma.png",
  logo_trafik: "assets/logo_trafik.png",
  mascot_right: "assets/mascot_right.png",
  mascot_left: "assets/mascot_left.png",
  s2_street: "assets/s2_street.jpg",
  s2_park: "assets/s2_park.jpg",
  s2_full: "assets/s2_full.jpg",
  s3_car: "assets/s3_car.jpg",
  s3_bus: "assets/s3_bus.jpg",
  s3_road: "assets/s3_road.jpg",
  s4_parked: "assets/s4_parked.jpg",
  s4_kids: "assets/s4_kids.jpg",
  s5_blindspot: "assets/s5_blindspot.jpg",
  s6_park: "assets/s6_park.jpg",
  s7_garden_kid: "assets/s7_garden_kid.jpg",
  s8_danger: "assets/s8_danger.jpg",
  s8_safe: "assets/s8_safe.jpg",
  s9_rule1: "assets/s9_rule1.jpg",
  s9_rule2: "assets/s9_rule2.jpg",
  s9_rule3: "assets/s9_rule3.jpg"
};

// ================= GAME DATA (100% FROM PRESENTATION) =================
const MATCH_GAMES = [
  {
    type: "bins",
    badge: "🧩 Eşleştirme 1 / 3",
    title: "Güvenli mi, Tehlikeli mi?",
    hint: "Her resme dokun, sonra Güvenli ya da Tehlikeli kutusuna koy!",
    items: [
      { id: "m1_park",   img: "s2_park",   label: "Çitli Oyun Parkı",        target: "safe",   cropS8: false, explain: "Doğru! Çitli parklarda oynamak çok güvenlidir!" },
      { id: "m1_street", img: "s2_street", label: "Arabaların Olduğu Sokak", target: "danger", cropS8: false, explain: "Doğru! Sokaklar taşıtların yeridir, orada oynamak tehlikelidir!" },
      { id: "m1_safe",   img: "s8_safe",   label: "Parkta Kaydırak",         target: "safe",   cropS8: true,  explain: "Harika! Parkta kaydıraktan kaymak güvenlidir!" },
      { id: "m1_danger", img: "s8_danger", label: "Arabanın Yanında Top",    target: "danger", cropS8: true,  explain: "Aferin! Yollar ve arabaların çevresi tehlikelidir!" }
    ]
  },
  {
    type: "pairs",
    badge: "🧩 Eşleştirme 2 / 3",
    title: "Kim Nerede Olmalı?",
    hint: "Soldaki resmi, sağdaki doğru yer veya kural ile eşleştir!",
    leftTitle: "🖼️ Resimler",
    rightTitle: "📍 Doğru Yer / Kural",
    circleLeft: false,
    pairs: [
      {
        id: "m2_car",
        img: "s3_car",
        leftLabel: "Hızlı Kırmızı Araba",
        rightIcon: "🛣️",
        rightLabel: "Cadde ve Sokak",
        rightSub: "Taşıtların yeri",
        cropS8: false,
        explain: "Harika! Cadde ve sokaklar taşıtların yeridir!"
      },
      {
        id: "m2_slide",
        img: "s8_safe",
        leftLabel: "Kaydıraktan Kayan Çocuk",
        rightIcon: "🛝",
        rightLabel: "Çitli Oyun Parkı",
        rightSub: "Güvenli oyun alanı",
        cropS8: true,
        explain: "Süper! En eğlenceli ve güvenli yerler parklarımızdır!"
      },
      {
        id: "m2_garden",
        img: "s7_garden_kid",
        leftLabel: "Seksek Oynayan Çocuk",
        rightIcon: "🌳",
        rightLabel: "Kapalı Bahçe",
        rightSub: "Araba yok, güvende",
        cropS8: false,
        explain: "Aferin! Okulumuzun ve evimizin kapalı bahçesinde arabalar yoktur!"
      },
      {
        id: "m2_kids",
        img: "s4_kids",
        leftLabel: "Duran Arabanın Yanında Çocuklar",
        rightIcon: "⛔",
        rightLabel: "Uzak Dur!",
        rightSub: "Araba aniden gidebilir",
        cropS8: false,
        explain: "Bravo! Park etmiş arabaların etrafında oynanmaz!"
      }
    ]
  },
  {
    type: "pairs",
    badge: "🧩 Eşleştirme 3 / 3",
    title: "3 Altın Kuralı Eşleştir!",
    hint: "Her dairedeki resmi doğru altın kural ile eşleştir!",
    leftTitle: "⭐ Kural Resimleri",
    rightTitle: "📜 3 Altın Kural",
    circleLeft: true,
    pairs: [
      {
        id: "m3_r1",
        img: "s9_rule1",
        leftLabel: "1. Resim",
        rightIcon: "✅",
        rightLabel: "Sadece parklarda ve bahçelerde oyna!",
        rightSub: "1. Altın Kural",
        cropS8: false,
        explain: "Doğru! 1. Altın Kural: Sadece parklarda ve bahçelerde oyna!"
      },
      {
        id: "m3_r2",
        img: "s9_rule2",
        leftLabel: "2. Resim",
        rightIcon: "🚗",
        rightLabel: "Arabaların etrafından uzak dur!",
        rightSub: "2. Altın Kural",
        cropS8: false,
        explain: "Süper! 2. Altın Kural: Arabaların etrafından uzak dur!"
      },
      {
        id: "m3_r3",
        img: "s9_rule3",
        leftLabel: "3. Resim",
        rightIcon: "🤝",
        rightLabel: "Topun yola kaçarsa asla peşinden koşma, bir büyükten yardım iste!",
        rightSub: "3. Altın Kural",
        cropS8: false,
        explain: "Harikasın! 3. Altın Kural: Topun yola kaçarsa büyükten yardım iste!"
      }
    ]
  }
];

const QUESTIONS = [
  {
    topic: "📍 Oyun Yeri Seçimi",
    question: "Topumuzu aldık! Sence sokakta mı oynamalıyız, yoksa parkta mı?",
    img: "s2_full",
    hideMainImg: true,
    options: [
      { img: "s2_park",   label: "Çitli Parkta",                correct: true,  cropS8: false },
      { img: "s2_street", label: "Arabaların Olduğu Sokakta",   correct: false, cropS8: false }
    ],
    okText: "Aferin! Oyun oynamak için en güvenli yer parklardır!",
    badText: "Hmm, sokakta arabalar var. Tekrar deneyelim!"
  },
  {
    topic: "🛣️ Taşıt Yolu",
    question: "Cadde ve sokaklar kimin yeridir?",
    img: "s3_road",
    options: [
      { emoji: "🚗🚌", label: "Arabaların ve otobüslerin yeridir", correct: true },
      { emoji: "⚽🧸", label: "Çocukların oyun yeridir",            correct: false }
    ],
    okText: "Harika! Cadde ve sokaklar taşıtların yeridir!",
    badText: "Cadde ve sokaklarda araçlar gider. Tekrar seç!"
  },
  {
    topic: "🚌 Trafik Güvenliği",
    question: "Arabalar ve otobüsler sokaklardan nasıl geçer?",
    img: "s3_bus",
    options: [
      { emoji: "💨⚠️", label: "Hızlıca geçer, tehlikelidir", correct: true },
      { emoji: "🛝😊", label: "Bizimle oyun oynar",          correct: false }
    ],
    okText: "Doğru! Arabalar ve otobüsler hızlıca geçer, sokak oyun yerimiz değildir!",
    badText: "Sokaktaki taşıtlar hızlı gider. Tekrar deneyelim!"
  },
  {
    topic: "🅿️ Park Etmiş Arabalar",
    question: "Park etmiş arabaların yanında saklambaç oynamak güvenli midir?",
    img: "s4_kids",
    options: [
      { emoji: "❌", label: "Hayır, güvenli değildir", correct: true },
      { emoji: "✅", label: "Evet, çok güvenlidir",    correct: false }
    ],
    okText: "Çok doğru! Park etmiş arabaların etrafında oynanmaz!",
    badText: "Duran arabaların etrafında oynamak tehlikelidir. Bir daha dene!"
  },
  {
    topic: "🚗 Duran Araç Riski",
    question: "Duran arabaların etrafında neden oynamamalıyız?",
    img: "s4_parked",
    options: [
      { emoji: "🚨", label: "Aniden hareket edebilir",     correct: true },
      { emoji: "🎈", label: "Bize balon verir",            correct: false }
    ],
    okText: "Bravo! Duran arabalar aniden hareket edebilir!",
    badText: "Araba birden çalışıp hareket edebilir. Tekrar seçelim!"
  },
  {
    topic: "🪞 Kör Nokta",
    question: "Arabanın arkasına saklanırsak sürücü aynadan bizi görebilir mi?",
    img: "s5_blindspot",
    options: [
      { emoji: "🙈❌", label: "Hayır, bizi göremez",  correct: true },
      { emoji: "👀✅", label: "Evet, çok net görür",  correct: false }
    ],
    okText: "Harikasın! Arabanın arkasına saklanırsak sürücü aynadan baksa bile bizi göremez!",
    badText: "Arabanın arkası sürücünün göremediği yerdir. Tekrar deneyelim!"
  },
  {
    topic: "🌳 Güvenli Yaya Alanı",
    question: "En eğlenceli ve güvenli oyun yerleri hangileridir?",
    img: "s6_park",
    options: [
      { emoji: "🛝🌳", label: "Çitlerle çevrili parklar ve oyun alanları", correct: true },
      { emoji: "🛣️🚗", label: "Arabaların geçtiği caddeler",               correct: false }
    ],
    okText: "Süper! Parklar, oyun alanları ve çitlerle çevrili bahçeler tam bize göredir!",
    badText: "Caddelerde arabalar var. Güvenli olan yeri seçelim!"
  },
  {
    topic: "🏫 Kapalı Bahçe",
    question: "Okulumuzun veya evimizin kapalı bahçesinde neden güvendeyiz?",
    img: "s7_garden_kid",
    options: [
      { emoji: "🛡️✅", label: "Çünkü içeride arabalar yoktur",    correct: true },
      { emoji: "🚌",   label: "Çünkü otobüsler oradan geçer",     correct: false }
    ],
    okText: "Aferin! Kapalı bahçede arabalar yoktur, doyasıya koşabiliriz!",
    badText: "Kapalı bahçeye arabalar giremez. Tekrar seç!"
  },
  {
    topic: "🧐 Hangisi Güvenli?",
    question: "Sence hangi resimdeki çocuk güvendedir?",
    img: "s8_safe",
    hideMainImg: true,
    options: [
      { img: "s8_danger", label: "Arabanın yanında top kovalayan", correct: false, cropS8: true },
      { img: "s8_safe",   label: "Parkta kaydıraktan kayan",       correct: true,  cropS8: true }
    ],
    okText: "Bravo! Parkta oynamak güvenlidir, yollar ve arabaların çevresi tehlikelidir!",
    badText: "Arabanın yanında top oynamak tehlikeli! Diğer resme bakalım!"
  },
  {
    topic: "⚽ 3. Altın Kural",
    question: "Topun yola kaçarsa ne yapmalısın?",
    img: "s9_rule3",
    options: [
      { emoji: "🤝👩",     label: "Peşinden koşma, bir büyükten yardım iste", correct: true },
      { emoji: "🏃‍♂️🛣️", label: "Hemen yola koşup topu al",                 correct: false }
    ],
    okText: "Harikasın! Topun yola kaçarsa asla peşinden koşma, bir büyükten yardım iste!",
    badText: "Yola asla koşmamalıyız! Bir büyükten yardım istemeliyiz."
  }
];

// ================= STATE =================
let state = {
  mode: "all",
  musicEnabled: true,
  stars: 0,
  matchIndex: 0,
  matchesDone: 0,
  quizIndex: 0,
  quizDone: 0,
  firstTryCount: 0,
  quizHadWrong: false,
  quizAnswered: false,
  selectedLeft: null,
  selectedEl: null,
  matchResolvedCount: 0,
  matchPairColors: 0,
  dragPayload: null
};

// ================= AUDIO: LIGHT FUN BACKGROUND MUSIC & SFX =================
let audioCtx = null;
let musicTimer = null;
let musicStep = 0;

// Cheerful gentle marimba-style children's melody (Hz)
const MELODY_NOTES = [
  // C major playful bounce
  [523.25, 0],   [659.25, 0],   [783.99, 0],   [659.25, 0],
  [587.33, 0],   [659.25, 0],   [523.25, 0],   [0, 0],
  [440.00, 0],   [523.25, 0],   [659.25, 0],   [523.25, 0],
  [587.33, 0],   [493.88, 0],   [392.00, 0],   [0, 0],
  [523.25, 0],   [659.25, 0],   [783.99, 0],   [880.00, 0],
  [783.99, 0],   [659.25, 0],   [587.33, 0],   [0, 0],
  [659.25, 0],   [587.33, 0],   [523.25, 0],   [493.88, 0],
  [523.25, 0],   [0, 0],        [392.00, 0],   [0, 0]
];

const BASS_NOTES = [
  261.63, 0, 0, 0,  196.00, 0, 0, 0,
  220.00, 0, 0, 0,  196.00, 0, 0, 0,
  261.63, 0, 0, 0,  174.61, 0, 0, 0,
  196.00, 0, 0, 0,  261.63, 0, 0, 0
];

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
}

function playTone(freq, start, dur, type = "sine", vol = 0.12) {
  if (!state.musicEnabled || !audioCtx || freq <= 0) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime + start);
  gain.gain.setValueAtTime(0.0008, audioCtx.currentTime + start);
  gain.gain.exponentialRampToValueAtTime(vol, audioCtx.currentTime + start + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + start + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(audioCtx.currentTime + start);
  osc.stop(audioCtx.currentTime + start + dur + 0.03);
}

function startBgMusic() {
  ensureAudio();
  if (!state.musicEnabled || musicTimer) return;
  const stepMs = 285; // gentle playful tempo (~105 BPM eighth notes)
  musicTimer = setInterval(() => {
    if (!state.musicEnabled || !audioCtx || audioCtx.state !== "running") return;
    const idx = musicStep % MELODY_NOTES.length;
    const note = MELODY_NOTES[idx][0];
    const bass = BASS_NOTES[idx];
    if (note > 0) {
      playTone(note, 0, 0.24, "triangle", 0.038);
      playTone(note * 2, 0.01, 0.12, "sine", 0.012);
    }
    if (bass > 0) {
      playTone(bass, 0, 0.55, "sine", 0.032);
    }
    musicStep++;
  }, stepMs);
}

function stopBgMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}

function sfxClick()   { ensureAudio(); playTone(520, 0, 0.08, "triangle", 0.10); }
function sfxCorrect() {
  ensureAudio();
  playTone(523.25, 0.00, 0.14, "triangle", 0.14);
  playTone(659.25, 0.09, 0.14, "triangle", 0.14);
  playTone(783.99, 0.18, 0.24, "triangle", 0.15);
}
function sfxWrong() {
  ensureAudio();
  playTone(255, 0.00, 0.15, "sine", 0.11);
  playTone(200, 0.12, 0.22, "sine", 0.10);
}
function sfxStageWin() {
  ensureAudio();
  [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => playTone(n, i * 0.10, 0.26, "triangle", 0.14));
}
function sfxEndSong() {
  ensureAudio();
  const melody = [
    [523.25, 0.00, 0.16], [659.25, 0.15, 0.16], [783.99, 0.30, 0.16],
    [1046.5, 0.45, 0.34], [783.99, 0.78, 0.15], [1046.5, 0.94, 0.48]
  ];
  melody.forEach(([f, s, d]) => playTone(f, s, d, "triangle", 0.15));
}

// Start music gently on first user interaction anywhere
document.addEventListener("pointerdown", () => {
  if (state.musicEnabled && !musicTimer) {
    startBgMusic();
  }
}, { once: true });

// ================= VISUAL EFFECTS =================
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function spawnStarPop(el) {
  const rect = el ? el.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  ["⭐", "✨", "🌟"].forEach((sym, i) => {
    const span = document.createElement("span");
    span.className = "star-pop";
    span.textContent = sym;
    span.style.left = (cx + (i - 1) * 32) + "px";
    span.style.top = (cy - 10) + "px";
    document.body.appendChild(span);
    setTimeout(() => span.remove(), 980);
  });
}

// Confetti Canvas
const confettiCanvas = document.getElementById("confetti");
const cCtx = confettiCanvas.getContext("2d");
let confettiPieces = [];
let confettiAnim = null;

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeConfetti);
resizeConfetti();

function burstConfetti(count = 75) {
  const colors = ["#facc15", "#22c55e", "#38bdf8", "#f97316", "#ec4899", "#a855f7"];
  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -20 - Math.random() * 140,
      w: 8 + Math.random() * 8,
      h: 10 + Math.random() * 10,
      color: colors[i % colors.length],
      vx: (Math.random() - 0.5) * 5,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.25,
      life: 160 + Math.random() * 80
    });
  }
  if (!confettiAnim) animateConfetti();
}

function animateConfetti() {
  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces = confettiPieces.filter(p => p.life > 0 && p.y < confettiCanvas.height + 40);
  for (const p of confettiPieces) {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vr;
    p.life--;
    cCtx.save();
    cCtx.translate(p.x, p.y);
    cCtx.rotate(p.rot);
    cCtx.fillStyle = p.color;
    cCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    cCtx.restore();
  }
  if (confettiPieces.length > 0) {
    confettiAnim = requestAnimationFrame(animateConfetti);
  } else {
    confettiAnim = null;
  }
}

// ================= UI HELPERS =================
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

function addStars(n, el) {
  state.stars += n;
  document.getElementById("star-count").textContent = state.stars;
  if (el) spawnStarPop(el);
}

function updateProgress() {
  const wrap = document.getElementById("progress-wrap");
  const fill = document.getElementById("progress-fill");
  const lbl = document.getElementById("progress-label");
  if (state.mode === "match") {
    wrap.style.display = "flex";
    const pct = (state.matchesDone / MATCH_GAMES.length) * 100;
    fill.style.width = pct + "%";
    lbl.textContent = `Eşleştirme ${state.matchesDone} / ${MATCH_GAMES.length}`;
  } else if (state.mode === "quiz") {
    wrap.style.display = "flex";
    const pct = (state.quizDone / QUESTIONS.length) * 100;
    fill.style.width = pct + "%";
    lbl.textContent = `Soru ${state.quizDone} / ${QUESTIONS.length}`;
  } else {
    wrap.style.display = "flex";
    const total = MATCH_GAMES.length + QUESTIONS.length;
    const done = state.matchesDone + state.quizDone;
    fill.style.width = (done / total) * 100 + "%";
    lbl.textContent = `İlerleme ${done} / ${total}`;
  }
}

function setFeedback(prefix, isOk, text) {
  const bar = document.getElementById(prefix + "-feedback");
  const emoji = document.getElementById(prefix + "-fb-emoji");
  const msg = document.getElementById(prefix + "-fb-text");
  bar.className = "feedback-bar show " + (isOk ? "ok" : "bad");
  emoji.textContent = isOk ? "🎉" : "💡";
  msg.textContent = text;
}

function hideFeedback(prefix) {
  document.getElementById(prefix + "-feedback").className = "feedback-bar";
}

// ================= INIT STATIC ASSETS =================
function initImages() {
  document.getElementById("top-logo-j").src = ASSETS.logo_jandarma;
  document.getElementById("start-logo-j").src = ASSETS.logo_jandarma;
  document.getElementById("start-logo-t").src = ASSETS.logo_trafik;
  document.getElementById("hero-bg").src = ASSETS.hero_bg;
  document.getElementById("start-mascot").src = ASSETS.mascot_right;
  document.getElementById("match-mascot").src = ASSETS.mascot_right;
  document.getElementById("trans-mascot").src = ASSETS.mascot_left;
  document.getElementById("quiz-mascot").src = ASSETS.mascot_right;
  document.getElementById("end-park-img").src = ASSETS.s6_park;
  document.getElementById("recap-r1").src = ASSETS.s9_rule1;
  document.getElementById("recap-r2").src = ASSETS.s9_rule2;
  document.getElementById("recap-r3").src = ASSETS.s9_rule3;
}

// ================= START / RESET =================
function goHome() {
  sfxClick();
  document.getElementById("progress-wrap").style.display = "none";
  document.getElementById("stage-pill").textContent = "🎮 Ana Menü";
  showScreen("screen-start");
}

function startGame(mode) {
  ensureAudio();
  if (state.musicEnabled) startBgMusic();
  sfxClick();
  state.mode = mode;
  state.stars = 0;
  state.matchIndex = 0;
  state.matchesDone = 0;
  state.quizIndex = 0;
  state.quizDone = 0;
  state.firstTryCount = 0;
  document.getElementById("star-count").textContent = "0";
  updateProgress();
  if (mode === "quiz") {
    loadQuestion(0);
  } else {
    loadMatchGame(0);
  }
}

// ================= MATCHING GAMES =================
function loadMatchGame(idx) {
  state.matchIndex = idx;
  state.selectedLeft = null;
  state.selectedEl = null;
  state.matchResolvedCount = 0;
  state.matchPairColors = 0;
  state.dragPayload = null;
  const g = MATCH_GAMES[idx];

  document.getElementById("stage-pill").textContent = g.badge;
  document.getElementById("match-badge").textContent = g.badge;
  document.getElementById("match-title").textContent = g.title;
  document.getElementById("match-hint").textContent = g.hint;
  document.getElementById("btn-match-next").style.display = "none";
  document.getElementById("match-helper-text").textContent = "Önce bir resme dokun, sonra eşine dokun!";
  hideFeedback("match");

  const totalItems = g.type === "bins" ? g.items.length : g.pairs.length;
  document.getElementById("match-progress-badge").textContent = `0 / ${totalItems} Eşleşti`;

  const body = document.getElementById("match-body");
  body.innerHTML = "";

  if (g.type === "bins") {
    renderBinsGame(body, g);
  } else {
    renderPairsGame(body, g);
  }

  updateProgress();
  showScreen("screen-match");
}

function renderBinsGame(container, g) {
  const bins = document.createElement("div");
  bins.className = "bins-grid";

  const makeBin = (key, cls, titleHtml) => {
    const z = document.createElement("div");
    z.className = `bin-zone ${cls}`;
    z.dataset.bin = key;
    z.innerHTML = `<div class="bin-title">${titleHtml}</div><div class="bin-slots" id="bin-slots-${key}"></div>`;
    z.addEventListener("click", () => tryDropIntoBin(key, z, g));
    z.addEventListener("dragover", e => { e.preventDefault(); z.classList.add("drag-over"); });
    z.addEventListener("dragleave", () => z.classList.remove("drag-over"));
    z.addEventListener("drop", e => {
      e.preventDefault();
      z.classList.remove("drag-over");
      if (state.dragPayload) {
        state.selectedLeft = state.dragPayload.item;
        state.selectedEl = state.dragPayload.el;
        state.dragPayload = null;
        tryDropIntoBin(key, z, g);
      }
    });
    return z;
  };

  bins.appendChild(makeBin("safe", "safe", "🛡️ GÜVENLİ YER"));
  bins.appendChild(makeBin("danger", "danger", "⚠️ TEHLİKELİ YER"));
  container.appendChild(bins);

  const cardsWrap = document.createElement("div");
  cardsWrap.className = "match-cards-grid";
  cardsWrap.style.marginTop = "14px";

  shuffle(g.items).forEach(item => {
    const c = document.createElement("div");
    c.className = "scene-card";
    c.draggable = true;
    c.innerHTML = `
      <div class="scene-img-wrap ${item.cropS8 ? "crop-s8" : ""}">
        <img src="${ASSETS[item.img]}" alt="${item.label}" />
      </div>
      <div class="scene-caption">${item.label}</div>
    `;
    c.addEventListener("click", () => {
      if (c.classList.contains("done")) return;
      sfxClick();
      document.querySelectorAll(".scene-card").forEach(x => x.classList.remove("selected"));
      c.classList.add("selected");
      state.selectedLeft = item;
      state.selectedEl = c;
      document.querySelectorAll(".bin-zone").forEach(b => b.classList.add("await-tap"));
      document.getElementById("match-helper-text").textContent = "Şimdi Güvenli mi, Tehlikeli mi kutusuna dokun!";
    });
    c.addEventListener("dragstart", () => {
      if (c.classList.contains("done")) return;
      state.dragPayload = { item, el: c };
      c.classList.add("selected");
    });
    c.addEventListener("dragend", () => c.classList.remove("selected"));
    cardsWrap.appendChild(c);
  });

  container.appendChild(cardsWrap);
}

function tryDropIntoBin(binKey, binEl, g) {
  if (!state.selectedLeft || !state.selectedEl) {
    sfxClick();
    setFeedback("match", false, "Önce aşağıdaki resimlerden birine dokun!");
    return;
  }
  const item = state.selectedLeft;
  const el = state.selectedEl;

  if (item.target === binKey) {
    sfxCorrect();
    el.classList.remove("selected");
    el.classList.add("done");
    document.querySelectorAll(".bin-zone").forEach(b => b.classList.remove("await-tap"));

    const thumb = document.createElement("div");
    thumb.className = "placed-thumb";
    thumb.innerHTML = `<img src="${ASSETS[item.img]}" alt="" /><span>${item.label}</span>`;
    document.getElementById("bin-slots-" + binKey).appendChild(thumb);

    addStars(1, binEl);
    setFeedback("match", true, item.explain);
    state.selectedLeft = null;
    state.selectedEl = null;
    state.matchResolvedCount++;
    document.getElementById("match-progress-badge").textContent = `${state.matchResolvedCount} / ${g.items.length} Eşleşti`;

    if (state.matchResolvedCount === g.items.length) {
      finishMatchStage();
    }
  } else {
    sfxWrong();
    el.classList.remove("shake");
    void el.offsetWidth;
    el.classList.add("shake");
    setFeedback("match", false, `Tekrar düşünelim! ${item.label} güvenli mi, tehlikeli mi?`);
  }
}

function renderPairsGame(container, g) {
  const board = document.createElement("div");
  board.className = "pairs-board";

  const leftCol = document.createElement("div");
  leftCol.className = "pairs-col";
  leftCol.innerHTML = `<div class="col-heading">${g.leftTitle}</div>`;

  const rightCol = document.createElement("div");
  rightCol.className = "pairs-col";
  rightCol.innerHTML = `<div class="col-heading">${g.rightTitle}</div>`;

  shuffle(g.pairs).forEach(pair => {
    const l = document.createElement("div");
    l.className = "pair-left";
    l.draggable = true;
    l.dataset.id = pair.id;
    l.innerHTML = `
      <div class="pair-thumb ${g.circleLeft ? "circle" : ""} ${pair.cropS8 ? "crop-s8" : ""}">
        <img src="${ASSETS[pair.img]}" alt="${pair.leftLabel}" />
      </div>
      <div class="pair-label">${pair.leftLabel}</div>
      <div class="pair-badge">?</div>
    `;
    l.addEventListener("click", () => {
      if (l.classList.contains("matched")) return;
      sfxClick();
      document.querySelectorAll(".pair-left").forEach(x => x.classList.remove("selected"));
      l.classList.add("selected");
      state.selectedLeft = pair;
      state.selectedEl = l;
      document.getElementById("match-helper-text").textContent = "Şimdi sağdaki doğru kartı seç!";
    });
    l.addEventListener("dragstart", () => {
      if (l.classList.contains("matched")) return;
      state.dragPayload = { item: pair, el: l };
      l.classList.add("selected");
    });
    l.addEventListener("dragend", () => l.classList.remove("selected"));
    leftCol.appendChild(l);
  });

  shuffle(g.pairs).forEach(pair => {
    const r = document.createElement("div");
    r.className = "pair-right";
    r.dataset.id = pair.id;
    r.innerHTML = `
      <div class="pair-icon">${pair.rightIcon}</div>
      <div class="pair-label">${pair.rightLabel}<span class="pair-sub">${pair.rightSub}</span></div>
      <div class="pair-badge">?</div>
    `;
    r.addEventListener("click", () => {
      if (r.classList.contains("matched")) return;
      tryMatchPair(pair.id, r, g);
    });
    r.addEventListener("dragover", e => { e.preventDefault(); if (!r.classList.contains("matched")) r.classList.add("drag-over"); });
    r.addEventListener("dragleave", () => r.classList.remove("drag-over"));
    r.addEventListener("drop", e => {
      e.preventDefault();
      r.classList.remove("drag-over");
      if (r.classList.contains("matched")) return;
      if (state.dragPayload) {
        state.selectedLeft = state.dragPayload.item;
        state.selectedEl = state.dragPayload.el;
        state.dragPayload = null;
        tryMatchPair(pair.id, r, g);
      }
    });
    rightCol.appendChild(r);
  });

  board.appendChild(leftCol);
  board.appendChild(rightCol);
  container.appendChild(board);
}

function tryMatchPair(rightId, rightEl, g) {
  if (!state.selectedLeft || !state.selectedEl) {
    sfxClick();
    setFeedback("match", false, "Önce soldaki resimlerden birine dokun!");
    return;
  }
  const leftPair = state.selectedLeft;
  const leftEl = state.selectedEl;

  if (leftPair.id === rightId) {
    sfxCorrect();
    const colorCls = "pair-color-" + (state.matchPairColors % 4);
    state.matchPairColors++;
    leftEl.classList.remove("selected");
    leftEl.classList.add("matched", colorCls);
    rightEl.classList.add("matched", colorCls);
    leftEl.querySelector(".pair-badge").textContent = "✓";
    rightEl.querySelector(".pair-badge").textContent = "✓";

    addStars(1, rightEl);
    setFeedback("match", true, leftPair.explain);
    state.selectedLeft = null;
    state.selectedEl = null;
    state.matchResolvedCount++;
    document.getElementById("match-progress-badge").textContent = `${state.matchResolvedCount} / ${g.pairs.length} Eşleşti`;

    if (state.matchResolvedCount === g.pairs.length) {
      finishMatchStage();
    }
  } else {
    sfxWrong();
    rightEl.classList.remove("shake");
    void rightEl.offsetWidth;
    rightEl.classList.add("shake");
    setFeedback("match", false, "Bu eş değil gibi görünüyor. Bir daha deneyelim!");
  }
}

function finishMatchStage() {
  state.matchesDone = Math.max(state.matchesDone, state.matchIndex + 1);
  updateProgress();
  sfxStageWin();
  burstConfetti(48);

  const btnNext = document.getElementById("btn-match-next");
  if (state.matchIndex < MATCH_GAMES.length - 1) {
    btnNext.textContent = "Sonraki Eşleştirme ➜";
  } else if (state.mode === "match") {
    btnNext.textContent = "Sonucu Gör ➜";
  } else {
    btnNext.textContent = "❓ 10 Soruya Geç ➜";
  }
  btnNext.style.display = "inline-flex";
  document.getElementById("match-helper-text").textContent = "Harikasın! Hepsini doğru eşleştirdin!";
}

function onMatchNext() {
  sfxClick();
  if (state.matchIndex < MATCH_GAMES.length - 1) {
    loadMatchGame(state.matchIndex + 1);
  } else if (state.mode === "match") {
    showEndScreen();
  } else {
    showScreen("screen-transition");
    document.getElementById("stage-pill").textContent = "🎉 Bölüm Geçişi";
    burstConfetti(60);
  }
}

// ================= QUIZ (10 QUESTIONS) =================
function loadQuestion(idx) {
  state.quizIndex = idx;
  state.quizHadWrong = false;
  state.quizAnswered = false;
  const q = QUESTIONS[idx];

  document.getElementById("stage-pill").textContent = `❓ Soru ${idx + 1} / ${QUESTIONS.length}`;
  document.getElementById("quiz-badge").textContent = `❓ Soru ${idx + 1} / ${QUESTIONS.length}`;
  document.getElementById("quiz-topic").textContent = q.topic;
  document.getElementById("quiz-question").textContent = q.question;
  document.getElementById("btn-quiz-next").style.display = "none";
  document.getElementById("quiz-helper-text").textContent = "Doğru cevaba dokun!";
  hideFeedback("quiz");

  const visual = document.getElementById("quiz-visual");
  if (q.hideMainImg) {
    visual.style.display = "none";
  } else {
    visual.style.display = "block";
    document.getElementById("quiz-img").src = ASSETS[q.img];
  }

  const optsWrap = document.getElementById("quiz-options");
  optsWrap.innerHTML = "";

  shuffle(q.options).forEach(opt => {
    const b = document.createElement("button");
    b.className = "option-btn";
    if (opt.img) {
      b.innerHTML = `
        <div class="opt-img ${opt.cropS8 ? "crop-s8" : ""}">
          <img src="${ASSETS[opt.img]}" alt="${opt.label}" />
        </div>
        <span>${opt.label}</span>
      `;
    } else {
      b.innerHTML = `<span class="opt-emoji">${opt.emoji}</span><span>${opt.label}</span>`;
    }
    b.addEventListener("click", () => handleQuizAnswer(b, opt, q));
    optsWrap.appendChild(b);
  });

  updateProgress();
  showScreen("screen-quiz");
}

function handleQuizAnswer(btn, opt, q) {
  if (state.quizAnswered) return;
  if (opt.correct) {
    state.quizAnswered = true;
    sfxCorrect();
    btn.classList.add("correct");
    document.querySelectorAll(".option-btn").forEach(x => x.disabled = true);

    if (!state.quizHadWrong) {
      state.firstTryCount++;
      addStars(2, btn);
    } else {
      addStars(1, btn);
    }

    state.quizDone = state.quizIndex + 1;
    updateProgress();
    setFeedback("quiz", true, q.okText);
    burstConfetti(32);

    const nextBtn = document.getElementById("btn-quiz-next");
    nextBtn.textContent = (state.quizIndex < QUESTIONS.length - 1) ? "Sonraki Soru ➜" : "Sonucu Gör ➜";
    nextBtn.style.display = "inline-flex";
    document.getElementById("quiz-helper-text").textContent = "Harika bildin! Devam edebilirsin.";
  } else {
    state.quizHadWrong = true;
    sfxWrong();
    btn.classList.add("wrong", "shake");
    btn.disabled = true;
    setFeedback("quiz", false, q.badText);
  }
}

function onQuizNext() {
  sfxClick();
  if (state.quizIndex < QUESTIONS.length - 1) {
    loadQuestion(state.quizIndex + 1);
  } else {
    showEndScreen();
  }
}

// ================= END SCREEN (NO CERTIFICATE) =================
function showEndScreen() {
  document.getElementById("stage-pill").textContent = "🎉 Oyun Bitti!";
  document.getElementById("end-stars").textContent = state.stars;
  document.getElementById("end-matches").textContent = `${state.matchesDone} / ${MATCH_GAMES.length}`;
  document.getElementById("end-quiz").textContent = `${state.quizDone} / ${QUESTIONS.length}`;
  document.getElementById("end-first").textContent = `${state.firstTryCount} / ${QUESTIONS.length}`;
  showScreen("screen-end");
  sfxEndSong();
  burstConfetti(100);
}

// ================= EVENT BINDINGS =================
initImages();

document.getElementById("btn-start-all").addEventListener("click", () => startGame("all"));
document.getElementById("btn-start-match").addEventListener("click", () => startGame("match"));
document.getElementById("btn-start-quiz").addEventListener("click", () => startGame("quiz"));
document.getElementById("btn-go-quiz").addEventListener("click", () => { sfxClick(); loadQuestion(0); });
document.getElementById("btn-match-next").addEventListener("click", onMatchNext);
document.getElementById("btn-quiz-next").addEventListener("click", onQuizNext);
document.getElementById("btn-replay").addEventListener("click", () => startGame(state.mode));
document.getElementById("btn-end-home").addEventListener("click", goHome);
document.getElementById("btn-home").addEventListener("click", goHome);

document.getElementById("btn-music").addEventListener("click", (e) => {
  ensureAudio();
  state.musicEnabled = !state.musicEnabled;
  const b = e.currentTarget;
  if (state.musicEnabled) {
    b.innerHTML = '🎵 <span class="music-label" style="font-size:0.86rem;">Müzik Açık</span>';
    b.classList.remove("muted");
    b.classList.add("music-on");
    sfxClick();
    startBgMusic();
  } else {
    b.innerHTML = '🔇 <span class="music-label" style="font-size:0.86rem;">Müzik Kapalı</span>';
    b.classList.remove("music-on");
    b.classList.add("muted");
    stopBgMusic();
  }
});

goHome();

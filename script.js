/* ════════════════════════════════════════════
   💖 DOSTI KI DUNIYA – script.js
   Complete Interactive Logic
════════════════════════════════════════════ */

'use strict';

/* ── STATE ── */
const APP = {
  name: '',
  points: 0,
  badges: [],
  heartsCount: 0,
  unlockedCount: 1,
  lang: 'en',
  quizScore: 0,
  quizIndex: 0,
  galleryIndex: 0,
  tourStep: 0,
  countdownDate: null,
  confettiAnim: null,
  chatHistory: [],
};

/* ── DATA ── */
const GALLERY_DATA = [
  { emoji: '🌸', caption: 'The day we first met — something clicked instantly!' },
  { emoji: '🎂', caption: 'Your birthday celebration — unforgettable night!' },
  { emoji: '🌊', caption: 'That spontaneous trip to the lake we still talk about.' },
  { emoji: '🍕', caption: 'Late night pizza sessions — our tradition forever.' },
  { emoji: '📚', caption: 'Studying together — half work, half laughter.' },
  { emoji: '🎭', caption: 'The drama festival where you totally nailed it!' },
  { emoji: '🌙', caption: 'Midnight chats on the terrace under the stars.' },
  { emoji: '🤝', caption: 'The promise we made — still keeping it strong.' },
];

const TIMELINE_DATA = [
  { year: '2019', icon: '🌱', title: 'The Beginning', desc: 'We crossed paths for the very first time. Neither of us knew it would change everything.' },
  { year: '2020', icon: '📞', title: 'Long Calls & Late Nights', desc: 'Hours-long calls became our therapy. Every secret found a safe home.' },
  { year: '2021', icon: '🎉', title: 'Adventures Begin', desc: 'Our first trip together — chaotic, beautiful, and absolutely us.' },
  { year: '2022', icon: '💪', title: 'Through The Tough Times', desc: 'Life got hard, but we held each other up. True friendship showed its face.' },
  { year: '2023', icon: '✨', title: 'Growing Together', desc: 'Watching each other bloom — celebrating every win, big and small.' },
  { year: '2024', icon: '💖', title: 'Unbreakable Bond', desc: 'Some friendships fade. Ours only grew stronger with every sunrise.' },
];

const QUIZ_DATA = [
  { q: 'What is the most important thing in a true friendship?', opts: ['Trust & Loyalty', 'Money & Gifts', 'Physical Looks', 'Social Status'], ans: 0, exp: 'Absolutely! Trust is the foundation of every true friendship 💞' },
  { q: 'A good friend is someone who…', opts: ['Agrees with everything you say', 'Supports you AND tells you hard truths', 'Is always available online', 'Has many followers'], ans: 1, exp: 'True friends care enough to be honest, not just agreeable! 🌟' },
  { q: 'What makes a friendship "best friend" level?', opts: ['How long you have known them', 'Shared secrets only', 'Deep understanding & unconditional support', 'Living nearby'], ans: 2, exp: 'Deep understanding transcends time and distance 💝' },
  { q: 'How do you show love to a friend who is sad?', opts: ['Tell them to cheer up', 'Just listen and be present', 'Change the subject', 'Send a meme'], ans: 1, exp: 'Presence and listening are the greatest gifts you can give 🤗' },
  { q: 'Friendship Day is celebrated on which day globally?', opts: ['July 30', 'August 5', 'First Sunday of August', 'December 25'], ans: 2, exp: 'The first Sunday of August is International Friendship Day! 🎉' },
];

const TRUTH_LIST = [
  'What is the most embarrassing thing you have ever done in front of a friend?',
  'Have you ever kept a secret from me? Will you share it now? 👀',
  'What was your first impression of me?',
  'Describe our friendship in exactly three words.',
  'What moment with me made you laugh the hardest ever?',
  'What is the most honest thing you have ever said to a friend?',
  'Would you take a bullet for your best friend? Why or why not?',
  'What is one thing you wish you could change about yourself?',
];

const DARE_LIST = [
  'Send "you are the most amazing person alive" to the last person you texted. 😂',
  'Do a 30-second happy dance right now! Record it if you dare!',
  'Write a three-line poem about our friendship and read it aloud. 📜',
  'Change your WhatsApp status to "My best friend is cooler than yours" for 1 hour.',
  'Call someone and sing "Happy Friendship Day" to them right now!',
  'Draw a portrait of us in under 60 seconds — and share it! 🎨',
  'Send me an emoji that describes how you feel about me right now. No text!',
  'Do your best impression of me. Yes, right now! 🎭',
];

const QUOTES_DATA = [
  { text: 'A real friend is one who walks in when the rest of the world walks out.', author: '— Walter Winchell' },
  { text: 'Friendship is born at that moment when one person says to another: "What! You too? I thought I was the only one."', author: '— C.S. Lewis' },
  { text: 'In the sweetness of friendship let there be laughter, and sharing of pleasures.', author: '— Khalil Gibran' },
  { text: 'True friendship comes when the silence between two people is comfortable.', author: '— David Tyson' },
  { text: 'Friends are the family you choose.', author: '— Jess C. Scott' },
  { text: 'A good friend knows all your stories. A best friend helped you write them.', author: '— Unknown' },
  { text: 'Dosti ek woh rishta hai jisme na koi bandhan hota hai, na koi bojh — sirf pyaar aur yakeen.', author: '— Anmol Vachan 🇮🇳' },
  { text: 'Sach ki dost woh hoti hai jo aapke aansu dekhkar seedha sawaal karti hai — kya hua?', author: '— Dil Ki Baat' },
];

const GIFTS_DATA = [
  { emoji: '🌹', title: 'A Virtual Rose', msg: 'For you — a rose that never wilts, just like our friendship. 🌹' },
  { emoji: '⭐', title: 'A Wishing Star', msg: 'I found this star and named it after you. Make a wish! ⭐✨' },
  { emoji: '🎵', title: 'Our Song', msg: 'Every time this melody plays, I think of us — laughing, crying, and being us. 🎵💞' },
  { emoji: '🌍', title: 'The World', msg: 'If I could give you the world, I would. Until then — here it is, symbolically. 🌍❤️' },
];

const CHAT_RESPONSES = {
  hello: ['Hi there, sunshine! 🌟 How are you feeling today?', 'Hey bestie! I am so happy to see you here! 💖', 'Namaste! Welcome to our friendship space! 🙏✨'],
  love: ['Love is the greatest superpower. And you radiate it! 💕', 'Dil se dil ka rishta — the strongest connection in the universe 💖', 'Aww, your heart is made of gold 🌟'],
  sad: ['Hey, I am right here with you. You are NOT alone. 🤗', 'Even the darkest nights end, and you will shine again. Promise 💫', 'Want to talk about it? I am all ears and zero judgment. 💝'],
  friend: ['A true friend is life\'s greatest blessing — and you are blessed! 🌺', 'Friendship makes every burden lighter and every joy sweeter 🎉', 'Jo dost milte hain, unhe bhagwan khud bhejtaa hai 🙏'],
  miss: ['Someone misses you too — more than you know! 💌', 'Distance is just a number when the heart is connected 🌐💕', 'Missing someone means they made an impact — you are truly loved 💖'],
  thank: ['You deserve all the gratitude in the world! 🌸', 'Shukriya tumhara — for being exactly who you are 💫', 'Thank YOU for being here and sharing this moment with me 🙏'],
  default: [
    'That is a beautiful thought! Tell me more 🌸',
    'You always say the most meaningful things 💬',
    'I feel so connected when we talk like this 💞',
    'Yeh conversation meri zindagi ka sunehri waqt hai ✨',
    'Mujhe bahut khushi hoti hai jab tum se baat hoti hai! 😊',
    'Every word you say means the world to me 💝',
    'Aap bahut khaas ho mere liye 🌺',
    'Our friendship is truly one for the books! 📖💕',
  ]
};

const SECRET_MESSAGES = [
  `Jab bhi zindagi mushkil lagne lage, yaad rakhna — maine ek raaz chhupa ke rakha hai tumhare liye…

The truth is: the day I met you, something inside me recognized you as someone special. Not just a friend, but a soul that was meant to be in my life.

Tumhare bina yeh duniya adhoori lagti hai. Har teri hansi meri sabse favorite aawaz hai.

You are my safe place, my happy place, and my favourite person.

– With all my heart 💌`,
  `Here is something I have never said out loud:

You make ordinary days extraordinary. The way you laugh at my terrible jokes, the way you understand without me saying anything — it is a superpower.

Koi nahi samjha mujhe waise jaise tumne samjha.

This friendship? It is the best thing that ever happened to me. I hope it never changes. 💖`,
];

const MOOD_DATA = {
  happy: { msg: 'Your happiness is contagious! Keep spreading that sunshine ☀️', bg: 'radial-gradient(circle, #ffb703, #fb8500)' },
  love: { msg: 'Your heart is overflowing — and it is beautiful! 💕', bg: 'radial-gradient(circle, #ff4d6d, #c9184a)' },
  nostalgic: { msg: 'Some memories are forever. Let them warm your heart 🥹', bg: 'radial-gradient(circle, #8338ec, #3a0ca3)' },
  playful: { msg: 'Let\'s play and laugh until our bellies hurt! 😜', bg: 'radial-gradient(circle, #06d6a0, #118ab2)' },
  calm: { msg: 'Serenity is a superpower. You\'ve mastered it 😌', bg: 'radial-gradient(circle, #023e8a, #0096c7)' },
  excited: { msg: 'Your excitement is electric — the world can feel it! 🤩', bg: 'radial-gradient(circle, #ffd166, #ef476f)' },
};

const TOUR_STEPS = [
  { target: 'dashboard', title: '🏠 Dashboard', text: 'This is your personal command center! Set your mood, track your progress, and see how our friendship grows.', emoji: '🏠' },
  { target: 'mood', title: '💭 Mood Selector', text: 'Tell me how you are feeling today — it changes the vibe of the whole experience!', emoji: '💭' },
  { target: 'meter', title: '💞 Friendship Meter', text: 'Slide the meter to show how strong our bond is. Be honest!', emoji: '💞' },
  { target: 'countdown', title: '⏳ Countdown Timer', text: 'Set a date to count down to — a birthday, anniversary, or anything special!', emoji: '⏳' },
  { target: 'gallery', title: '📸 Memory Gallery', text: 'Click any photo to open a full lightbox view of our memories!', emoji: '📸' },
  { target: 'timeline', title: '📅 Story Timeline', text: 'Every year of our friendship captured in a beautiful timeline!', emoji: '📅' },
  { target: 'funzone', title: '🎮 Fun Zone', text: 'Take a quiz, play truth-or-dare, and discover new friendship quotes!', emoji: '🎮' },
  { target: 'gifts', title: '🎁 Surprise Gifts', text: 'Click each gift box to reveal a special surprise inside!', emoji: '🎁' },
  { target: 'secret', title: '🔒 Secret Message', text: 'There is a private message waiting just for you — tap to reveal it!', emoji: '🔒' },
  { target: 'chatbot', title: '🤖 Dosti AI', text: 'Chat with your virtual friendship companion. Try saying "hello" or "I miss you"!', emoji: '🤖' },
  { target: 'feedback', title: '💌 Feedback', text: 'Leave your love and personal message here. It will be saved forever!', emoji: '💌' },
  { target: 'howto', title: '📖 How To Use', text: 'Step-by-step guide to getting the most from this experience!', emoji: '📖' },
];

const SURPRISE_MESSAGES = [
  '🌟 Fun Fact: You are 1 in 8 billion — and you are my favorite 1! 💖',
  '🎲 Random: The average person has only 1-2 true best friends in a lifetime. You are mine!',
  '💡 Did you know? Genuine laughter between friends releases oxytocin — literally the love hormone!',
  '🌸 Surprise! Research shows people with close friends live 15% longer. I\'m adding years to your life! 😄',
  '✨ Plot twist: The best friendships are the ones where you can be 100% weird and still loved.',
  '🎵 Imagine a song that captures every moment of our friendship... that would be the greatest hit ever made.',
];

/* ══════════════════════════════════════════
   🎆 PARTICLE CANVAS BACKGROUND
══════════════════════════════════════════ */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  const ctx = canvas.getContext('2d');
  const particles = [];
  const count = window.innerWidth < 600 ? 40 : 80;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.2,
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const theme = document.documentElement.getAttribute('data-theme');
    const baseColor = theme === 'light' ? '180,80,200' : '255,200,255';
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${baseColor},${p.alpha})`;
      ctx.fill();
      p.x += p.dx; p.y += p.dy;
      if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
    });
    requestAnimationFrame(draw);
  }
  draw();
}

/* ══════════════════════════════════════════
   🔐 PASSWORD SCREEN
══════════════════════════════════════════ */
function initPassword() {
  const btn = document.getElementById('passwordBtn');
  const input = document.getElementById('passwordInput');
  const err = document.getElementById('passwordError');
  const FUNNY_ERRORS = [
    '❌ Nahi ji! Yeh toh galat hai... soch ke dekho 🤔',
    '😂 Haha nice try! But you need to FEEL it, not just type it!',
    '🙈 Arey yaar... yeh password nahi hai. Hint: dil se socho!',
    '🚫 Access Denied! Tu mera sachcha dost nahi lagta 😜',
    '💔 Itna bhi yaad nahi? Kaisi dosti hai yeh!',
  ];
  let errorCount = 0;

  function tryUnlock() {
    const val = input.value.trim().toLowerCase();
    if (val === 'friendship' || val === 'dosti') {
      document.getElementById('passwordScreen').style.display = 'none';
      loadNameScreen();
    } else {
      err.textContent = FUNNY_ERRORS[errorCount % FUNNY_ERRORS.length];
      err.style.display = 'block';
      input.value = '';
      input.classList.add('error-flash');
      setTimeout(() => input.classList.remove('error-flash'), 400);
      errorCount++;
      // Easter egg after 5 wrong tries
      if (errorCount >= 5) {
        err.textContent += ' 🥚 (Psst... try "friendship" — that\'s the hint!)';
      }
    }
  }

  btn.addEventListener('click', tryUnlock);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') tryUnlock(); });
}

/* ══════════════════════════════════════════
   👤 NAME SCREEN
══════════════════════════════════════════ */
function loadNameScreen() {
  const saved = localStorage.getItem('dosti_name');
  if (saved) {
    APP.name = saved;
    launchApp();
    return;
  }
  document.getElementById('nameScreen').style.display = 'flex';
  const btn = document.getElementById('nameBtn');
  const input = document.getElementById('nameInput');

  function proceed() {
    const name = input.value.trim();
    if (!name) { input.focus(); return; }
    APP.name = name;
    localStorage.setItem('dosti_name', name);
    document.getElementById('nameScreen').style.display = 'none';
    launchApp();
  }
  btn.addEventListener('click', proceed);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') proceed(); });
}

/* ══════════════════════════════════════════
   🚀 LAUNCH APP
══════════════════════════════════════════ */
function launchApp() {
  const app = document.getElementById('mainApp');
  app.style.display = 'block';
  app.style.opacity = '0';
  requestAnimationFrame(() => {
    app.style.transition = 'opacity 0.8s ease';
    app.style.opacity = '1';
  });

  // Restore state
  APP.points = parseInt(localStorage.getItem('dosti_points') || '0');
  APP.badges = JSON.parse(localStorage.getItem('dosti_badges') || '[]');
  APP.heartsCount = parseInt(localStorage.getItem('dosti_hearts') || '0');
  APP.unlockedCount = parseInt(localStorage.getItem('dosti_unlocked') || '1');

  updateStats();
  setWelcomeTexts();
  initClock();
  initMoodSelector();
  initFriendshipMeter();
  initCountdown();
  initGallery();
  initTimeline();
  initQuiz();
  initTruthDare();
  initQuotes();
  initGifts();
  initSecretMessage();
  initCertificate();
  initChatbot();
  initFeedback();
  initShare();
  initTheme();
  initColorSwitcher();
  initProgress();
  initRevealAnimations();
  initHeartBtn();
  initConfetti();
  initSurpriseBtn();
  initFireworks();
  initFinalSection();
  loadFeedbackWall();
  initFooter();
  initEasterEgg();
  initVoiceCommand();
  initSwipeGestures();
  initLangToggle();

  // Show welcome modal
  setTimeout(() => {
    const modal = new bootstrap.Modal(document.getElementById('welcomeModal'));
    modal.show();
    document.getElementById('welcomeModalTitle').textContent = `Welcome, ${APP.name}! 🎊`;
    document.getElementById('welcomeModalText').textContent =
      `This is a special journey created just for you, ${APP.name}. Would you like a guided tour of all the magic inside?`;
    document.getElementById('startTourBtn').addEventListener('click', () => {
      modal.hide();
      startTour();
    });
    // Close modal → give points
    document.getElementById('welcomeModal').addEventListener('hidden.bs.modal', () => {
      addPoints(10, 'Entered the friendship world!');
    });
  }, 600);
}

/* ══════════════════════════════════════════
   💬 TEXT & CLOCK
══════════════════════════════════════════ */
function setWelcomeTexts() {
  document.getElementById('welcomeHeroText').textContent = `Welcome, ${APP.name} ❤️`;
  document.getElementById('finalMessage').textContent = `Thank you, ${APP.name} — you are my Best Friend 💖`;
  document.getElementById('finalSubtext').textContent =
    `This entire experience was created with love, just for you. Every pixel, every animation, every word — from my heart to yours.`;
}

function initClock() {
  function tick() {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const dateStr = now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    const clockHero = document.getElementById('liveClockHero');
    const clockNav = document.getElementById('liveClockNav');
    if (clockHero) clockHero.textContent = `${dateStr} · ${timeStr}`;
    if (clockNav) clockNav.textContent = timeStr;

    const hour = now.getHours();
    let greeting = '';
    if (hour < 5)  greeting = `🌙 Good Night, ${APP.name}! Sweet dreams ahead… 💫`;
    else if (hour < 12) greeting = `🌅 Good Morning, ${APP.name}! A beautiful day awaits! ☀️`;
    else if (hour < 17) greeting = `🌞 Good Afternoon, ${APP.name}! Keep shining bright! 🌟`;
    else if (hour < 20) greeting = `🌆 Good Evening, ${APP.name}! Hope your day was wonderful! 🌸`;
    else greeting = `🌃 Good Night, ${APP.name}! The stars are watching over you 🌙`;
    const g = document.getElementById('timeGreeting');
    if (g) g.textContent = greeting;
  }
  tick();
  setInterval(tick, 1000);
}

/* ══════════════════════════════════════════
   💭 MOOD SELECTOR
══════════════════════════════════════════ */
function initMoodSelector() {
  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mood = btn.dataset.mood;
      const data = MOOD_DATA[mood];
      document.getElementById('moodMessage').textContent = data.msg;
      document.getElementById('moodBg').style.background = data.bg;
      addPoints(5, `Mood set to ${mood}!`);
    });
  });
}

/* ══════════════════════════════════════════
   💞 FRIENDSHIP METER
══════════════════════════════════════════ */
function initFriendshipMeter() {
  const slider = document.getElementById('friendshipMeter');
  const label = document.getElementById('meterLabel');
  function update() {
    const v = parseInt(slider.value);
    let lvl;
    if (v < 20) lvl = 'Just Getting Started 🤝';
    else if (v < 40) lvl = 'Growing Friends 🌱';
    else if (v < 60) lvl = 'Good Friends 😊';
    else if (v < 80) lvl = 'Close Friends 💫';
    else if (v < 95) lvl = 'Best Friends 💖';
    else lvl = 'Soul Mates 💫';
    label.textContent = `${lvl} (${v}%)`;
    slider.style.background = `linear-gradient(90deg, var(--primary) 0%, var(--gold) ${v}%, var(--glass-border) ${v}%)`;
  }
  slider.addEventListener('input', () => { update(); addPoints(2, 'Adjusted friendship meter!'); });
  update();
}

/* ══════════════════════════════════════════
   ⏳ COUNTDOWN
══════════════════════════════════════════ */
function initCountdown() {
  const savedDate = localStorage.getItem('dosti_countdown');
  if (savedDate) {
    APP.countdownDate = new Date(savedDate);
    document.getElementById('countdownDate').value = savedDate;
    startCountdownTick();
  }

  document.getElementById('setCountdownBtn').addEventListener('click', () => {
    const val = document.getElementById('countdownDate').value;
    if (!val) return;
    APP.countdownDate = new Date(val);
    localStorage.setItem('dosti_countdown', val);
    startCountdownTick();
    addPoints(10, 'Set a special countdown!');
    showBadge('⏰', 'Time Keeper — Set your first countdown!');
  });
}

function startCountdownTick() {
  function tick() {
    if (!APP.countdownDate) return;
    const diff = APP.countdownDate - new Date();
    if (diff <= 0) {
      document.getElementById('countdownLabel').textContent = '🎉 The day has arrived!';
      ['cdDays','cdHours','cdMins','cdSecs'].forEach(id => document.getElementById(id).textContent = '00');
      return;
    }
    const d = Math.floor(diff / (1000*60*60*24));
    const h = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
    const m = Math.floor((diff % (1000*60*60)) / (1000*60));
    const s = Math.floor((diff % (1000*60)) / 1000);
    document.getElementById('cdDays').textContent = String(d).padStart(2,'0');
    document.getElementById('cdHours').textContent = String(h).padStart(2,'0');
    document.getElementById('cdMins').textContent = String(m).padStart(2,'0');
    document.getElementById('cdSecs').textContent = String(s).padStart(2,'0');
    const label = document.getElementById('countdownLabel');
    if (label) label.textContent = `Until ${APP.countdownDate.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}`;
  }
  tick();
  setInterval(tick, 1000);
}

/* ══════════════════════════════════════════
   🖼️ GALLERY
══════════════════════════════════════════ */
function initGallery() {
  const grid = document.getElementById('galleryGrid');
  GALLERY_DATA.forEach((item, i) => {
    const col = document.createElement('div');
    col.className = 'col-6 col-md-4 col-lg-3 reveal-section';
    col.style.animationDelay = `${i * 0.08}s`;
    col.innerHTML = `
      <div class="gallery-item" data-index="${i}">
        <span>${item.emoji}</span>
        <div class="gallery-overlay">
          <span class="gallery-caption">${item.caption.substring(0,40)}…</span>
        </div>
      </div>`;
    col.querySelector('.gallery-item').addEventListener('click', () => openLightbox(i));
    grid.appendChild(col);
  });
  addPoints(5, 'Visited the gallery!');

  // Lightbox controls
  document.getElementById('lightboxClose').addEventListener('click', () => {
    document.getElementById('lightbox').style.display = 'none';
  });
  document.getElementById('lightboxPrev').addEventListener('click', () => {
    APP.galleryIndex = (APP.galleryIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length;
    updateLightbox();
  });
  document.getElementById('lightboxNext').addEventListener('click', () => {
    APP.galleryIndex = (APP.galleryIndex + 1) % GALLERY_DATA.length;
    updateLightbox();
  });
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === document.getElementById('lightbox')) document.getElementById('lightbox').style.display = 'none';
  });
}

function openLightbox(index) {
  APP.galleryIndex = index;
  updateLightbox();
  document.getElementById('lightbox').style.display = 'flex';
  addPoints(3, 'Opened a memory!');
}

function updateLightbox() {
  const item = GALLERY_DATA[APP.galleryIndex];
  document.getElementById('lightboxEmoji').textContent = item.emoji;
  document.getElementById('lightboxCaption').textContent = `"${item.caption}"`;
}

/* ══════════════════════════════════════════
   📅 TIMELINE
══════════════════════════════════════════ */
function initTimeline() {
  const container = document.getElementById('timelineContainer');
  TIMELINE_DATA.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'timeline-item reveal-section';
    div.style.animationDelay = `${i * 0.12}s`;
    div.innerHTML = `
      <div class="timeline-dot">${item.icon}</div>
      <div class="timeline-content">
        <div class="timeline-year">${item.year}</div>
        <div class="timeline-title">${item.title}</div>
        <div class="timeline-desc">${item.desc}</div>
      </div>`;
    container.appendChild(div);
  });
}

/* ══════════════════════════════════════════
   🧠 QUIZ
══════════════════════════════════════════ */
function initQuiz() {
  renderQuiz();
  document.getElementById('nextQuizBtn').addEventListener('click', () => {
    APP.quizIndex++;
    if (APP.quizIndex >= QUIZ_DATA.length) {
      document.getElementById('quizContainer').innerHTML = `
        <div class="text-center py-3">
          <div style="font-size:3rem;">🎊</div>
          <h4 style="color:var(--gold);">Quiz Complete!</h4>
          <p style="color:var(--text-muted);">Final Score: ${APP.quizScore}/${QUIZ_DATA.length * 10} points</p>
          <button class="btn-glow-sm mt-2" id="restartQuiz">Play Again 🔄</button>
        </div>`;
      document.getElementById('restartQuiz').addEventListener('click', () => {
        APP.quizIndex = 0;
        APP.quizScore = 0;
        document.getElementById('quizScore').textContent = 'Score: 0';
        initQuiz();
      });
      addPoints(30, 'Completed the friendship quiz!');
      showBadge('🧠', 'Quiz Master — Completed all quiz questions!');
      return;
    }
    renderQuiz();
  });
}

function renderQuiz() {
  const q = QUIZ_DATA[APP.quizIndex];
  document.getElementById('quizQuestion').textContent = `Q${APP.quizIndex + 1}. ${q.q}`;
  const opts = document.getElementById('quizOptions');
  opts.innerHTML = '';
  document.getElementById('quizFeedback').style.display = 'none';
  document.getElementById('nextQuizBtn').style.display = 'none';

  q.opts.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option';
    btn.textContent = `${['A','B','C','D'][i]}. ${opt}`;
    btn.addEventListener('click', () => {
      document.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
      if (i === q.ans) {
        btn.classList.add('correct');
        APP.quizScore += 10;
        document.getElementById('quizScore').textContent = `Score: ${APP.quizScore}`;
        addPoints(10, 'Correct quiz answer!');
        const fb = document.getElementById('quizFeedback');
        fb.textContent = `✅ Correct! ${q.exp}`;
        fb.style.display = 'block';
      } else {
        btn.classList.add('wrong');
        opts.querySelectorAll('.quiz-option')[q.ans].classList.add('correct');
        const fb = document.getElementById('quizFeedback');
        fb.textContent = `❌ Not quite! ${q.exp}`;
        fb.style.display = 'block';
      }
      document.getElementById('nextQuizBtn').style.display = 'inline-flex';
    });
    opts.appendChild(btn);
  });
}

/* ══════════════════════════════════════════
   🎭 TRUTH OR DARE
══════════════════════════════════════════ */
function initTruthDare() {
  document.getElementById('truthBtn').addEventListener('click', () => {
    const item = TRUTH_LIST[Math.floor(Math.random() * TRUTH_LIST.length)];
    const card = document.getElementById('todCard');
    card.innerHTML = `<span style="color:var(--gold);font-weight:700;">🤔 TRUTH:</span><br/>${item}`;
    card.style.display = 'block';
    addPoints(5, 'Played Truth!');
  });
  document.getElementById('dareBtn').addEventListener('click', () => {
    const item = DARE_LIST[Math.floor(Math.random() * DARE_LIST.length)];
    const card = document.getElementById('todCard');
    card.innerHTML = `<span style="color:var(--primary);font-weight:700;">💥 DARE:</span><br/>${item}`;
    card.style.display = 'block';
    addPoints(5, 'Accepted a Dare!');
    showBadge('💥', 'Dare Devil — Accepted a dare!');
  });
}

/* ══════════════════════════════════════════
   💬 QUOTES
══════════════════════════════════════════ */
function initQuotes() {
  showQuote();
  document.getElementById('newQuoteBtn').addEventListener('click', () => { showQuote(); addPoints(2, 'Read a new quote!'); });
}
let quoteIdx = 0;
function showQuote() {
  const q = QUOTES_DATA[quoteIdx % QUOTES_DATA.length];
  quoteIdx++;
  const el = document.getElementById('quoteText');
  const auth = document.getElementById('quoteAuthor');
  el.style.opacity = '0';
  auth.style.opacity = '0';
  setTimeout(() => {
    el.textContent = `"${q.text}"`;
    auth.textContent = q.author;
    el.style.transition = 'opacity 0.5s';
    auth.style.transition = 'opacity 0.5s';
    el.style.opacity = '1';
    auth.style.opacity = '1';
  }, 300);
}

/* ══════════════════════════════════════════
   🎁 GIFTS
══════════════════════════════════════════ */
function initGifts() {
  document.querySelectorAll('.gift-box').forEach(box => {
    box.addEventListener('click', () => {
      if (box.classList.contains('opened')) return;
      box.classList.add('opened');
      const idx = parseInt(box.dataset.gift);
      const g = GIFTS_DATA[idx];
      const reveal = box.querySelector('.gift-reveal');
      reveal.innerHTML = `<div style="font-size:2.5rem;">${g.emoji}</div><div style="font-weight:700;color:var(--gold);margin:0.3rem 0;">${g.title}</div><div style="font-size:0.85rem;color:var(--text-muted);">${g.msg}</div>`;
      reveal.style.display = 'block';
      spawnHearts(box, 6);
      addPoints(15, `Opened gift: ${g.title}!`);
      APP.unlockedCount = Math.min(APP.unlockedCount + 1, 10);
      updateStats();
      showBadge('🎁', `${g.title} — Gift Unwrapped!`);
    });
  });
}

/* ══════════════════════════════════════════
   🔒 SECRET MESSAGE
══════════════════════════════════════════ */
function initSecretMessage() {
  document.getElementById('revealSecretBtn').addEventListener('click', () => {
    const box = document.getElementById('secretMessageBox');
    const msg = SECRET_MESSAGES[Math.floor(Math.random() * SECRET_MESSAGES.length)];
    box.innerHTML = msg.split('\n').map(l => l ? `<p>${l}</p>` : '<br/>').join('');
    box.style.display = 'block';
    document.getElementById('revealSecretBtn').style.display = 'none';
    addPoints(20, 'Revealed the secret message!');
    showBadge('🔓', 'Secret Keeper — Revealed the hidden message!');
    triggerConfetti(3000);
  });
}

/* ══════════════════════════════════════════
   🏅 CERTIFICATE
══════════════════════════════════════════ */
function initCertificate() {
  document.getElementById('genCertBtn').addEventListener('click', () => {
    const box = document.getElementById('certificateBox');
    const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
    box.innerHTML = `
      <div class="cert-wrap text-center">
        <div class="cert-seal">🏅</div>
        <div class="cert-title mt-2">Certificate of Best Friendship</div>
        <p class="cert-body mt-2">This is to officially certify that</p>
        <div class="cert-name">${APP.name}</div>
        <p class="cert-body mt-1">has demonstrated extraordinary qualities of friendship,<br/>
        loyalty, love, and unconditional support.</p>
        <p class="cert-body mt-2" style="color:var(--gold);">Awarded on ${today}</p>
        <div style="font-size:1.5rem;margin-top:1rem;">💖 ✨ 💖</div>
        <p class="cert-body mt-2" style="font-size:0.8rem;opacity:0.6;">Signed by: Dosti Ki Duniya 🌸</p>
      </div>`;
    box.style.display = 'block';
    addPoints(25, 'Generated your friendship certificate!');
    showBadge('📜', 'Certified! — Got the official Best Friend Certificate!');
    triggerConfetti(4000);
  });
}

/* ══════════════════════════════════════════
   🤖 CHATBOT
══════════════════════════════════════════ */
function initChatbot() {
  setTimeout(() => {
    addChatMsg('bot', `Namaste ${APP.name}! 🙏 I am Dosti AI — your friendly chat companion. How are you feeling today? You can ask me anything about friendship, life, or just chat! 💖`);
  }, 800);

  const input = document.getElementById('chatInput');
  const sendBtn = document.getElementById('chatSendBtn');

  function sendMsg() {
    const text = input.value.trim();
    if (!text) return;
    addChatMsg('user', text);
    input.value = '';
    // Typing indicator
    const typingId = 'typing-' + Date.now();
    addChatMsg('bot', '...', typingId, true);
    setTimeout(() => {
      document.getElementById(typingId)?.remove();
      const response = getChatResponse(text);
      addChatMsg('bot', response);
    }, 900 + Math.random() * 600);
    addPoints(3, 'Chatted with Dosti AI!');
  }

  sendBtn.addEventListener('click', sendMsg);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMsg(); });

  // Voice
  document.getElementById('voiceChatBtn').addEventListener('click', startVoiceInput);
}

function addChatMsg(role, text, id, typing = false) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  if (id) div.id = id;
  div.className = `chat-msg ${role}${typing ? ' typing' : ''}`;
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function getChatResponse(text) {
  const t = text.toLowerCase();
  for (const [key, replies] of Object.entries(CHAT_RESPONSES)) {
    if (key !== 'default' && t.includes(key)) {
      return replies[Math.floor(Math.random() * replies.length)];
    }
  }
  // Personalized
  if (t.includes(APP.name.toLowerCase())) {
    return `Aww, you are talking about yourself — you are literally the main character, ${APP.name}! 🌟`;
  }
  const defaults = CHAT_RESPONSES.default;
  return defaults[Math.floor(Math.random() * defaults.length)];
}

/* ══════════════════════════════════════════
   🎙️ VOICE COMMAND
══════════════════════════════════════════ */
function startVoiceInput() {
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    addChatMsg('bot', 'Voice recognition is not supported in your browser. Try Chrome! 😊');
    return;
  }
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const rec = new SR();
  rec.lang = 'en-IN';
  rec.interimResults = false;

  const indicator = document.createElement('div');
  indicator.className = 'voice-indicator';
  indicator.innerHTML = '<div class="voice-dot"></div> Listening…';
  document.getElementById('chatMessages').appendChild(indicator);

  rec.start();
  rec.onresult = e => {
    indicator.remove();
    const transcript = e.results[0][0].transcript;
    document.getElementById('chatInput').value = transcript;
    document.getElementById('chatSendBtn').click();
  };
  rec.onerror = () => { indicator.remove(); };
  rec.onend = () => { indicator.remove(); };
}

function initVoiceCommand() {
  // Global voice: say "open gallery" / "open gifts" etc.
  // (Lightweight implementation – not forced, just available)
}

/* ══════════════════════════════════════════
   💌 FEEDBACK
══════════════════════════════════════════ */
function initFeedback() {
  document.getElementById('submitFeedback').addEventListener('click', () => {
    const name = document.getElementById('fbName').value.trim() || APP.name || 'Anonymous';
    const msg = document.getElementById('fbMessage').value.trim();
    if (!msg) { document.getElementById('fbMessage').focus(); return; }

    const wall = JSON.parse(localStorage.getItem('dosti_feedback') || '[]');
    wall.push({ name, msg, time: new Date().toLocaleDateString('en-IN') });
    localStorage.setItem('dosti_feedback', JSON.stringify(wall));

    const thanks = document.getElementById('feedbackThanks');
    thanks.innerHTML = `💌 Thank you, <strong>${name}</strong>! Your message has been saved with love. 🌸`;
    thanks.style.display = 'block';
    document.getElementById('fbMessage').value = '';
    addPoints(20, 'Left a message on the wall!');
    showBadge('💌', 'Messenger — Left your love on the wall!');
    loadFeedbackWall();
  });
}

function loadFeedbackWall() {
  const wall = JSON.parse(localStorage.getItem('dosti_feedback') || '[]');
  const container = document.getElementById('feedbackWall');
  container.innerHTML = '';
  if (wall.length === 0) {
    container.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;font-style:italic;">No messages yet. Be the first! 💌</p>';
    return;
  }
  wall.slice().reverse().forEach(item => {
    const div = document.createElement('div');
    div.className = 'fb-msg-card';
    div.innerHTML = `<div class="fb-msg-name">💬 ${item.name}</div><div class="fb-msg-text">${item.msg}</div>`;
    container.appendChild(div);
  });
}

/* ══════════════════════════════════════════
   📤 SHARE
══════════════════════════════════════════ */
function initShare() {
  document.getElementById('whatsappShareBtn').addEventListener('click', () => {
    const text = encodeURIComponent(`💖 Hey! Check out this beautiful Friendship Special app made just for us! It has memories, gifts, quizzes and so much more! Open it here: ${window.location.href}`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
    addPoints(10, 'Shared on WhatsApp!');
  });

  document.getElementById('copyLinkBtn').addEventListener('click', () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      document.getElementById('copyLinkBtn').textContent = '✅ Copied!';
      setTimeout(() => { document.getElementById('copyLinkBtn').innerHTML = '<i class="bi bi-link-45deg"></i> Copy Link'; }, 2000);
      addPoints(5, 'Copied the link!');
    });
  });

  document.getElementById('shareBtn')?.addEventListener('click', () => {
    if (navigator.share) {
      navigator.share({ title: 'Dosti Ki Duniya 💖', text: 'A special friendship experience!', url: window.location.href });
    }
  });
}

/* ══════════════════════════════════════════
   ❤️ HEART BUTTON
══════════════════════════════════════════ */
function initHeartBtn() {
  document.getElementById('heartBtn').addEventListener('click', () => {
    for (let i = 0; i < 12; i++) {
      setTimeout(() => spawnHeart(), i * 60);
    }
    APP.heartsCount += 12;
    localStorage.setItem('dosti_hearts', APP.heartsCount);
    updateStats();
    addPoints(5, 'Sent love!');
    if (APP.heartsCount >= 50) showBadge('💝', 'Love Spreader — Sent 50+ hearts!');
  });
}

function spawnHeart() {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  const hearts = ['❤️','💖','💕','💗','💓','🌸','✨'];
  heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
  heart.style.left = Math.random() * 90 + 'vw';
  heart.style.bottom = '10vh';
  heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
  document.getElementById('heartsContainer').appendChild(heart);
  setTimeout(() => heart.remove(), 2600);
}

function spawnHearts(el, count) {
  for (let i = 0; i < count; i++) setTimeout(() => spawnHeart(), i * 100);
}

/* ══════════════════════════════════════════
   🎉 CONFETTI
══════════════════════════════════════════ */
function initConfetti() {
  document.getElementById('confettiBtn').addEventListener('click', () => {
    triggerConfetti(4000);
    addPoints(10, 'Started a celebration!');
  });
}

function triggerConfetti(duration = 3000) {
  const canvas = document.getElementById('confettiCanvas');
  canvas.style.display = 'block';
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = ['#ff4d6d','#ffd166','#06d6a0','#118ab2','#ef476f','#8338ec','#fb8500'];
  for (let i = 0; i < 150; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 10 + 5,
      h: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      r: Math.random() * Math.PI * 2,
      vx: Math.random() * 4 - 2,
      vy: Math.random() * 3 + 2,
      vr: Math.random() * 0.2 - 0.1,
    });
  }

  let startTime = Date.now();
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
      ctx.restore();
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      if (p.y > canvas.height) { p.y = -10; p.x = Math.random() * canvas.width; }
    });
    if (Date.now() - startTime < duration) requestAnimationFrame(draw);
    else { canvas.style.display = 'none'; ctx.clearRect(0,0,canvas.width,canvas.height); }
  }
  draw();
}

/* ══════════════════════════════════════════
   🎲 SURPRISE BTN
══════════════════════════════════════════ */
function initSurpriseBtn() {
  document.getElementById('surpriseBtn').addEventListener('click', () => {
    const msg = SURPRISE_MESSAGES[Math.floor(Math.random() * SURPRISE_MESSAGES.length)];
    showNotification(msg, 5000);
    spawnHeart();
    addPoints(3, 'Got a surprise!');
  });
}

/* ══════════════════════════════════════════
   🎆 FIREWORKS
══════════════════════════════════════════ */
function initFireworks() {
  document.getElementById('fireworksBtn').addEventListener('click', () => {
    triggerConfetti(6000);
    for (let i = 0; i < 20; i++) setTimeout(() => spawnHeart(), i * 150);
    addPoints(15, 'Launched fireworks!');
    showBadge('🎆', 'Party Starter — Launched the fireworks!');
  });
}

/* ══════════════════════════════════════════
   🎨 THEME
══════════════════════════════════════════ */
function initTheme() {
  const saved = localStorage.getItem('dosti_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeIcon(saved);

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('dosti_theme', next);
    updateThemeIcon(next);
    addPoints(2, 'Switched theme!');
  });
}

function updateThemeIcon(theme) {
  const btn = document.getElementById('themeToggleBtn');
  btn.innerHTML = theme === 'dark' ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
}

/* ══════════════════════════════════════════
   🎨 COLOR SWITCHER
══════════════════════════════════════════ */
function initColorSwitcher() {
  const savedColor = localStorage.getItem('dosti_color') || 'rose';
  document.documentElement.setAttribute('data-color', savedColor);

  document.getElementById('toggleSwitcher').addEventListener('click', () => {
    const panel = document.getElementById('switcherPanel');
    panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
    if (panel.style.display === 'flex') panel.style.flexDirection = 'column';
  });

  document.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const color = dot.dataset.color;
      document.documentElement.setAttribute('data-color', color);
      localStorage.setItem('dosti_color', color);
      addPoints(3, `Changed color to ${color}!`);
      document.getElementById('switcherPanel').style.display = 'none';
    });
  });
}

/* ══════════════════════════════════════════
   📊 PROGRESS BAR
══════════════════════════════════════════ */
function initProgress() {
  window.addEventListener('scroll', updateProgress);
  updateProgress();
}
function updateProgress() {
  const scrolled = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? Math.round((scrolled / maxScroll) * 100) : 0;
  document.getElementById('progressBar').style.width = pct + '%';
  document.getElementById('progressText').textContent = `${pct}% explored`;
}

/* ══════════════════════════════════════════
   🌟 REVEAL ANIMATIONS
══════════════════════════════════════════ */
function initRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal-section, .glass-card, .timeline-item, section').forEach(el => {
    el.classList.add('reveal-section');
    observer.observe(el);
  });
}

/* ══════════════════════════════════════════
   💖 FINAL SECTION
══════════════════════════════════════════ */
function initFinalSection() {
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      displayEarnedBadges();
      addPoints(50, 'Reached the end of the journey!');
      showBadge('🏆', 'Journey Complete — You explored everything!');
    }
  }, { threshold: 0.3 });
  const finalCard = document.querySelector('.final-card');
  if (finalCard) observer.observe(finalCard);
}

function displayEarnedBadges() {
  const container = document.getElementById('earnedBadgesDisplay');
  container.innerHTML = '';
  APP.badges.slice(-6).forEach(b => {
    const span = document.createElement('span');
    span.className = 'earned-badge';
    span.textContent = `${b.icon} ${b.text.split('—')[0].trim()}`;
    container.appendChild(span);
  });
}

/* ══════════════════════════════════════════
   🏆 GAMIFICATION
══════════════════════════════════════════ */
function addPoints(n, reason) {
  APP.points += n;
  localStorage.setItem('dosti_points', APP.points);
  updateStats();
}

function showBadge(icon, text) {
  if (APP.badges.some(b => b.text === text)) return;
  APP.badges.push({ icon, text });
  localStorage.setItem('dosti_badges', JSON.stringify(APP.badges));
  updateStats();

  const toast = document.getElementById('badgeToast');
  document.getElementById('badgeToastIcon').textContent = icon;
  document.getElementById('badgeToastText').textContent = text;
  toast.style.display = 'flex';
  setTimeout(() => { toast.style.display = 'none'; }, 4000);
}

function updateStats() {
  document.getElementById('pointsDisplay').textContent = APP.points;
  document.getElementById('badgeCount').textContent = APP.badges.length;
  document.getElementById('unlockedCount').textContent = APP.unlockedCount;
  document.getElementById('heartsCount').textContent = APP.heartsCount;
}

/* ══════════════════════════════════════════
   🔔 NOTIFICATION
══════════════════════════════════════════ */
function showNotification(msg, duration = 4000) {
  const existing = document.querySelector('.notif-banner');
  if (existing) existing.remove();
  const div = document.createElement('div');
  div.className = 'notif-banner';
  div.textContent = msg;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), duration);
}

/* ══════════════════════════════════════════
   🗺️ GUIDED TOUR
══════════════════════════════════════════ */
function startTour() {
  APP.tourStep = 0;
  document.getElementById('tourOverlay').style.display = 'flex';
  renderTourStep();
}

function renderTourStep() {
  const step = TOUR_STEPS[APP.tourStep];
  document.getElementById('tourContent').innerHTML = `
    <div style="font-size:2.5rem;margin-bottom:0.5rem;">${step.emoji}</div>
    <h4 style="color:var(--gold);font-family:var(--font-display);">${step.title}</h4>
    <p style="color:var(--text-muted);margin-top:0.5rem;">${step.text}</p>`;
  document.getElementById('tourStep').textContent = `Step ${APP.tourStep + 1} of ${TOUR_STEPS.length}`;

  // Scroll to section
  const target = document.querySelector(`[data-tour="${step.target}"]`);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

document.getElementById('tourNextBtn')?.addEventListener('click', () => {
  APP.tourStep++;
  if (APP.tourStep >= TOUR_STEPS.length) {
    document.getElementById('tourOverlay').style.display = 'none';
    addPoints(25, 'Completed the guided tour!');
    showBadge('🗺️', 'Explorer — Completed the full tour!');
    showNotification('🎉 Tour complete! You have earned 25 points!', 4000);
    return;
  }
  renderTourStep();
});

document.getElementById('tourSkipBtn')?.addEventListener('click', () => {
  document.getElementById('tourOverlay').style.display = 'none';
});

document.getElementById('helpBtn')?.addEventListener('click', () => {
  startTour();
});

/* ══════════════════════════════════════════
   🌐 LANGUAGE TOGGLE
══════════════════════════════════════════ */
function initLangToggle() {
  document.getElementById('langToggleBtn').addEventListener('click', () => {
    APP.lang = APP.lang === 'en' ? 'hi' : 'en';
    document.querySelectorAll('[data-en]').forEach(el => {
      el.textContent = el.dataset[APP.lang] || el.dataset.en;
    });
    addPoints(3, 'Switched language!');
    showNotification(APP.lang === 'hi' ? '🇮🇳 Hindi mode enabled!' : '🇬🇧 English mode enabled!');
  });
}

/* ══════════════════════════════════════════
   📱 SWIPE GESTURES
══════════════════════════════════════════ */
function initSwipeGestures() {
  let startX = 0;
  document.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 80) {
      // Swipe right → open color switcher; swipe left → toggle theme
      if (dx > 0) {
        document.getElementById('switcherPanel').style.display = 'flex';
        document.getElementById('switcherPanel').style.flexDirection = 'column';
      } else {
        document.getElementById('themeToggleBtn').click();
      }
    }
  }, { passive: true });
}

/* ══════════════════════════════════════════
   🥚 EASTER EGG
══════════════════════════════════════════ */
function initEasterEgg() {
  let konami = [];
  const code = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  document.addEventListener('keydown', e => {
    konami.push(e.key);
    if (konami.length > code.length) konami.shift();
    if (JSON.stringify(konami) === JSON.stringify(code)) triggerEasterEgg();
  });

  // Also: click the footer heart 5 times
  let footerClicks = 0;
  document.querySelector('.glass-footer')?.addEventListener('click', () => {
    footerClicks++;
    if (footerClicks >= 5) { triggerEasterEgg(); footerClicks = 0; }
  });
}

function triggerEasterEgg() {
  showNotification(`🥚 Easter Egg Found! You are a true explorer, ${APP.name}! Here is a secret: This whole app was made with 100% love, 0% backend! 💖`, 7000);
  triggerConfetti(5000);
  addPoints(100, 'Found the Easter Egg!');
  showBadge('🥚', 'Easter Egg Hunter — Found the hidden secret!');
}

/* ══════════════════════════════════════════
   🔔 BROWSER NOTIFICATIONS
══════════════════════════════════════════ */
function requestNotificationPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().then(perm => {
      if (perm === 'granted') {
        new Notification('💖 Dosti Ki Duniya', {
          body: `Welcome back, ${APP.name}! Your friendship adventure continues! 🌟`,
          icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">💖</text></svg>'
        });
      }
    });
  }
}

/* ══════════════════════════════════════════
   🦶 FOOTER
══════════════════════════════════════════ */
function initFooter() {
  document.getElementById('footerYear').textContent = new Date().getFullYear();
  // Request notification permission after 3s
  setTimeout(requestNotificationPermission, 3000);
}

/* ══════════════════════════════════════════
   🚀 INIT
══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initPassword();

  // Preload gallery sections as visible
  document.querySelectorAll('.section-pad').forEach((s, i) => {
    s.style.animationDelay = `${i * 0.05}s`;
  });

  // Nav smooth scroll
  document.querySelectorAll('.nav-pill').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          // Close mobile menu
          const navCollapse = document.getElementById('navCollapse');
          if (navCollapse.classList.contains('show')) {
            bootstrap.Collapse.getInstance(navCollapse)?.hide();
          }
        }
      }
    });
  });
});

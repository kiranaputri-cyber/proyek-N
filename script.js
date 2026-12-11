// --- 1. BINTANG & SPARKLE PUTIH + SILVER ---
const starsLayer = document.getElementById('starsLayer');
const starColors = ['#FFFFFF', '#F2F6FC', '#CBD5E1', '#93B4D8'];
const starCount = window.innerWidth < 640 ? 48 : 75;

for (let i = 0; i < starCount; i++) {
  const s = document.createElement('span');
  s.className = 'star-sparkle';
  const sz = Math.random() * 2.6 + 1;
  const col = starColors[Math.floor(Math.random() * starColors.length)];
  s.style.width = `${sz}px`;
  s.style.height = `${sz}px`;
  s.style.left = `${Math.random() * 100}vw`;
  s.style.top = `${Math.random() * 100}vh`;
  s.style.backgroundColor = col;
  s.style.boxShadow = `0 0 ${sz * 3.5}px ${col}`;
  s.style.setProperty('--dur', `${Math.random() * 3.5 + 2}s`);
  s.style.animationDelay = `${Math.random() * 4.5}s`;
  starsLayer.appendChild(s);
}

// --- 2. SPARKLE ALA KONFETI SETELAH NGISI WISHES & SAAT SCROLL ---
const WISH_HAS_FILLED_KEY = 'universe_121209_has_wished';
let hasFilledWish = localStorage.getItem(WISH_HAS_FILLED_KEY) === 'true';
let lastScrollSparkleAt = 0;

function spawnWishSparkleConfetti(count = 24) {
  const palette = ['#FFFFFF', '#F2F6FC', '#93B4D8', '#E6CFA8'];
  for (let i = 0; i < count; i++) {
    const bit = document.createElement('span');
    bit.className = 'wish-sparkle-fall';

    const size = Math.random() * 6 + 4;
    const tone = palette[Math.floor(Math.random() * palette.length)];
    const driftX = (Math.random() - 0.5) * 140;
    const fallDur = Math.random() * 1.6 + 1.8;

    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.width = `${size}px`;
    bit.style.height = `${Math.random() > 0.45 ? size : size * 1.45}px`;
    bit.style.backgroundColor = tone;
    bit.style.boxShadow = `0 0 ${size * 2.2}px ${tone}`;
    bit.style.setProperty('--drift-x', `${driftX}px`);
    bit.style.setProperty('--fall-dur', `${fallDur}s`);
    bit.style.animationDelay = `${Math.random() * 0.25}s`;

    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), (fallDur + 0.4) * 1000);
  }
}

// --- 3. FRAME CLEAN TANPA SILUET (JIKA FOTO BELUM DIPASANG) ---
function cleanPhotoFrame(label, tag) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750" viewBox="0 0 600 750">
    <defs>
      <linearGradient id="cf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#11223E"/>
        <stop offset="100%" stop-color="#081020"/>
      </linearGradient>
    </defs>
    <rect width="600" height="750" fill="url(#cf)"/>
    <rect x="28" y="28" width="544" height="694" rx="12" fill="none" stroke="#93B4D8" stroke-opacity="0.24" stroke-width="1.5"/>
    <line x1="220" y1="355" x2="380" y2="355" stroke="#E6CFA8" stroke-opacity="0.35" stroke-width="1"/>
    <text x="300" y="340" text-anchor="middle" fill="#E6CFA8" font-family="Georgia, serif" font-size="28" font-style="italic">${label}</text>
    <text x="300" y="388" text-anchor="middle" fill="#93B4D8" font-family="sans-serif" font-size="13" letter-spacing="4">${tag}</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

[
  { id: 'albumNazril1', label: 'Nazril Kecil 01', tag: 'LITTLE NAZRIL' },
  { id: 'albumNazril2', label: 'Nazril Kecil 02', tag: 'LITTLE NAZRIL' },
  { id: 'albumNazril3', label: 'Nazril Kecil 03', tag: 'LITTLE NAZRIL' },
  { id: 'albumChildImg', label: '12.12.2009', tag: 'PHOTO FRAME' },
  { id: 'albumTogether1', label: 'Awal Ketemu', tag: 'US PHOTO' },
  { id: 'albumTogether2', label: 'Sebelum Jadian', tag: 'US PHOTO' },
  { id: 'albumTogether3', label: 'Nangis Depan Kamu', tag: 'US PHOTO' }
].forEach(item => {
  const img = document.getElementById(item.id);
  if (img) {
    img.onerror = function () {
      this.onerror = null;
      this.src = cleanPhotoFrame(item.label, item.tag);
    };
  }
});

// --- 4. MUSIK "BESOK KITA PERGI MAKAN" ---
const bgMusic = document.getElementById('bgMusic');
const musicPulse = document.getElementById('musicPulse');
const musicBtn = musicPulse ? musicPulse.closest('button') : null;
const defaultMusicLabel = musicBtn ? musicBtn.querySelector('span:last-child')?.textContent : 'Besok Kita Pergi Makan';
let musicStarted = false;
let playing = false;

function syncMusicPulse(on) {
  playing = on;
  if (!musicPulse) return;
  if (on) {
    musicPulse.classList.add('animate-ping');
  } else {
    musicPulse.classList.remove('animate-ping');
  }
}

function tryPlayMusic() {
  if (!bgMusic) return;
  bgMusic.muted = false;
  bgMusic.volume = 1;
  bgMusic.play().then(() => {
    musicStarted = true;
    syncMusicPulse(true);
    if (musicBtn && defaultMusicLabel) {
      const label = musicBtn.querySelector('span:last-child');
      if (label) label.textContent = defaultMusicLabel;
    }
  }).catch(() => {
    syncMusicPulse(false);
  });
}

function playSongOnce() {
  if (!musicStarted) {
    tryPlayMusic();
  }
}

function toggleMusic() {
  if (!bgMusic) return;
  bgMusic.muted = false;
  bgMusic.volume = 1;

  if (!bgMusic.paused) {
    bgMusic.pause();
    syncMusicPulse(false);
  } else {
    bgMusic.play().then(() => {
      musicStarted = true;
      syncMusicPulse(true);
      if (musicBtn && defaultMusicLabel) {
        const label = musicBtn.querySelector('span:last-child');
        if (label) label.textContent = defaultMusicLabel;
      }
    }).catch(() => {
      syncMusicPulse(false);
      if (musicBtn) {
        const label = musicBtn.querySelector('span:last-child');
        if (label) label.textContent = 'Cek assets/lagu.mp4';
      }
    });
  }
}

if (bgMusic) {
  bgMusic.addEventListener('play', () => syncMusicPulse(true));
  bgMusic.addEventListener('pause', () => syncMusicPulse(false));
  bgMusic.addEventListener('error', () => {
    syncMusicPulse(false);
    if (musicBtn) {
      const label = musicBtn.querySelector('span:last-child');
      if (label) label.textContent = 'File lagu.mp4 belum ada';
    }
  });
}

// --- 5. GERBANG KOTAK KADO + KUIS 5 SOAL (SALAH KABUR) ---
const gateQuestions = [
  {
    q: '1. Hari pas pertama kali kamu tau aku?',
    options: [
      'Rabu',
      'Senin meren',
      'kamiss yaa',
      'ouhh jumat'
    ],
    correct: 0
  },
  {
    q: '2. Kita pacaran pada tanggal berapa?',
    options: [
      'mang juli 27',
      'agus ada 3',
      'decembel',
      'agus ada 2'
    ],
    correct: 1
  },
  {
    q: '3. Lagu apakah yang aku jawab di ctt ig?',
    options: [
      'dj angkot',
      'hivi',
      'mars smk 4',
      'cinta dari seberang'
    ],
    correct: 3
  },
  {
    q: '4. Nazril sayang siapa?',
    options: [
      'krn',
      'kirana',
      'KIRANAAA!!! KICUTEE!!! KIRACCHUU',
      'kiran'
    ],
    correct: 2
  },
  {
    q: '5. Nama panggung si kirana cantik imut lucu?',
    options: [
      'kiracchu',
      'kisyut',
      'cut',
      'cantik geulis'
    ],
    correct: 0
  }
];

let qIdx = 0;
const giftGate = document.getElementById('giftGate');
const gateBoxWrap = document.getElementById('gateBoxWrap');
const gateQuizWrap = document.getElementById('gateQuizWrap');
const gateQNum = document.getElementById('gateQNum');
const gateQText = document.getElementById('gateQText');
const gateQChoices = document.getElementById('gateQChoices');
const gateQAlert = document.getElementById('gateQAlert');

function openGiftQuiz() {
  tryPlayMusic();
  qIdx = 0;
  if (gateBoxWrap) gateBoxWrap.classList.add('hidden');
  if (gateQuizWrap) gateQuizWrap.classList.remove('hidden');
  renderGateQuestion();
}

function dodgeGateOption(btn) {
  const dx = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 68) + 32);
  const dy = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 26) + 12);
  btn.style.transform = `translate(${dx}px, ${dy}px)`;
  if (gateQAlert) gateQAlert.textContent = 'Salah! Kotaknya kabur.';
}

function unlockUniverse() {
  tryPlayMusic();
  if (giftGate) {
    giftGate.classList.add('opacity-0');
    setTimeout(() => {
      giftGate.classList.add('hidden');
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 450);
  }
}

function renderGateQuestion() {
  const item = gateQuestions[qIdx];
  if (!item || !gateQChoices) return;

  if (gateQNum) gateQNum.textContent = qIdx + 1;
  if (gateQText) gateQText.textContent = item.q;
  if (gateQAlert) gateQAlert.textContent = '';
  gateQChoices.innerHTML = '';

  item.options.forEach((label, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.className = 'flee-btn w-full border border-[#93B4D8]/35 bg-[#070E1C]/90 px-4 py-3 text-left text-sm text-[#F2F6FC] hover:border-[#E6CFA8]';

    if (idx === item.correct) {
      btn.onclick = () => {
        qIdx++;
        if (qIdx < gateQuestions.length) {
          renderGateQuestion();
        } else {
          unlockUniverse();
        }
      };
    } else {
      btn.onmouseenter = () => dodgeGateOption(btn);
      btn.ontouchstart = (e) => {
        e.preventDefault();
        dodgeGateOption(btn);
      };
      btn.onclick = (e) => {
        e.preventDefault();
        dodgeGateOption(btn);
      };
    }

    gateQChoices.appendChild(btn);
  });
}

// --- 6. TAB ALBUM ---
function switchAlbumTab(which) {
  const nazrilAlbum = document.getElementById('albumNazril');
  const childAlbum = document.getElementById('albumChildhood');
  const togetherAlbum = document.getElementById('albumTogether');

  const tabNazril = document.getElementById('tabNazril');
  const tabChild = document.getElementById('tabChildhood');
  const tabTogether = document.getElementById('tabTogether');

  if (nazrilAlbum) nazrilAlbum.classList.add('hidden');
  if (childAlbum) childAlbum.classList.add('hidden');
  if (togetherAlbum) togetherAlbum.classList.add('hidden');

  if (tabNazril) tabNazril.classList.add('opacity-75');
  if (tabChild) tabChild.classList.add('opacity-75');
  if (tabTogether) tabTogether.classList.add('opacity-75');

  if (which === 'nazril') {
    if (nazrilAlbum) nazrilAlbum.classList.remove('hidden');
    if (tabNazril) tabNazril.classList.remove('opacity-75');
  } else if (which === 'childhood') {
    if (childAlbum) childAlbum.classList.remove('hidden');
    if (tabChild) tabChild.classList.remove('opacity-75');
  } else {
    if (togetherAlbum) togetherAlbum.classList.remove('hidden');
    if (tabTogether) tabTogether.classList.remove('opacity-75');
  }
}

// --- 7. POP-UP SAVED MEMORIES ---
const savedMemories = [
  {
    placeDate: '1 juli - Curug panjang',
    quote: '"awal ketemu"',
    detail: 'kamuuu ingett gaa? ini pertama kalinya kitaa ketemuu, AKUU GA NYANGKAA BANGETT, yg awalnya nemenin ke curug eh malah jadi nemenin kemana manaa'
  },
  {
    placeDate: '3 agustus - Gor',
    quote: '"Beberapa jam sebelum jadian"',
    detail: 'FIRSTTTT LAGIII kitaaa maeenn setelahh ke curugg DANNN GA ESPEKK aku bakall di tembakk habis dari gor itu #bogorafterain'
  },
  {
    placeDate: '20 november - sekola jelek',
    quote: '"nangis depan kamuu"',
    detail: 'ga adaaa kesannyaa BUTTT akuu maluu bangettt nangisss depann kamuuu T___T gamauuu di ingettt tapi aku bisaa belajar dri kejadian itu, dan dari kejadiam itu kamu makim terbuka ke akuu sedikittt #JANGANDIULANGIIII!!!!'
  }
];

let memIdx = 0;
const savedMemoriesPopup = document.getElementById('savedMemoriesPopup');
const memoryCounter = document.getElementById('memoryCounter');
const memoryPlaceDate = document.getElementById('memoryPlaceDate');
const memoryQuote = document.getElementById('memoryQuote');
const memoryDetail = document.getElementById('memoryDetail');

function drawMemory() {
  const m = savedMemories[memIdx];
  if (!m) return;
  if (memoryCounter) memoryCounter.textContent = `${memIdx + 1} / ${savedMemories.length}`;
  if (memoryPlaceDate) memoryPlaceDate.textContent = m.placeDate;
  if (memoryQuote) memoryQuote.textContent = m.quote;
  if (memoryDetail) memoryDetail.textContent = m.detail;
}

function openSavedMemoriesPopup() {
  memIdx = 0;
  drawMemory();
  if (savedMemoriesPopup) {
    savedMemoriesPopup.classList.remove('hidden');
    savedMemoriesPopup.classList.add('flex');
  }
}

function closeSavedMemoriesPopup() {
  if (savedMemoriesPopup) {
    savedMemoriesPopup.classList.add('hidden');
    savedMemoriesPopup.classList.remove('flex');
  }
}

function prevMemory() {
  memIdx = (memIdx - 1 + savedMemories.length) % savedMemories.length;
  drawMemory();
}

function nextMemory() {
  memIdx = (memIdx + 1) % savedMemories.length;
  drawMemory();
}

// --- 8. POP-UP INFORMASI ---
const infoPopup = document.getElementById('infoPopup');
const popupTag = document.getElementById('popupTag');
const popupTitle = document.getElementById('popupTitle');
const popupBody = document.getElementById('popupBody');

function openCustomPopup(tag, title, body) {
  if (popupTag) popupTag.textContent = tag;
  if (popupTitle) popupTitle.textContent = title;
  if (popupBody) popupBody.textContent = body;
  if (infoPopup) {
    infoPopup.classList.remove('hidden');
    infoPopup.classList.add('flex');
  }
}

function closeInfoPopup() {
  if (infoPopup) {
    infoPopup.classList.add('hidden');
    infoPopup.classList.remove('flex');
  }
}

function openYourSurprise() {
  playSongOnce();
  const albumSec = document.getElementById('album-section');
  if (albumSec) albumSec.scrollIntoView({ behavior: 'smooth' });
}

window.addEventListener('scroll', () => {
  if (giftGate && !giftGate.classList.contains('hidden')) return;
  if (window.scrollY > 30) playSongOnce();

  if (hasFilledWish) {
    const now = Date.now();
    if (now - lastScrollSparkleAt > 650) {
      lastScrollSparkleAt = now;
      spawnWishSparkleConfetti(10);
    }
  }
}, { passive: true });

window.addEventListener('touchstart', () => {
  if (giftGate && !giftGate.classList.contains('hidden')) return;
  playSongOnce();
  if (hasFilledWish) {
    const now = Date.now();
    if (now - lastScrollSparkleAt > 900) {
      lastScrollSparkleAt = now;
      spawnWishSparkleConfetti(8);
    }
  }
}, { passive: true });

// --- 9. WISHES ---
const WISH_STORE = 'universe_121209_wishes';
const wishInput = document.getElementById('wishInput');
const wishContainer = document.getElementById('wishContainer');
const wishFeedback = document.getElementById('wishFeedback');

function readWishes() {
  try {
    return JSON.parse(localStorage.getItem(WISH_STORE)) || [];
  } catch {
    return [];
  }
}

function writeWishes(data) {
  localStorage.setItem(WISH_STORE, JSON.stringify(data));
}

function renderWishes() {
  if (!wishContainer) return;
  const items = readWishes();
  wishContainer.innerHTML = '';

  items.forEach((row, i) => {
    const card = document.createElement('div');
    card.className = 'galaxy-card rounded-xl flex items-start justify-between gap-4 p-4';

    const left = document.createElement('div');
    const txt = document.createElement('p');
    txt.className = 'text-sm font-light leading-relaxed text-[#F2F6FC]';
    txt.textContent = row.text;

    const dt = document.createElement('span');
    dt.className = 'mt-1 block font-script text-base text-champagne';
    dt.textContent = row.date || '12 Desember 2009';

    left.appendChild(txt);
    left.appendChild(dt);

    const rm = document.createElement('button');
    rm.type = 'button';
    rm.textContent = 'hapus';
    rm.className = 'text-[10px] tracking-widest uppercase text-[#F2F6FC]/45 hover:text-champagne';
    rm.onclick = () => {
      const next = readWishes().filter((_, idx) => idx !== i);
      writeWishes(next);
      renderWishes();
    };

    card.appendChild(left);
    card.appendChild(rm);
    wishContainer.appendChild(card);
  });
}

function saveWishEntry(e) {
  e.preventDefault();
  if (!wishInput) return;
  const val = wishInput.value.trim();
  if (!val) return;
  const list = readWishes();
  list.unshift({ text: val, date: '12 Desember 2009' });
  writeWishes(list);
  wishInput.value = '';
  if (wishFeedback) wishFeedback.textContent = 'Wish tersimpan!';
  renderWishes();

  hasFilledWish = true;
  localStorage.setItem(WISH_HAS_FILLED_KEY, 'true');
  spawnWishSparkleConfetti(36);

  setTimeout(() => {
    if (wishFeedback) wishFeedback.textContent = '';
  }, 2400);
}

renderWishes();
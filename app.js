(() => {
  'use strict';

  const VOCAB = window.VOCAB_DATA || [];
  const COMMON_IDS = window.COMMON_VOCAB_IDS || [];
  const RADICALS = window.RADICALS_DATA || {};
  const KANJI = window.KANJI_DATA || {};
  const KANJI_READINGS = window.KANJI_READINGS || {};
  const GRAMMAR = window.GRAMMAR_DATA || [];
  const GRAMMAR_PARTICLES = window.GRAMMAR_PARTICLES || {};
  const GRAMMAR_SCAN_TIPS = window.GRAMMAR_SCAN_TIPS || {};
  const HOT_GRAMMAR_IDS = new Set(window.HOT_GRAMMAR_IDS || []);
  const HOT_VOCAB_IDS = new Set(window.HOT_VOCAB_IDS || []);
  const VOCAB_SENTENCES = window.VOCAB_SENTENCES || {};
  const VOCAB_CONTEXT_QUESTIONS = window.VOCAB_CONTEXT_QUESTIONS || [];
  const GRAMMAR_FAST_SCAN = window.GRAMMAR_FAST_SCAN_SECTIONS || null;
  const GRAMMAR_PRACTICE = window.GRAMMAR_PRACTICE_DATA || [];
  const JLPT_TRAPS = window.JLPT_TRAP_QUESTIONS || [];
  const STORAGE_KEY = 'n4_vocab_dojo_v1';
  const track = (name, params = {}) => {
    if (typeof window.trackEvent === 'function') window.trackEvent(name, params);
  };

  // Mẹo nhận diện Tự động từ (が) vs Tha động từ (を) tự động trên Flashcard
  function getVerbPolarityHint(jp) {
    if (!jp) return '';
    if (/(直す|治す|壊す|落とす|渡す|返す|消す|戻す|出す|外す|沸かす|降ろす|探す)$/.test(jp)) {
      return '⚡ Tha động từ (đi với を) — Mẹo JLPT: đuôi ～す 100% là Tha động từ';
    }
    if (/(閉まる|止まる|集まる|決まる|始まる|変わる|見つかる|掛かる|かかる|泊まる)$/.test(jp)) {
      return '⚡ Tự động từ (đi với が) — Mẹo JLPT: đuôi -aru thường là Tự động từ';
    }
    if (/(閉める|止める|集める|決める|始める|変える|見つける|開ける|掛ける)$/.test(jp)) {
      return '⚡ Tha động từ (đi với を) — Mẹo JLPT: cặp đối ứng đuôi -eru với Tự động từ -aru';
    }
    return '';
  }

  const vocabById = new Map(VOCAB.map((v) => [v.id, v]));
  // Ánh xạ chuẩn Kanji -> Hiragana để iPhone, Android và Windows đọc giống hệt nhau 100%
  const kanaByJp = new Map();
  VOCAB.forEach((v) => {
    if (v.jp && v.kana && !kanaByJp.has(v.jp)) kanaByJp.set(v.jp, v.kana);
  });
  GRAMMAR.forEach((g) => {
    if (g.exJp && g.exKana && !kanaByJp.has(g.exJp)) kanaByJp.set(g.exJp, g.exKana);
  });
  Object.values(VOCAB_SENTENCES).forEach((s) => {
    if (s && s.jp && s.kana && !kanaByJp.has(s.jp)) kanaByJp.set(s.jp, s.kana);
  });
  VOCAB_CONTEXT_QUESTIONS.forEach((q) => {
    if (q && q.speak && q.speakKana && !kanaByJp.has(q.speak)) kanaByJp.set(q.speak, q.speakKana);
  });
  const CORE_VOCAB = VOCAB.filter((v) => v.id <= 656);
  const COMMON_VOCAB = COMMON_IDS.map((id) => vocabById.get(id)).filter(Boolean);

  function getActiveVocab() {
    const dk = state.activeDeck || 'common';
    if (dk === 'common') return COMMON_VOCAB;
    if (dk === 'core') return CORE_VOCAB;
    return VOCAB;
  }

  // Build Kanji & Radical indexes once
  const wordsByKanji = {};
  const kanjiByRadical = {};
  const wordsByRadical = {};
  (function buildKanjiIndex() {
    Object.keys(RADICALS).forEach((rk) => {
      kanjiByRadical[rk] = [];
      wordsByRadical[rk] = [];
    });
    const seenWordRad = {};
    VOCAB.forEach((v) => {
      const chars = Array.from(v.jp).filter((ch) => /[\u4e00-\u9faf]/.test(ch));
      const uniqueChars = Array.from(new Set(chars));
      uniqueChars.forEach((k) => {
        if (!wordsByKanji[k]) wordsByKanji[k] = [];
        wordsByKanji[k].push(v);
        const info = KANJI[k];
        if (info && info[2] && wordsByRadical[info[2]]) {
          const rk = info[2];
          const pairKey = `${rk}_${v.id}`;
          if (!seenWordRad[pairKey]) {
            seenWordRad[pairKey] = true;
            wordsByRadical[rk].push(v);
          }
        }
      });
    });
    Object.keys(KANJI).forEach((k) => {
      const rk = KANJI[k][2];
      if (kanjiByRadical[rk]) kanjiByRadical[rk].push(k);
    });
  })();

  function extractKanjiList(jpText) {
    const out = [];
    const seen = new Set();
    for (const ch of jpText) {
      if (/[\u4e00-\u9faf]/.test(ch) && !seen.has(ch) && KANJI[ch]) {
        seen.add(ch);
        out.push(ch);
      }
    }
    return out;
  }

  // Radicals tab state
  const radState = {
    mode: 'explore',
    selectedKey: null,
    gameScore: 0,
    gameCombo: 0,
    gameCurrent: null,
    gameAnswered: false
  };

  // --- STATE ---
  const defaultProgress = {
    // statusById: { [id]: 'new' | 'learning' | 'mastered' }
    statusById: {},
    wrongCounts: {},
    completedStages: {},
    grammarMastered: {},
    kanjiMastered: {},
    activeDeck: 'common',
    xp: 0,
    streak: 0,
    quizTotal: 0,
    quizCorrect: 0,
    matchBestSec: null,
    sound: true,
    theme: 'dark'
  };

  let state = loadState();
  let currentTab = 'dashboard';
  let customSubset = null; // dùng khi ôn lại các từ sai từ Quiz

  // Filter state (chung cho Flashcard, Quiz, Match)
  const filter = {
    pack: 'all',
    topic: 'all',
    status: 'all'
  };

  // Flashcard session
  const fc = {
    chunkSize: 10,
    stages: [],
    stageIdx: 0,
    currentStageItems: [],
    deck: [],
    index: 0,
    flipped: false,
    againCount: 0,
    masteredInSession: 0
  };

  // Quiz session
  const quiz = {
    source: 'completed_stages',
    selectedStages: [],
    type: 'jp2vi',
    count: '20',
    mode: 'practice',
    questions: [],
    index: 0,
    score: 0,
    combo: 0,
    maxCombo: 0,
    lives: 3,
    answered: false,
    wrongItems: [],
    startTime: 0,
    timerId: null
  };

  // Match session
  const match = {
    cards: [],
    selected: null,
    locked: false,
    matchedPairs: 0,
    totalPairs: 6,
    errors: 0,
    startTime: 0,
    timerId: null
  };

  // Single-Kanji Flashcard & Quiz state
  const kfc = {
    deck: [],
    index: 0,
    flipped: false
  };
  const kq = {
    questions: [],
    index: 0,
    score: 0,
    combo: 0,
    answered: false,
    wrongKanji: []
  };
  let activeLookupWordId = null;

  // Grammar tab state
  const gramState = {
    mode: 'list',
    fcDeck: [],
    fcIndex: 0,
    fcFlipped: false,
    qList: [],
    qIndex: 0,
    qScore: 0,
    qCombo: 0,
    qAnswered: false,
    qWrong: [],
    gpList: [],
    gpIndex: 0,
    gpScore: 0,
    gpCombo: 0,
    gpAnswered: false,
    gpWrong: [],
    gpStarSlots: [null, null, null, null],
    gpStarPool: []
  };

  // List pagination
  const listState = {
    page: 1,
    perPage: 50
  };

  const isIOS = /iP(hone|ad|od)/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  // --- AUDIO (Web Audio API) ---
  let audioCtx = null;
  function ensureAudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  // Trên iOS không mở AudioContext sẵn để tránh xung đột sample rate gây rè giọng đọc
  if (!isIOS) {
    document.addEventListener('pointerdown', ensureAudioCtx, { once: true });
  }

  function playTone(freq, duration = 0.14, type = 'sine', gainVal = 0.18, endFreq = null) {
    if (!state.sound) return;
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + duration);
      }
      gain.gain.setValueAtTime(gainVal, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (_) {}
  }

  // Âm thanh nút bấm kiểu Anime / Visual Novel (piko pop trong trẻo)
  function sfxClick() {
    playTone(680, 0.055, 'sine', 0.13, 980);
  }
  // Âm thanh chuyển tab / đổi bộ từ (chuông nhẹ)
  function sfxTab() {
    playTone(520, 0.06, 'triangle', 0.12, 740);
    setTimeout(() => playTone(880, 0.07, 'sine', 0.09), 38);
  }
  // Âm thanh lật thẻ bài anime (whoosh êm)
  function sfxFlip() {
    playTone(320, 0.09, 'triangle', 0.12, 620);
  }
  // Trả lời đúng (kira-kira anime chime)
  function sfxCorrect() {
    playTone(659.25, 0.09, 'triangle', 0.18);
    setTimeout(() => playTone(880, 0.11, 'triangle', 0.18), 60);
    setTimeout(() => playTone(1174.66, 0.18, 'sine', 0.16), 120);
    spawnSakugaBurst(window.innerWidth / 2, window.innerHeight * 0.38, 14, true);
  }
  // Trả lời sai (bubu nhẹ)
  function sfxWrong() {
    playTone(260, 0.12, 'sawtooth', 0.1, 180);
    setTimeout(() => playTone(195, 0.16, 'sawtooth', 0.09, 150), 90);
  }
  // Hoàn thành chặng / thắng ván (fanfare rực rỡ)
  function sfxWin() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
      setTimeout(() => playTone(f, 0.22, 'triangle', 0.18), idx * 85);
    });
    spawnSakugaBurst(window.innerWidth / 2, window.innerHeight * 0.35, 24, true);
  }

  // --- SAKUGA ANIME VFX (Cánh hoa nền dịu mắt + Tia sáng click) ---
  const vfxSparks = [];
  let vfxCanvas = null;
  let vfxCtx = null;

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function spawnSakugaBurst(x, y, count = 8, big = false) {
    if (!vfxCanvas || prefersReducedMotion()) return;
    const colors = ['#ff5c8a', '#38bdf8', '#fbbf24', '#f472b6', '#ffffff'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = (big ? 3.2 : 1.9) + Math.random() * (big ? 4.2 : 2.6);
      vfxSparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: (big ? 4.5 : 3) + Math.random() * 3.5,
        life: 1,
        decay: 0.032 + Math.random() * 0.02,
        color: colors[Math.floor(Math.random() * colors.length)],
        star: Math.random() < 0.45
      });
    }
  }

  function initSakugaVisuals() {
    const bgCanvas = $('sakugaBg');
    vfxCanvas = $('sakugaVfx');
    if (!bgCanvas || !vfxCanvas) return;
    if (prefersReducedMotion()) return;
    const bgCtx = bgCanvas.getContext('2d');
    vfxCtx = vfxCanvas.getContext('2d');

    const resize = () => {
      bgCanvas.width = window.innerWidth;
      bgCanvas.height = window.innerHeight;
      vfxCanvas.width = window.innerWidth;
      vfxCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // 18 cánh hoa sakura & đốm sáng trôi chậm dịu mắt
    const petals = Array.from({ length: 18 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: 3 + Math.random() * 4.5,
      vx: -0.25 - Math.random() * 0.35,
      vy: 0.35 + Math.random() * 0.55,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.02,
      kind: Math.random() < 0.7 ? 'petal' : 'spark'
    }));

    function drawFourPointStar(ctx, x, y, r, color, alpha) {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.fill();
      ctx.restore();
    }

    function loop() {
      if (!document.hidden) {
        bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
        const isLight = state.theme === 'light';
        for (const p of petals) {
          p.x += p.vx;
          p.y += p.vy;
          p.rot += p.vrot;
          if (p.y > bgCanvas.height + 16) { p.y = -12; p.x = Math.random() * bgCanvas.width; }
          if (p.x < -16) { p.x = bgCanvas.width + 12; }

          if (p.kind === 'petal') {
            bgCtx.save();
            bgCtx.translate(p.x, p.y);
            bgCtx.rotate(p.rot);
            bgCtx.fillStyle = isLight ? 'rgba(236, 72, 153, 0.24)' : 'rgba(255, 126, 165, 0.22)';
            bgCtx.beginPath();
            bgCtx.ellipse(0, 0, p.r * 1.35, p.r * 0.72, 0, 0, Math.PI * 2);
            bgCtx.fill();
            bgCtx.restore();
          } else {
            drawFourPointStar(bgCtx, p.x, p.y, p.r * 1.1, isLight ? '#0ea5e9' : '#38bdf8', 0.28);
          }
        }

        vfxCtx.clearRect(0, 0, vfxCanvas.width, vfxCanvas.height);
        for (let i = vfxSparks.length - 1; i >= 0; i--) {
          const s = vfxSparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.94;
          s.vy *= 0.94;
          s.life -= s.decay;
          if (s.life <= 0) {
            vfxSparks.splice(i, 1);
            continue;
          }
          if (s.star) {
            drawFourPointStar(vfxCtx, s.x, s.y, s.size * 1.6 * s.life, s.color, s.life);
          } else {
            vfxCtx.save();
            vfxCtx.globalAlpha = s.life;
            vfxCtx.strokeStyle = s.color;
            vfxCtx.lineWidth = 2;
            vfxCtx.beginPath();
            vfxCtx.moveTo(s.x, s.y);
            vfxCtx.lineTo(s.x - s.vx * 2.4, s.y - s.vy * 2.4);
            vfxCtx.stroke();
            vfxCtx.restore();
          }
        }
      }
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }

  // Tự động phát tiếng click anime + hiệu ứng spark cho mọi nút bấm trên trang
  document.addEventListener('click', (e) => {
    const target = e.target.closest('button, .toggle-chip');
    if (!target || target.disabled) return;
    // Không phát đè lên nút nghe giọng đọc hoặc đáp án quiz (vì đã có sfxCorrect/sfxWrong riêng)
    if (target.closest('.btn-speak, .mini-speak, .rad-word-pill, .rad-kc-glyph-btn, .rad-word-spk, .quiz-opt, .rate-btn')) return;

    if (target.classList.contains('nav-tab') || target.classList.contains('deck-pill')) {
      sfxTab();
    } else {
      sfxClick();
    }
    spawnSakugaBurst(e.clientX, e.clientY, 7, false);
  });

  // --- SPEECH (Japanese TTS: chống rè/giật trên iPhone + đồng nhất iOS & Windows) ---
  let cachedJaVoice = null;
  let activeUtterance = null;
  const sharedTtsAudio = typeof Audio !== 'undefined' ? new Audio() : null;
  if (sharedTtsAudio) {
    sharedTtsAudio.playsInline = true;
    sharedTtsAudio.preload = 'none';
  }

  function loadJaVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const jaVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('ja'));
    if (jaVoices.length === 0) return null;
    if (isIOS) {
      cachedJaVoice =
        jaVoices.find((v) => /kyoko/i.test(v.name) && v.localService) ||
        jaVoices.find((v) => /kyoko/i.test(v.name)) ||
        jaVoices.find((v) => v.localService) ||
        null;
      return cachedJaVoice;
    }
    cachedJaVoice =
      jaVoices.find((v) => /google|nanami|haruka|ayumi|kyoko/i.test(v.name)) ||
      jaVoices[0];
    return cachedJaVoice;
  }

  if ('speechSynthesis' in window) {
    loadJaVoice();
    window.speechSynthesis.onvoiceschanged = () => {
      loadJaVoice();
    };
  }

  function speakViaWebSpeech(cleaned, slow = false) {
    if (!('speechSynthesis' in window)) return false;
    try {
      // Trên iOS: tạm dừng AudioContext để nhả AVAudioSession, tránh rè/vỡ tiếng 100%
      if (isIOS && audioCtx && audioCtx.state === 'running') {
        audioCtx.suspend().catch(() => {});
      }
      const synth = window.speechSynthesis;
      const voice = cachedJaVoice || loadJaVoice();
      const doSpeak = () => {
        const utter = new SpeechSynthesisUtterance(cleaned);
        activeUtterance = utter;
        if (voice) utter.voice = voice;
        utter.lang = 'ja-JP';
        utter.pitch = 1.0;
        utter.rate = slow ? 0.55 : 1.0;
        utter.volume = 1.0;
        utter.onend = () => {
          if (activeUtterance === utter) activeUtterance = null;
        };
        utter.onerror = (ev) => {
          if (activeUtterance === utter) activeUtterance = null;
          if (ev && (ev.error === 'canceled' || ev.error === 'interrupted')) return;
        };
        if (synth.paused) synth.resume();
        synth.speak(utter);
      };

      if (isIOS) {
        if (synth.speaking || synth.pending) synth.cancel();
        doSpeak();
      } else {
        synth.cancel();
        setTimeout(doSpeak, 30);
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  function speakViaOnlineTTS(text, slow = false, fallbackToWebSpeech = false) {
    if (!sharedTtsAudio) {
      if (fallbackToWebSpeech) speakViaWebSpeech(text, slow);
      return;
    }
    const encoded = encodeURIComponent(text);
    const speedParam = slow ? '&ttsspeed=0.24' : '';
    const urls = [
      `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=ja${speedParam}&q=${encoded}`,
      `https://dict.youdao.com/dictvoice?audio=${encoded}&le=jap`
    ];

    const tryPlay = (idx) => {
      if (idx >= urls.length) {
        if (fallbackToWebSpeech) {
          speakViaWebSpeech(text, slow);
        } else {
          showToast('Không phát được giọng đọc (kiểm tra mạng hoặc tắt chế độ Im lặng trên iPhone).');
        }
        return;
      }
      try {
        sharedTtsAudio.pause();
        const rate = idx === 0 ? 1.0 : (slow ? 0.62 : 1.0);
        sharedTtsAudio.defaultPlaybackRate = rate;
        sharedTtsAudio.src = urls[idx];
        sharedTtsAudio.onloadedmetadata = () => {
          sharedTtsAudio.playbackRate = rate;
        };
        sharedTtsAudio.onerror = () => tryPlay(idx + 1);
        const p = sharedTtsAudio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => tryPlay(idx + 1));
        }
      } catch (_) {
        tryPlay(idx + 1);
      }
    };

    tryPlay(0);
  }

  function speakJP(text, slow = false) {
    if (!text) return;
    const canonical = kanaByJp.get(text) || KANJI_READINGS[text] || text;
    const cleaned = canonical.replace(/[～〜・]/g, ' ').trim();
    if (!cleaned) return;

    // Trên iPhone: ưu tiên Online TTS MP3 trong trẻo (không bao giờ bị xung đột AVAudioSession gây rè/giật!)
    // Nếu mất mạng sẽ tự động chuyển về Web Speech (đã suspend AudioContext).
    if (isIOS) {
      speakViaOnlineTTS(cleaned, slow, true);
      return;
    }

    const voice = cachedJaVoice || loadJaVoice();
    if (voice && 'speechSynthesis' in window) {
      if (speakViaWebSpeech(cleaned, slow)) return;
    }

    speakViaOnlineTTS(cleaned, slow, false);
  }

  // --- STORAGE ---
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultProgress };
      const parsed = JSON.parse(raw);
      return {
        ...defaultProgress,
        ...parsed,
        statusById: parsed.statusById || {},
        wrongCounts: parsed.wrongCounts || {},
        completedStages: parsed.completedStages || {},
        grammarMastered: parsed.grammarMastered || {},
        kanjiMastered: parsed.kanjiMastered || {}
      };
    } catch (_) {
      return { ...defaultProgress };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function getStatus(id) {
    return state.statusById[id] || 'new';
  }

  function setStatus(id, status) {
    if (status === 'new') {
      delete state.statusById[id];
    } else {
      state.statusById[id] = status;
    }
    saveState();
  }

  function addXP(amount) {
    state.xp += amount;
    saveState();
    renderHeaderStats();
  }

  function getLevelInfo(xp) {
    const levels = [
      { min: 0, name: 'Lv.1 Tập sự' },
      { min: 150, name: 'Lv.2 Nhập môn' },
      { min: 400, name: 'Lv.3 Luyện tập' },
      { min: 800, name: 'Lv.4 Vững bước' },
      { min: 1500, name: 'Lv.5 Học giả' },
      { min: 2500, name: 'Lv.6 Tinh thông' },
      { min: 4000, name: 'Lv.7 Cao thủ N4' },
      { min: 6500, name: 'Lv.8 Đại sư N4' }
    ];
    let cur = levels[0];
    for (const lv of levels) {
      if (xp >= lv.min) cur = lv;
    }
    return cur;
  }

  // --- HELPERS ---
  const $ = (id) => document.getElementById(id);

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // --- FILTERING ---
  function getFilteredVocab() {
    if (customSubset && customSubset.length > 0) {
      return customSubset.slice();
    }
    const base = getActiveVocab();
    return base.filter((item, idx) => {
      const localPack = Math.floor(idx / 20) + 1;
      if (filter.pack !== 'all' && String(localPack) !== String(filter.pack)) return false;
      if (filter.topic !== 'all' && item.topic !== filter.topic) return false;
      const st = getStatus(item.id);
      if (filter.status === 'hot' && !HOT_VOCAB_IDS.has(item.id)) return false;
      if (filter.status === 'unmastered' && st === 'mastered') return false;
      if (filter.status === 'new' && st !== 'new') return false;
      if (filter.status === 'learning' && st !== 'learning') return false;
      if (filter.status === 'mastered' && st !== 'mastered') return false;
      return true;
    });
  }

  function populateFilters() {
    const base = getActiveVocab();
    const totalPacks = Math.ceil(base.length / 20);
    const packSel = $('filterPack');
    packSel.innerHTML = `<option value="all">Tất cả (${base.length} từ)</option>`;
    for (let p = 1; p <= totalPacks; p++) {
      const start = (p - 1) * 20 + 1;
      const end = Math.min(p * 20, base.length);
      packSel.innerHTML += `<option value="${p}">Bài ${p} (Từ ${start}–${end})</option>`;
    }

    const topicCounts = {};
    base.forEach((v) => {
      topicCounts[v.topic] = (topicCounts[v.topic] || 0) + 1;
    });
    const topics = Object.keys(topicCounts).sort((a, b) => topicCounts[b] - topicCounts[a]);

    const topicOpts = `<option value="all">Tất cả ${topics.length} chủ đề</option>` +
      topics.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)} (${topicCounts[t]})</option>`).join('');

    $('filterTopic').innerHTML = topicOpts;
    $('listTopicFilter').innerHTML = topicOpts;
  }

  function renderDeckSwitcher() {
    const dk = state.activeDeck || 'common';
    document.querySelectorAll('#deckPills .deck-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.deck === dk);
    });
  }

  function setActiveDeck(deck) {
    state.activeDeck = deck;
    saveState();
    customSubset = null;
    filter.pack = 'all';
    filter.topic = 'all';
    filter.status = 'all';
    quiz.selectedStages = [];
    listState.page = 1;
    renderDeckSwitcher();
    populateFilters();
    $('filterPack').value = 'all';
    $('filterTopic').value = 'all';
    $('filterStatus').value = 'all';
    updateFilterUI();

    if (currentTab === 'dashboard') renderDashboard();
    else if (currentTab === 'flashcard') initFlashcardSession(false);
    else if (currentTab === 'quiz') showQuizSetup();
    else if (currentTab === 'match') startMatchGame();
    else if (currentTab === 'list') renderVocabList();
  }

  function updateFilterUI() {
    const pool = getFilteredVocab();
    if (customSubset) {
      $('filterCount').textContent = `Chế độ ôn ${pool.length} từ sai`;
    } else {
      $('filterCount').textContent = `${pool.length} từ phù hợp`;
    }
    updateQuizPoolInfo();
  }

  function onFilterChange() {
    customSubset = null;
    filter.pack = $('filterPack').value;
    filter.topic = $('filterTopic').value;
    filter.status = $('filterStatus').value;
    updateFilterUI();
    if (currentTab === 'flashcard') initFlashcardSession(false);
    if (currentTab === 'match') startMatchGame();
  }

  // --- HEADER & THEME ---
  function renderHeaderStats() {
    const lv = getLevelInfo(state.xp);
    $('levelBadge').textContent = lv.name;
    $('xpDisplay').textContent = `${state.xp} XP`;
    $('streakDisplay').textContent = `${state.streak}`;
    const btnSound = $('btnSound');
    btnSound.classList.toggle('is-muted', !state.sound);
    btnSound.setAttribute('aria-pressed', String(Boolean(state.sound)));
    btnSound.setAttribute('aria-label', state.sound ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng');
    const btnTheme = $('btnTheme');
    btnTheme.setAttribute('aria-pressed', String(state.theme === 'light'));
    btnTheme.setAttribute('aria-label', state.theme === 'light' ? 'Chuyển sang giao diện Tối' : 'Chuyển sang giao diện Sáng');
    document.documentElement.setAttribute('data-theme', state.theme);
  }

  // --- NAVIGATION ---
  function switchTab(tab) {
    currentTab = tab;
    track('tab_switch', { tab });
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      const isAct = btn.dataset.tab === tab;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', String(isAct));
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `tab-${tab}`);
    });

    const showFilter = ['flashcard', 'quiz', 'match'].includes(tab);
    $('filterBar').classList.toggle('hidden', !showFilter);
    $('deckSwitcher').classList.toggle('hidden', tab === 'radicals' || tab === 'grammar');
    updateFilterUI();

    if (tab === 'dashboard') {
      renderDashboard();
    } else if (tab === 'flashcard') {
      initFlashcardSession(false);
    } else if (tab === 'quiz') {
      if ($('quizPlay').classList.contains('hidden')) {
        showQuizSetup();
      }
    } else if (tab === 'match') {
      startMatchGame();
    } else if (tab === 'radicals') {
      renderRadicalsExplorer();
      if (radState.mode === 'game' && !radState.gameCurrent) nextRadGameQuestion();
    } else if (tab === 'grammar') {
      renderGrammarTab();
    } else if (tab === 'list') {
      renderVocabList();
    }
  }

  // --- DASHBOARD ---
  function renderDashboard() {
    const base = getActiveVocab();
    let mastered = 0;
    let learning = 0;
    base.forEach((v) => {
      const st = getStatus(v.id);
      if (st === 'mastered') mastered++;
      else if (st === 'learning') learning++;
    });
    const total = base.length;
    const newCount = total - mastered - learning;
    const pct = total ? Math.round((mastered / total) * 100) : 0;

    $('dashPercent').textContent = `${pct}%`;
    $('dashBarMastered').style.width = `${(mastered / total) * 100}%`;
    $('dashBarLearning').style.width = `${(learning / total) * 100}%`;
    $('dashMastered').textContent = mastered;
    $('dashLearning').textContent = learning;
    $('dashNew').textContent = newCount;

    const acc = state.quizTotal > 0 ? Math.round((state.quizCorrect / state.quizTotal) * 100) : 0;
    $('dashAccuracy').textContent = `${acc}%`;

    // Find next unmastered pack
    const totalPacks = Math.ceil(total / 20);
    let nextPack = 1;
    for (let p = 1; p <= totalPacks; p++) {
      const items = base.slice((p - 1) * 20, p * 20);
      if (items.some((v) => getStatus(v.id) !== 'mastered')) {
        nextPack = p;
        break;
      }
    }
    const pStart = (nextPack - 1) * 20 + 1;
    const pEnd = Math.min(nextPack * 20, total);
    $('quickFcDesc').textContent = `Bài ${nextPack} (Từ ${pStart}–${pEnd})`;
    $('btnQuickFlashcard').dataset.pack = nextPack;

    $('quickReviewDesc').textContent = learning > 0
      ? `Hiện có ${learning} từ đang ôn / hay sai`
      : 'Chưa có từ yếu — hãy học thêm nhé!';

    const grid = $('packsGrid');
    let html = '';
    for (let p = 1; p <= totalPacks; p++) {
      const items = base.slice((p - 1) * 20, p * 20);
      const m = items.filter((v) => getStatus(v.id) === 'mastered').length;
      const l = items.filter((v) => getStatus(v.id) === 'learning').length;
      const s = (p - 1) * 20 + 1;
      const e = Math.min(p * 20, total);
      const isDone = m === items.length;
      html += `
        <div class="pack-tile ${isDone ? 'done' : ''}">
          <div class="pack-tile-top">
            <span>Bài ${p} ${isDone ? '✅' : ''}</span>
            <span class="pack-range">${m}/${items.length}</span>
          </div>
          <div class="pack-range">Từ ${s} – ${e}</div>
          <div class="pack-bar">
            <div class="progress-fill mastered" style="width:${(m / items.length) * 100}%"></div>
            <div class="progress-fill learning" style="width:${(l / items.length) * 100}%"></div>
          </div>
          <div class="pack-actions">
            <button class="pack-mini-btn" data-pack-fc="${p}">🃏 Thẻ</button>
            <button class="pack-mini-btn" data-pack-qz="${p}">🎯 Thi</button>
          </div>
        </div>
      `;
    }
    grid.innerHTML = html;
  }

  // --- FLASHCARD (CHIA THEO CHẶNG) ---
  function buildFlashcardStages() {
    const pool = getFilteredVocab();
    const stages = [];
    for (let i = 0; i < pool.length; i += fc.chunkSize) {
      stages.push(pool.slice(i, i + fc.chunkSize));
    }
    fc.stages = stages;
    return stages;
  }

  function showFlashcardMap() {
    const stages = buildFlashcardStages();
    $('fcToolbar').classList.add('hidden');
    $('fcStage').classList.add('hidden');
    $('fcDone').classList.add('hidden');

    if (stages.length === 0) {
      $('fcRoadmap').classList.add('hidden');
      $('fcEmpty').classList.remove('hidden');
      return;
    }

    $('fcEmpty').classList.add('hidden');
    $('fcRoadmap').classList.remove('hidden');

    const fullMode = isUnfilteredFullVocab();
    const isStageDone = (items, idx) =>
      items.every((v) => getStatus(v.id) === 'mastered') || (fullMode && isGlobalStageCompleted(idx, fc.chunkSize));

    // Tìm chặng đầu tiên chưa hoàn thành
    let nextIdx = 0;
    for (let i = 0; i < stages.length; i++) {
      if (!isStageDone(stages[i], i)) {
        nextIdx = i;
        break;
      }
    }

    const totalWords = stages.reduce((acc, s) => acc + s.length, 0);
    const doneStages = stages.filter((s, i) => isStageDone(s, i)).length;
    $('fcRoadmapDesc').textContent = `${totalWords} từ được chia thành ${stages.length} chặng (${fc.chunkSize} từ/chặng) • Đã hoàn thành ${doneStages}/${stages.length} chặng.`;

    const contBtn = $('fcContinueStageBtn');
    contBtn.dataset.stageIdx = nextIdx;
    contBtn.textContent = doneStages === stages.length
      ? `🔁 Ôn lại Chặng 1`
      : `▶ Học tiếp Chặng ${nextIdx + 1}`;

    const grid = $('fcStagesGrid');
    grid.innerHTML = stages.map((items, idx) => {
      const m = items.filter((v) => getStatus(v.id) === 'mastered').length;
      const l = items.filter((v) => getStatus(v.id) === 'learning').length;
      const isDone = isStageDone(items, idx);
      const isCurrent = idx === nextIdx && !isDone;
      const firstId = items[0].id;
      const lastId = items[items.length - 1].id;
      const preview = items.slice(0, 3).map((v) => v.jp).join('・');
      return `
        <button class="stage-card ${isDone ? 'is-done' : ''} ${isCurrent ? 'is-current' : ''}" data-stage-idx="${idx}">
          <div class="stage-card-top">
            <span>Chặng ${idx + 1} ${isDone ? '✅' : isCurrent ? '🔥' : ''}</span>
            <span class="stage-card-range">${m}/${items.length}</span>
          </div>
          <div class="stage-card-range">Từ #${firstId} – #${lastId} (${items.length} từ)</div>
          <div class="pack-bar">
            <div class="progress-fill mastered" style="width:${(m / items.length) * 100}%"></div>
            <div class="progress-fill learning" style="width:${(l / items.length) * 100}%"></div>
          </div>
          <div class="stage-card-preview">${escapeHtml(preview)}</div>
        </button>
      `;
    }).join('');
  }

  function startFlashcardStage(stageIdx, doShuffle = false) {
    if (fc.stages.length === 0) buildFlashcardStages();
    if (fc.stages.length === 0) {
      showFlashcardMap();
      return;
    }
    fc.stageIdx = Math.max(0, Math.min(stageIdx, fc.stages.length - 1));
    fc.currentStageItems = fc.stages[fc.stageIdx].slice();
    fc.deck = doShuffle ? shuffle(fc.currentStageItems) : fc.currentStageItems.slice();
    fc.index = 0;
    fc.flipped = false;
    fc.againCount = 0;
    fc.masteredInSession = 0;

    $('fcRoadmap').classList.add('hidden');
    $('fcEmpty').classList.add('hidden');
    $('fcDone').classList.add('hidden');
    $('fcToolbar').classList.remove('hidden');
    $('fcStage').classList.remove('hidden');
    $('fcStageBadge').textContent = `Chặng ${fc.stageIdx + 1} / ${fc.stages.length}`;
    renderFlashcard();
  }

  function initFlashcardSession(doShuffle = false) {
    const stages = buildFlashcardStages();
    if (stages.length === 0) {
      showFlashcardMap();
      return;
    }
    // Nếu đang ôn tập subset nhỏ (ví dụ từ sai của Quiz) -> vào học luôn
    if (customSubset && customSubset.length > 0 && stages.length === 1) {
      startFlashcardStage(0, doShuffle);
      return;
    }
    showFlashcardMap();
  }

  function getStageStorageKey(size = fc.chunkSize) {
    return `${state.activeDeck || 'common'}_${size}`;
  }

  function getAllVocabStages(size = fc.chunkSize) {
    const base = getActiveVocab();
    const stages = [];
    for (let i = 0; i < base.length; i += size) {
      stages.push(base.slice(i, i + size));
    }
    return stages;
  }

  function isGlobalStageCompleted(stageIdx, size = fc.chunkSize) {
    const key = getStageStorageKey(size);
    const legacyKey = String(size);
    const dk = state.activeDeck || 'common';
    const saved =
      (Array.isArray(state.completedStages[key]) && state.completedStages[key].includes(stageIdx)) ||
      (dk !== 'common' && Array.isArray(state.completedStages[legacyKey]) && state.completedStages[legacyKey].includes(stageIdx));
    if (saved) return true;
    const base = getActiveVocab();
    const start = stageIdx * size;
    const slice = base.slice(start, start + size);
    return slice.length > 0 && slice.every((v) => getStatus(v.id) === 'mastered');
  }

  function getCompletedStageIndices(size = fc.chunkSize) {
    const base = getActiveVocab();
    const total = Math.ceil(base.length / size);
    const list = [];
    for (let i = 0; i < total; i++) {
      if (isGlobalStageCompleted(i, size)) list.push(i);
    }
    return list;
  }

  function markStageCompleted(stageIdx, size = fc.chunkSize) {
    const key = getStageStorageKey(size);
    if (!Array.isArray(state.completedStages[key])) state.completedStages[key] = [];
    if (!state.completedStages[key].includes(stageIdx)) {
      state.completedStages[key].push(stageIdx);
      state.completedStages[key].sort((a, b) => a - b);
      saveState();
    }
  }

  function isUnfilteredFullVocab() {
    return !customSubset && filter.pack === 'all' && filter.topic === 'all' && filter.status === 'all';
  }

  function renderFlashcard() {
    if (fc.index >= fc.deck.length) {
      $('fcStage').classList.add('hidden');
      $('fcDone').classList.remove('hidden');
      if (isUnfilteredFullVocab()) {
        markStageCompleted(fc.stageIdx, fc.chunkSize);
      } else if (fc.currentStageItems.length > 0) {
        // Nếu chặng hiện tại khớp đúng 1 chặng gốc theo ID, cũng đánh dấu hoàn thành chặng gốc đó
        const firstIdx = fc.currentStageItems[0].id - 1;
        if (firstIdx % fc.chunkSize === 0 && fc.currentStageItems.length <= fc.chunkSize) {
          markStageCompleted(Math.floor(firstIdx / fc.chunkSize), fc.chunkSize);
        }
      }
      const hasNext = fc.stageIdx + 1 < fc.stages.length;
      $('fcDoneTitle').textContent = `Hoàn thành Chặng ${fc.stageIdx + 1} / ${fc.stages.length}!`;
      $('fcDoneSummary').textContent = `Bạn đã đánh dấu thuộc ${fc.masteredInSession} thẻ trong chặng này (+20 XP thưởng hoàn thành chặng).`;
      const nextBtn = $('fcNextStage');
      nextBtn.classList.toggle('hidden', !hasNext);
      if (hasNext) {
        nextBtn.textContent = `🚀 Sang Chặng ${fc.stageIdx + 2} →`;
      }
      addXP(20);
      sfxWin();
      track('stage_completed', {
        stage: fc.stageIdx + 1,
        chunk_size: fc.chunkSize,
        deck: state.activeDeck || 'common',
        mastered_in_session: fc.masteredInSession
      });
      return;
    }

    const item = fc.deck[fc.index];
    const showKana = $('fcShowKana').checked;
    const showRomaji = $('fcShowRomaji').checked;
    const reverse = $('fcReverse').checked;
    const st = getStatus(item.id);

    fc.flipped = false;
    $('fcCard').classList.remove('flipped');

    $('fcCounter').textContent = `${fc.index + 1} / ${fc.deck.length}`;
    $('fcTopicBadge').textContent = item.topic;
    const stBadge = $('fcStatusBadge');
    stBadge.className = `badge status-${st}`;
    stBadge.textContent = st === 'mastered' ? 'Đã thuộc' : st === 'learning' ? 'Đang ôn' : 'Chưa học';

    const pct = (fc.index / fc.deck.length) * 100;
    $('fcProgressBar').style.width = `${pct}%`;

    $('fcFrontId').textContent = `#${item.id} • Bài ${item.pack}`;
    $('fcBackId').textContent = `#${item.id} • Bài ${item.pack}`;
    const isHot = HOT_VOCAB_IDS.has(item.id);
    if ($('fcFrontHotBadge')) $('fcFrontHotBadge').classList.toggle('hidden', !isHot);
    if ($('fcBackHotBadge')) $('fcBackHotBadge').classList.toggle('hidden', !isHot);

    if (!reverse) {
      $('fcFrontKana').textContent = (showKana && item.kana !== item.jp) ? item.kana : '';
      $('fcFrontMain').textContent = item.jp;
      $('fcFrontRomaji').textContent = showRomaji ? item.romaji : '';
    } else {
      $('fcFrontKana').textContent = 'Nghĩa tiếng Việt';
      $('fcFrontMain').textContent = item.meaning;
      $('fcFrontRomaji').textContent = '';
    }

    $('fcBackJp').textContent = item.jp;
    $('fcBackKana').textContent = `${item.kana}  •  ${item.romaji}`;
    $('fcBackMeaning').textContent = item.meaning;
    const verbHint = getVerbPolarityHint(item.jp);
    const noteText = [item.note ? `💡 ${item.note}` : '', verbHint].filter(Boolean).join('  •  ');
    $('fcBackNote').textContent = noteText;
    $('fcBackNote').classList.toggle('hidden', !noteText);

    const ex = VOCAB_SENTENCES[item.id];
    const exBox = $('fcExBox');
    if (exBox) {
      if (ex) {
        exBox.classList.remove('hidden');
        $('fcExJp').textContent = ex.jp;
        $('fcExKana').textContent = ex.kana;
        $('fcExVi').textContent = ex.vi;
        if ($('fcExSpeakBtn')) $('fcExSpeakBtn').dataset.speak = ex.jp;
      } else {
        exBox.classList.add('hidden');
      }
    }

    const kList = extractKanjiList(item.jp);
    const kBox = $('fcKanjiBox');
    if (kList.length > 0) {
      kBox.classList.remove('hidden');
      kBox.innerHTML = kList.map((k) => {
        const [hv, m, rk, parts] = KANJI[k];
        const rInfo = RADICALS[rk];
        const rhyme = typeof window.getHvRhymeRule === 'function' ? window.getHvRhymeRule(hv) : null;
        return `
          <div class="kanji-chip-row">
            <span class="kanji-glyph-tag">${k}</span>
            <div>
              <span class="kanji-hv">${escapeHtml(hv)}</span>${rhyme ? `<span class="rhyme-badge" title="${escapeHtml(rhyme.tip)}">🔮 ${escapeHtml(rhyme.jpHint)}</span>` : ''} (${escapeHtml(m)}) •
              <button type="button" class="rad-link-btn" data-open-rad="${escapeHtml(rk)}" title="Xem tất cả Kanji bộ ${escapeHtml(rInfo ? rInfo.name : rk)}">Bộ ${escapeHtml(rk)} ${rInfo ? escapeHtml(rInfo.name.split(' ')[0]) : ''}</button>
              <span class="muted"> — ${escapeHtml(parts)}</span>
            </div>
          </div>
        `;
      }).join('');
    } else {
      kBox.classList.add('hidden');
      kBox.innerHTML = '';
    }

    if ($('fcAutoSpeak').checked && !reverse) {
      speakJP(item.jp, $('fcSlowSpeak').checked);
    }
  }

  function flipFlashcard() {
    if (fc.deck.length === 0 || fc.index >= fc.deck.length) return;
    fc.flipped = !fc.flipped;
    $('fcCard').classList.toggle('flipped', fc.flipped);
    sfxFlip();
    if (fc.flipped && $('fcReverse').checked && $('fcAutoSpeak').checked) {
      speakJP(fc.deck[fc.index].jp, $('fcSlowSpeak').checked);
    }
  }

  function rateFlashcard(rating) {
    if (fc.deck.length === 0 || fc.index >= fc.deck.length) return;
    const item = fc.deck[fc.index];
    if (rating === 'again') {
      setStatus(item.id, 'learning');
      state.wrongCounts[item.id] = (state.wrongCounts[item.id] || 0) + 1;
      state.streak = 0;
      saveState();
      // Đưa lại thẻ vào sau 3 thẻ để ôn ngay trong phiên
      const insertAt = Math.min(fc.index + 4, fc.deck.length);
      fc.deck.splice(insertAt, 0, item);
      fc.againCount++;
      sfxWrong();
      showToast('Đã đưa lại vào hàng đợi để ôn ngay!');
    } else if (rating === 'hard') {
      setStatus(item.id, 'learning');
      addXP(4);
      playTone(440, 0.1, 'sine', 0.06);
    } else if (rating === 'good') {
      setStatus(item.id, 'mastered');
      state.streak++;
      fc.masteredInSession++;
      addXP(10);
      sfxCorrect();
      track('flashcard_mastered', { word_id: item.id, deck: state.activeDeck || 'common' });
    }
    renderHeaderStats();
    fc.index++;
    renderFlashcard();
  }

  // --- QUIZ ---
  function renderQuizStagesPicker() {
    const picker = $('quizStagesPicker');
    if (quiz.source !== 'completed_stages') {
      picker.classList.add('hidden');
      updateQuizPoolInfo();
      return;
    }
    picker.classList.remove('hidden');

    const completed = getCompletedStageIndices(fc.chunkSize);
    // Giữ các chặng hợp lệ đang được chọn; nếu chưa chọn gì mà có chặng hoàn thành -> tự chọn tất cả
    quiz.selectedStages = quiz.selectedStages.filter((i) => completed.includes(i));
    if (quiz.selectedStages.length === 0 && completed.length > 0) {
      quiz.selectedStages = completed.slice();
    }

    const chipsEl = $('qspChips');
    const emptyEl = $('qspEmpty');
    const headActions = picker.querySelector('.qsp-actions');

    if (completed.length === 0) {
      $('qspSummary').textContent = `Chưa hoàn thành chặng nào (${fc.chunkSize} từ/chặng)`;
      chipsEl.innerHTML = '';
      emptyEl.classList.remove('hidden');
      if (headActions) headActions.classList.add('hidden');
    } else {
      emptyEl.classList.add('hidden');
      if (headActions) headActions.classList.remove('hidden');
      const allStages = getAllVocabStages(fc.chunkSize);
      const totalWords = completed.reduce((acc, idx) => acc + (allStages[idx] ? allStages[idx].length : 0), 0);
      $('qspSummary').textContent = `Đã hoàn thành ${completed.length} chặng (${totalWords} từ, ${fc.chunkSize} từ/chặng). Chọn các chặng muốn thi:`;
      chipsEl.innerHTML = completed.map((idx) => {
        const items = allStages[idx] || [];
        const sId = items[0] ? items[0].id : 0;
        const eId = items[items.length - 1] ? items[items.length - 1].id : 0;
        const isSel = quiz.selectedStages.includes(idx);
        return `
          <button type="button" class="qsp-chip ${isSel ? 'selected' : ''}" data-qsp-idx="${idx}">
            ${isSel ? '✅' : '⬜'} Chặng ${idx + 1} (#${sId}–${eId})
          </button>
        `;
      }).join('');
    }
    updateQuizPoolInfo();
  }

  function getQuizPool() {
    if (quiz.source === 'completed_stages') {
      const allStages = getAllVocabStages(fc.chunkSize);
      const result = [];
      quiz.selectedStages.forEach((idx) => {
        if (allStages[idx]) result.push(...allStages[idx]);
      });
      return result;
    }
    return getFilteredVocab();
  }

  function updateQuizPoolInfo() {
    const infoEl = $('quizPoolInfo');
    if (!infoEl) return;
    if (quiz.source === 'vocab_context') {
      infoEl.textContent = `Bộ ${VOCAB_CONTEXT_QUESTIONS.length} câu luyện Từ vựng trong câu JLPT N4 (Mondai 3 điền từ, Mondai 4 đồng nghĩa, Mondai 5 dùng đúng từ)`;
      return;
    }
    if (quiz.source === 'jlpt_traps') {
      infoEl.textContent = `Bộ ${JLPT_TRAPS.length} câu bẫy thi thật JLPT N4 (Trường âm, Biến âm っ, Tự/Tha động từ, Cặp ngữ pháp)`;
      return;
    }
    if (quiz.source === 'completed_stages') {
      const completed = getCompletedStageIndices(fc.chunkSize);
      const pool = getQuizPool();
      if (completed.length === 0) {
        infoEl.textContent = 'Chưa có chặng nào hoàn thành — hãy học Flashcard hoặc chuyển sang "Theo bộ lọc phía trên"';
      } else {
        infoEl.textContent = `Đang chọn ${quiz.selectedStages.length}/${completed.length} chặng đã hoàn thành (${pool.length} từ)`;
      }
    } else {
      const pool = getFilteredVocab();
      infoEl.textContent = `Đang có ${pool.length} từ trong bộ lọc hiện tại`;
    }
  }

  function showQuizSetup() {
    stopQuizTimer();
    $('quizSetup').classList.remove('hidden');
    $('quizPlay').classList.add('hidden');
    $('quizResult').classList.add('hidden');
    updateFilterUI();
    renderQuizStagesPicker();
  }

  function stopQuizTimer() {
    if (quiz.timerId) {
      clearInterval(quiz.timerId);
      quiz.timerId = null;
    }
  }

  function startQuiz(overridePool = null) {
    if (!overridePool && quiz.source === 'vocab_context') {
      const ctxPool = shuffle(VOCAB_CONTEXT_QUESTIONS);
      const limit = quiz.count === 'all' ? ctxPool.length : Math.min(parseInt(quiz.count, 10), ctxPool.length);
      quiz.questions = ctxPool.slice(0, limit).map((c, i) => ({
        isContext: true,
        ctx: c,
        item: { id: 95000 + i, jp: c.speak, kana: c.answer, meaning: c.prompt, topic: c.tag },
        qType: 'vocab_context',
        choices: shuffle([c.answer, ...c.distractors])
      }));
      quiz.index = 0;
      quiz.score = 0;
      quiz.combo = 0;
      quiz.maxCombo = 0;
      quiz.lives = 3;
      quiz.answered = false;
      quiz.wrongItems = [];
      quiz.startTime = Date.now();
      $('quizSetup').classList.add('hidden');
      $('quizResult').classList.add('hidden');
      $('quizPlay').classList.remove('hidden');
      $('quizLivesWrap').classList.toggle('hidden', quiz.mode !== 'challenge');
      stopQuizTimer();
      quiz.timerId = setInterval(() => {
        const sec = Math.floor((Date.now() - quiz.startTime) / 1000);
        $('quizTimerText').textContent = formatTime(sec);
      }, 500);
      renderQuizQuestion();
      return;
    }

    if (!overridePool && quiz.source === 'jlpt_traps') {
      const traps = shuffle(JLPT_TRAPS);
      const limit = quiz.count === 'all' ? traps.length : Math.min(parseInt(quiz.count, 10), traps.length);
      quiz.questions = traps.slice(0, limit).map((t, i) => ({
        isTrap: true,
        trap: t,
        item: { id: 90000 + i, jp: t.speak, kana: t.answer, meaning: t.prompt, topic: t.tag },
        qType: 'jlpt_trap',
        choices: shuffle([t.answer, ...t.distractors])
      }));
      quiz.index = 0;
      quiz.score = 0;
      quiz.combo = 0;
      quiz.maxCombo = 0;
      quiz.lives = 3;
      quiz.answered = false;
      quiz.wrongItems = [];
      quiz.startTime = Date.now();
      $('quizSetup').classList.add('hidden');
      $('quizResult').classList.add('hidden');
      $('quizPlay').classList.remove('hidden');
      $('quizLivesWrap').classList.toggle('hidden', quiz.mode !== 'challenge');
      stopQuizTimer();
      quiz.timerId = setInterval(() => {
        const sec = Math.floor((Date.now() - quiz.startTime) / 1000);
        $('quizTimerText').textContent = formatTime(sec);
      }, 500);
      renderQuizQuestion();
      return;
    }

    const pool = overridePool ? overridePool.slice() : getQuizPool();
    if (pool.length < 4) {
      showToast(
        quiz.source === 'completed_stages' && !overridePool
          ? 'Hãy hoàn thành và chọn ít nhất 1 chặng Flashcard (hoặc chuyển sang "Theo bộ lọc phía trên")!'
          : 'Cần ít nhất 4 từ để chơi Trắc nghiệm!'
      );
      return;
    }

    const shuffled = shuffle(pool);
    const limit = quiz.count === 'all' ? shuffled.length : Math.min(parseInt(quiz.count, 10), shuffled.length);
    const chosen = shuffled.slice(0, limit);

    quiz.questions = chosen.map((item) => buildQuizQuestion(item, quiz.type));
    quiz.index = 0;
    quiz.score = 0;
    quiz.combo = 0;
    quiz.maxCombo = 0;
    quiz.lives = 3;
    quiz.answered = false;
    quiz.wrongItems = [];
    quiz.startTime = Date.now();

    $('quizSetup').classList.add('hidden');
    $('quizResult').classList.add('hidden');
    $('quizPlay').classList.remove('hidden');
    $('quizLivesWrap').classList.toggle('hidden', quiz.mode !== 'challenge');

    stopQuizTimer();
    quiz.timerId = setInterval(() => {
      const sec = Math.floor((Date.now() - quiz.startTime) / 1000);
      $('quizTimerText').textContent = formatTime(sec);
    }, 500);

    renderQuizQuestion();
  }

  function buildQuizQuestion(item, modeType) {
    let qType = modeType;
    if (qType === 'mixed') {
      const types = ['jp2vi', 'vi2jp', 'kanji2kana', 'audio2vi'];
      qType = types[Math.floor(Math.random() * types.length)];
    }
    if (qType === 'kanji2kana' && item.jp === item.kana) {
      // Nếu từ đó vốn không có Kanji, ưu tiên chuyển sang jp2vi để tránh câu hỏi quá hiển nhiên
      qType = 'jp2vi';
    }

    // Chọn 3 đáp án nhiễu (ưu tiên cùng chủ đề trước cho khó & chất lượng)
    const sameTopic = VOCAB.filter((v) => v.id !== item.id && v.topic === item.topic && v.meaning !== item.meaning && v.kana !== item.kana);
    const others = VOCAB.filter((v) => v.id !== item.id && v.topic !== item.topic && v.meaning !== item.meaning && v.kana !== item.kana);
    const distractors = shuffle(sameTopic).slice(0, 2);
    const rest = shuffle(others).slice(0, 3 - distractors.length);
    const allChoices = shuffle([item, ...distractors, ...rest]).slice(0, 4);

    return { item, qType, choices: allChoices };
  }

  function renderQuizQuestion() {
    if (quiz.index >= quiz.questions.length || (quiz.mode === 'challenge' && quiz.lives <= 0)) {
      finishQuiz();
      return;
    }

    const q = quiz.questions[quiz.index];
    const item = q.item;
    quiz.answered = false;

    $('quizProgressText').textContent = `${quiz.index + 1} / ${quiz.questions.length}`;
    $('quizScoreText').textContent = quiz.score;
    $('quizComboText').textContent = `🔥 ${quiz.combo}`;
    $('quizLivesText').textContent = '❤️'.repeat(Math.max(0, quiz.lives)) + '🖤'.repeat(Math.max(0, 3 - quiz.lives));
    $('quizProgressBar').style.width = `${(quiz.index / quiz.questions.length) * 100}%`;

    if (q.isContext) {
      $('quizQTypeBadge').textContent = '📝 Từ trong câu JLPT';
      $('quizQTopicBadge').textContent = q.ctx.tag;
      $('quizPromptSub').textContent = q.ctx.sub || 'Chọn đáp án đúng nhất theo ngữ cảnh câu:';
      $('quizPromptMain').textContent = q.ctx.prompt;
      $('quizSpeakBtn').classList.add('hidden');
      $('quizOptions').innerHTML = q.choices.map((ansStr, idx) => `
        <button class="quiz-opt jp" data-choice-val="${escapeHtml(ansStr)}">
          <span class="opt-key">${idx + 1}</span>
          <span>${escapeHtml(ansStr)}</span>
        </button>
      `).join('');
      $('quizFeedback').classList.add('hidden');
      return;
    }

    if (q.isTrap) {
      $('quizQTypeBadge').textContent = '⚡ Bẫy JLPT N4';
      $('quizQTopicBadge').textContent = q.trap.tag;
      $('quizPromptSub').textContent = 'Áp dụng 5 công thức giải đề JLPT N4 để chọn đáp án đúng:';
      $('quizPromptMain').textContent = q.trap.prompt;
      $('quizSpeakBtn').classList.add('hidden');
      $('quizOptions').innerHTML = q.choices.map((ansStr, idx) => `
        <button class="quiz-opt jp" data-choice-val="${escapeHtml(ansStr)}">
          <span class="opt-key">${idx + 1}</span>
          <span>${escapeHtml(ansStr)}</span>
        </button>
      `).join('');
      $('quizFeedback').classList.add('hidden');
      return;
    }

    const typeLabels = {
      jp2vi: 'Nhật → Nghĩa Việt',
      vi2jp: 'Việt → Tiếng Nhật',
      kanji2kana: 'Kanji → Cách đọc Hiragana',
      audio2vi: '🔊 Nghe phát âm → Chọn nghĩa'
    };
    $('quizQTypeBadge').textContent = typeLabels[q.qType] || 'Trắc nghiệm';
    $('quizQTopicBadge').textContent = item.topic;

    const speakBtn = $('quizSpeakBtn');
    if (q.qType === 'jp2vi') {
      $('quizPromptSub').textContent = item.kana !== item.jp ? item.kana : '';
      $('quizPromptMain').textContent = item.jp;
      speakBtn.classList.remove('hidden');
    } else if (q.qType === 'vi2jp') {
      $('quizPromptSub').textContent = 'Chọn từ tiếng Nhật tương ứng:';
      $('quizPromptMain').textContent = item.meaning;
      speakBtn.classList.add('hidden');
    } else if (q.qType === 'kanji2kana') {
      $('quizPromptSub').textContent = `Nghĩa: ${item.meaning}`;
      $('quizPromptMain').textContent = item.jp;
      speakBtn.classList.add('hidden');
    } else if (q.qType === 'audio2vi') {
      $('quizPromptSub').textContent = 'Lắng nghe và chọn nghĩa tiếng Việt đúng';
      $('quizPromptMain').textContent = '🎧 Nghe âm thanh...';
      speakBtn.classList.remove('hidden');
      speakJP(item.jp, false);
    }

    const optsEl = $('quizOptions');
    optsEl.innerHTML = q.choices.map((c, idx) => {
      let label = c.meaning;
      if (q.qType === 'vi2jp') label = c.jp;
      else if (q.qType === 'kanji2kana') label = c.kana;
      return `
        <button class="quiz-opt" data-choice-id="${c.id}">
          <span class="opt-key">${idx + 1}</span>
          <span>${escapeHtml(label)}</span>
        </button>
      `;
    }).join('');

    $('quizFeedback').classList.add('hidden');
  }

  function handleQuizAnswer(choiceId, choiceVal = null) {
    if (quiz.answered) return;
    quiz.answered = true;

    const q = quiz.questions[quiz.index];
    if (q.isContext) {
      const isCorrect = choiceVal === q.ctx.answer;
      state.quizTotal++;
      if (isCorrect) {
        state.quizCorrect++;
        quiz.combo++;
        if (quiz.combo > quiz.maxCombo) quiz.maxCombo = quiz.combo;
        quiz.score += 10 + Math.min(quiz.combo * 2, 20);
        state.streak++;
        addXP(12);
        sfxCorrect();
      } else {
        quiz.combo = 0;
        state.streak = 0;
        quiz.wrongItems.push(q.item);
        if (quiz.mode === 'challenge') quiz.lives--;
        saveState();
        renderHeaderStats();
        sfxWrong();
      }
      document.querySelectorAll('#quizOptions .quiz-opt').forEach((btn) => {
        btn.disabled = true;
        if (btn.dataset.choiceVal === q.ctx.answer) btn.classList.add('correct');
        else if (btn.dataset.choiceVal === choiceVal && !isCorrect) btn.classList.add('wrong');
      });
      $('quizScoreText').textContent = quiz.score;
      $('quizComboText').textContent = `🔥 ${quiz.combo}`;
      $('quizLivesText').textContent = '❤️'.repeat(Math.max(0, quiz.lives)) + '🖤'.repeat(Math.max(0, 3 - quiz.lives));
      const fb = $('quizFeedback');
      fb.classList.remove('hidden', 'is-wrong');
      if (!isCorrect) fb.classList.add('is-wrong');
      $('fbTitle').textContent = isCorrect ? '✅ Chính xác chuẩn JLPT!' : `❌ Đáp án đúng: ${q.ctx.answer}`;
      $('fbDetail').innerHTML = `<div class="jp" style="font-weight:700; margin-bottom:3px;">${escapeHtml(q.ctx.speak)}</div><div class="muted" style="margin-bottom:4px;">${escapeHtml(q.ctx.vi)}</div>💡 <strong>Mẹo nhớ:</strong> ${escapeHtml(q.ctx.tip)}`;
      $('fbKanji').classList.add('hidden');
      speakJP(q.ctx.speak, false);
      return;
    }

    if (q.isTrap) {
      const isCorrect = choiceVal === q.trap.answer;
      state.quizTotal++;
      if (isCorrect) {
        state.quizCorrect++;
        quiz.combo++;
        if (quiz.combo > quiz.maxCombo) quiz.maxCombo = quiz.combo;
        quiz.score += 10 + Math.min(quiz.combo * 2, 20);
        state.streak++;
        addXP(12);
        sfxCorrect();
      } else {
        quiz.combo = 0;
        state.streak = 0;
        quiz.wrongItems.push(q.item);
        if (quiz.mode === 'challenge') quiz.lives--;
        saveState();
        renderHeaderStats();
        sfxWrong();
      }
      document.querySelectorAll('#quizOptions .quiz-opt').forEach((btn) => {
        btn.disabled = true;
        if (btn.dataset.choiceVal === q.trap.answer) btn.classList.add('correct');
        else if (btn.dataset.choiceVal === choiceVal && !isCorrect) btn.classList.add('wrong');
      });
      $('quizScoreText').textContent = quiz.score;
      $('quizComboText').textContent = `🔥 ${quiz.combo}`;
      $('quizLivesText').textContent = '❤️'.repeat(Math.max(0, quiz.lives)) + '🖤'.repeat(Math.max(0, 3 - quiz.lives));
      const fb = $('quizFeedback');
      fb.classList.remove('hidden', 'is-wrong');
      if (!isCorrect) fb.classList.add('is-wrong');
      $('fbTitle').textContent = isCorrect ? '✅ Chuẩn bài JLPT!' : `❌ Đáp án đúng: ${q.trap.answer}`;
      $('fbDetail').innerHTML = `⚡ <strong>Quy tắc giải đề:</strong> ${escapeHtml(q.trap.rule)}`;
      $('fbKanji').classList.add('hidden');
      speakJP(q.trap.speak, false);
      return;
    }

    const item = q.item;
    const isCorrect = Number(choiceId) === item.id;

    state.quizTotal++;
    if (isCorrect) {
      state.quizCorrect++;
      quiz.combo++;
      if (quiz.combo > quiz.maxCombo) quiz.maxCombo = quiz.combo;
      const gain = 10 + Math.min(quiz.combo * 2, 20);
      quiz.score += gain;
      state.streak++;
      addXP(10);
      if (getStatus(item.id) === 'new') setStatus(item.id, 'learning');
      sfxCorrect();
    } else {
      quiz.combo = 0;
      state.streak = 0;
      state.wrongCounts[item.id] = (state.wrongCounts[item.id] || 0) + 1;
      setStatus(item.id, 'learning');
      quiz.wrongItems.push(item);
      if (quiz.mode === 'challenge') quiz.lives--;
      saveState();
      renderHeaderStats();
      sfxWrong();
    }

    // Highlight buttons
    document.querySelectorAll('#quizOptions .quiz-opt').forEach((btn) => {
      btn.disabled = true;
      const id = Number(btn.dataset.choiceId);
      if (id === item.id) btn.classList.add('correct');
      else if (id === Number(choiceId) && !isCorrect) btn.classList.add('wrong');
    });

    // Update HUD
    $('quizScoreText').textContent = quiz.score;
    $('quizComboText').textContent = `🔥 ${quiz.combo}`;
    $('quizLivesText').textContent = '❤️'.repeat(Math.max(0, quiz.lives)) + '🖤'.repeat(Math.max(0, 3 - quiz.lives));

    // Feedback
    const fb = $('quizFeedback');
    fb.classList.remove('hidden', 'is-wrong');
    if (!isCorrect) fb.classList.add('is-wrong');
    $('fbTitle').textContent = isCorrect ? '✅ Chính xác!' : '❌ Chưa đúng rồi!';
    $('fbDetail').innerHTML = `<strong>${escapeHtml(item.jp)}</strong> (${escapeHtml(item.kana)} • ${escapeHtml(item.romaji)}) = <strong>${escapeHtml(item.meaning)}</strong>${item.note ? ` — 💡 ${escapeHtml(item.note)}` : ''}`;

    const fbK = $('fbKanji');
    const qKanji = extractKanjiList(item.jp);
    if (qKanji.length > 0) {
      fbK.classList.remove('hidden');
      fbK.innerHTML = qKanji.map((k) => {
        const [hv, m, rk] = KANJI[k];
        const rInfo = RADICALS[rk];
        const rhyme = typeof window.getHvRhymeRule === 'function' ? window.getHvRhymeRule(hv) : null;
        return `<span class="fb-kanji-pill"><strong class="jp">${k}</strong> <span class="kanji-hv">${escapeHtml(hv)}</span>${rhyme ? `<span class="rhyme-badge">${escapeHtml(rhyme.jpHint)}</span>` : ''} (${escapeHtml(m)}) • Bộ <strong>${escapeHtml(rk)}</strong> ${rInfo ? escapeHtml(rInfo.meaning.split(',')[0]) : ''}</span>`;
      }).join('');
    } else {
      fbK.classList.add('hidden');
      fbK.innerHTML = '';
    }

    if (q.qType !== 'audio2vi') {
      speakJP(item.jp, false);
    }
  }

  function finishQuiz() {
    stopQuizTimer();
    const elapsedSec = Math.floor((Date.now() - quiz.startTime) / 1000);
    const totalAnswered = quiz.index;
    const correctCount = totalAnswered - quiz.wrongItems.length;
    const acc = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

    $('quizPlay').classList.add('hidden');
    $('quizResult').classList.remove('hidden');

    const failedChallenge = quiz.mode === 'challenge' && quiz.lives <= 0;
    $('resEmoji').textContent = failedChallenge ? '💔' : acc >= 85 ? '🏆' : acc >= 60 ? '🎯' : '💪';
    $('resTitle').textContent = failedChallenge ? 'Hết mạng rồi! Thử lại nhé!' : 'Hoàn thành Trắc nghiệm!';
    $('resScore').textContent = quiz.score;
    $('resAcc').textContent = `${acc}%`;
    $('resMaxCombo').textContent = quiz.maxCombo;
    $('resTime').textContent = formatTime(elapsedSec);

    if (!failedChallenge) sfxWin();
    track('quiz_completed', {
      source: quiz.source,
      mode: quiz.mode,
      score: quiz.score,
      accuracy: acc,
      total_questions: totalAnswered,
      elapsed_sec: elapsedSec
    });

    // Wrong list
    const uniqueWrong = [];
    const seen = new Set();
    quiz.wrongItems.forEach((w) => {
      if (!seen.has(w.id)) {
        seen.add(w.id);
        uniqueWrong.push(w);
      }
    });

    const wrongSec = $('resWrongSection');
    const btnRetry = $('btnRetryWrongQuiz');
    const btnFc = $('btnReviewWrongFc');
    if (uniqueWrong.length > 0) {
      wrongSec.classList.remove('hidden');
      btnRetry.classList.remove('hidden');
      btnFc.classList.remove('hidden');
      $('resWrongCount').textContent = uniqueWrong.length;
      $('resWrongList').innerHTML = uniqueWrong.map((w) => `
        <div class="wrong-row">
          <div>
            <strong class="jp">${escapeHtml(w.jp)}</strong>
            <span class="muted">(${escapeHtml(w.kana)})</span>
          </div>
          <div>${escapeHtml(w.meaning)}</div>
        </div>
      `).join('');
    } else {
      wrongSec.classList.add('hidden');
      btnRetry.classList.add('hidden');
      btnFc.classList.add('hidden');
    }
  }

  // --- MATCHING GAME ---
  function stopMatchTimer() {
    if (match.timerId) {
      clearInterval(match.timerId);
      match.timerId = null;
    }
  }

  function startMatchGame() {
    stopMatchTimer();
    $('matchDone').classList.add('hidden');
    $('matchBoard').classList.remove('hidden');

    let pool = getFilteredVocab();
    if (pool.length < 6) {
      pool = VOCAB;
      showToast('Bộ lọc ít hơn 6 từ, tạm lấy từ toàn bộ kho N4!');
    }

    const picked = shuffle(pool).slice(0, 6);
    const tiles = [];
    picked.forEach((item) => {
      tiles.push({
        uid: `jp-${item.id}`,
        pairId: item.id,
        kind: 'jp',
        main: item.jp,
        sub: item.kana !== item.jp ? item.kana : item.romaji,
        item
      });
      tiles.push({
        uid: `vi-${item.id}`,
        pairId: item.id,
        kind: 'vi',
        main: item.meaning,
        sub: '',
        item
      });
    });

    match.cards = shuffle(tiles);
    match.selected = null;
    match.locked = false;
    match.matchedPairs = 0;
    match.totalPairs = picked.length;
    match.errors = 0;
    match.startTime = Date.now();

    $('matchPairsText').textContent = `0 / ${match.totalPairs}`;
    $('matchErrorsText').textContent = '0';
    $('matchTimerText').textContent = '0.0s';
    $('matchBestText').textContent = state.matchBestSec != null ? `${state.matchBestSec.toFixed(1)}s` : '--';

    const board = $('matchBoard');
    board.innerHTML = match.cards.map((c, idx) => `
      <button class="match-tile ${c.kind === 'jp' ? 'jp' : ''}" data-idx="${idx}">
        <span>${escapeHtml(c.main)}</span>
        ${c.sub ? `<span class="tile-sub">${escapeHtml(c.sub)}</span>` : ''}
      </button>
    `).join('');

    match.timerId = setInterval(() => {
      const sec = (Date.now() - match.startTime) / 1000;
      $('matchTimerText').textContent = `${sec.toFixed(1)}s`;
    }, 100);
  }

  function handleMatchClick(idx) {
    if (match.locked) return;
    const tileEl = document.querySelector(`#matchBoard .match-tile[data-idx="${idx}"]`);
    if (!tileEl || tileEl.classList.contains('matched')) return;

    const card = match.cards[idx];
    if (card.kind === 'jp') speakJP(card.item.jp, false);

    if (match.selected === null) {
      match.selected = { idx, el: tileEl, card };
      tileEl.classList.add('selected');
      return;
    }

    if (match.selected.idx === idx) {
      tileEl.classList.remove('selected');
      match.selected = null;
      return;
    }

    const first = match.selected;
    match.selected = null;

    if (first.card.pairId === card.pairId && first.card.kind !== card.kind) {
      first.el.classList.remove('selected');
      first.el.classList.add('matched');
      tileEl.classList.add('matched');
      match.matchedPairs++;
      $('matchPairsText').textContent = `${match.matchedPairs} / ${match.totalPairs}`;
      sfxCorrect();
      addXP(8);

      if (match.matchedPairs === match.totalPairs) {
        stopMatchTimer();
        const totalSec = (Date.now() - match.startTime) / 1000;
        if (state.matchBestSec === null || totalSec < state.matchBestSec) {
          state.matchBestSec = totalSec;
          saveState();
        }
        $('matchBestText').textContent = `${state.matchBestSec.toFixed(1)}s`;
        $('matchDoneText').textContent = `Thời gian: ${totalSec.toFixed(1)} giây • Số lỗi: ${match.errors} • Nhận +30 XP thưởng!`;
        addXP(30);
        sfxWin();
        track('match_completed', { time_sec: Math.round(totalSec * 10) / 10, errors: match.errors });
        setTimeout(() => {
          $('matchBoard').classList.add('hidden');
          $('matchDone').classList.remove('hidden');
        }, 380);
      }
    } else {
      match.locked = true;
      match.errors++;
      $('matchErrorsText').textContent = match.errors;
      first.el.classList.remove('selected');
      first.el.classList.add('shake');
      tileEl.classList.add('shake');
      sfxWrong();
      setTimeout(() => {
        first.el.classList.remove('shake');
        tileEl.classList.remove('shake');
        match.locked = false;
      }, 360);
    }
  }

  // --- RADICALS & KANJI ---
  function renderRadicalsExplorer() {
    const q = ($('radSearchInput').value || '').trim().toLowerCase();
    const keys = Object.keys(RADICALS)
      .filter((rk) => (kanjiByRadical[rk] || []).length > 0)
      .sort((a, b) => (kanjiByRadical[b] || []).length - (kanjiByRadical[a] || []).length);

    const matchedKeys = keys.filter((rk) => {
      if (!q) return true;
      const rInfo = RADICALS[rk];
      if (`${rk} ${rInfo.name} ${rInfo.meaning}`.toLowerCase().includes(q)) return true;
      return (kanjiByRadical[rk] || []).some((k) => {
        const [hv, m, , parts] = KANJI[k];
        return `${k} ${hv} ${m} ${parts}`.toLowerCase().includes(q);
      });
    });

    const totalKanji = Object.keys(KANJI).length;
    $('radCountText').textContent = `${matchedKeys.length} bộ thủ • ${totalKanji} chữ Kanji N4`;

    $('radicalsGrid').innerHTML = matchedKeys.map((rk) => {
      const rInfo = RADICALS[rk];
      const kCount = (kanjiByRadical[rk] || []).length;
      const wCount = (wordsByRadical[rk] || []).length;
      return `
        <button type="button" class="rad-tile ${radState.selectedKey === rk ? 'active' : ''}" data-rad-key="${escapeHtml(rk)}">
          <div class="rad-tile-glyph">${escapeHtml(rk)}</div>
          <div class="rad-tile-name">${escapeHtml(rInfo.name.split(' ')[0])}</div>
          <div class="rad-tile-meaning">${escapeHtml(rInfo.meaning)}</div>
          <div class="rad-tile-count">${kCount} Kanji • ${wCount} từ</div>
        </button>
      `;
    }).join('');

    if (radState.selectedKey && RADICALS[radState.selectedKey]) {
      openRadicalDetail(radState.selectedKey, false);
    }
  }

  function openRadicalDetail(rk, scrollIntoView = true) {
    const rInfo = RADICALS[rk];
    if (!rInfo) return;
    radState.selectedKey = rk;
    const kList = kanjiByRadical[rk] || [];
    const wList = wordsByRadical[rk] || [];

    $('radDetailCard').classList.remove('hidden');
    $('radDetailGlyph').textContent = rk;
    $('radDetailName').textContent = `Bộ ${rInfo.name} (${kList.length} chữ Kanji • ${wList.length} từ N4)`;
    $('radDetailMeaning').textContent = `Ý nghĩa gốc: ${rInfo.meaning}`;

    const q = ($('radSearchInput').value || '').trim().toLowerCase();
    $('radKanjiGrid').innerHTML = kList.map((k) => {
      const [hv, m, , parts] = KANJI[k];
      const words = (wordsByKanji[k] || []).slice(0, 5);
      const isHighlight = q && `${k} ${hv} ${m}`.toLowerCase().includes(q);
      const rhyme = typeof window.getHvRhymeRule === 'function' ? window.getHvRhymeRule(hv) : null;
      const reading = KANJI_READINGS[k] || '';
      return `
        <div class="rad-kanji-card" style="${isHighlight ? 'border-color: var(--primary);' : ''}">
          <div class="rad-kc-top">
            <button type="button" class="rad-kc-glyph-btn" data-speak-kanji="${k}" title="Nghe phát âm chuẩn: ${escapeHtml(reading || k)}">${k}</button>
            <div style="flex:1; min-width:0;">
              <div>
                <strong class="kanji-hv">${escapeHtml(hv)}</strong> — <strong>${escapeHtml(m)}</strong>
                ${rhyme ? `<span class="rhyme-badge">${escapeHtml(rhyme.jpHint)}</span>` : ''}
              </div>
              ${reading ? `<div class="jp" style="font-size:0.8rem; color:var(--accent); font-weight:700;">🔊 ${escapeHtml(reading)}</div>` : ''}
              <div class="rad-kc-parts">${escapeHtml(parts)}</div>
            </div>
          </div>
          <div class="rad-kc-words">
            ${words.map((w) => `
              <span class="rad-word-group">
                <button type="button" class="rad-word-spk" data-speak="${escapeHtml(w.jp)}" title="Nghe phát âm ${escapeHtml(w.jp)}">🔊</button>
                <button type="button" class="rad-word-lookup" data-lookup-id="${w.id}" title="Bấm để tra nhanh chi tiết từ ghép này">
                  <span class="jp">${escapeHtml(w.jp)}</span> <span class="muted">(${escapeHtml(w.meaning.split(';')[0])})</span> 🔍
                </button>
              </span>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    document.querySelectorAll('#radicalsGrid .rad-tile').forEach((el) => {
      el.classList.toggle('active', el.dataset.radKey === rk);
    });

    if (scrollIntoView) {
      $('radDetailCard').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function nextRadGameQuestion() {
    const validRads = Object.keys(RADICALS).filter((rk) => rk !== '一' && (kanjiByRadical[rk] || []).length >= 3);
    const mode = Math.random() < 0.5 ? 'rad2meaning' : 'kanji2rad';
    radState.gameAnswered = false;
    $('radGameFb').classList.add('hidden');

    if (mode === 'rad2meaning') {
      const targetKey = validRads[Math.floor(Math.random() * validRads.length)];
      const distractors = shuffle(validRads.filter((k) => k !== targetKey)).slice(0, 3);
      const choices = shuffle([targetKey, ...distractors]);
      radState.gameCurrent = { mode, answer: targetKey };

      $('radGameSub').textContent = 'Bộ thủ này mang ý nghĩa gì?';
      $('radGameMain').textContent = targetKey;
      const sampleKanji = (kanjiByRadical[targetKey] || []).slice(0, 4).join('  ');
      $('radGameHint').textContent = `Ví dụ Kanji chứa bộ này: ${sampleKanji}`;

      $('radGameOptions').innerHTML = choices.map((rk, i) => `
        <button type="button" class="quiz-opt" data-rg-val="${escapeHtml(rk)}">
          <span class="opt-key">${i + 1}</span>
          <span>${escapeHtml(RADICALS[rk].name.split(' ')[0])} — ${escapeHtml(RADICALS[rk].meaning)}</span>
        </button>
      `).join('');
    } else {
      const targetRad = validRads[Math.floor(Math.random() * validRads.length)];
      const kPool = kanjiByRadical[targetRad];
      const targetKanji = kPool[Math.floor(Math.random() * kPool.length)];
      const [hv, m, , parts] = KANJI[targetKanji];
      const distractors = shuffle(validRads.filter((k) => k !== targetRad)).slice(0, 3);
      const choices = shuffle([targetRad, ...distractors]);
      radState.gameCurrent = { mode, answer: targetRad, kanji: targetKanji, parts };

      $('radGameSub').textContent = 'Chữ Kanji này thuộc bộ thủ chính nào?';
      $('radGameMain').textContent = targetKanji;
      $('radGameHint').textContent = `${hv} — ${m}`;

      $('radGameOptions').innerHTML = choices.map((rk, i) => `
        <button type="button" class="quiz-opt" data-rg-val="${escapeHtml(rk)}">
          <span class="opt-key">${i + 1}</span>
          <span><strong class="jp">${escapeHtml(rk)}</strong> ${escapeHtml(RADICALS[rk].name.split(' ')[0])} (${escapeHtml(RADICALS[rk].meaning.split(',')[0])})</span>
        </button>
      `).join('');
    }
  }

  function handleRadGameAnswer(val) {
    if (radState.gameAnswered || !radState.gameCurrent) return;
    radState.gameAnswered = true;
    const ans = radState.gameCurrent.answer;
    const ok = val === ans;

    document.querySelectorAll('#radGameOptions .quiz-opt').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.rgVal === ans) btn.classList.add('correct');
      else if (btn.dataset.rgVal === val && !ok) btn.classList.add('wrong');
    });

    if (ok) {
      radState.gameScore += 10;
      radState.gameCombo++;
      addXP(5);
      sfxCorrect();
    } else {
      radState.gameCombo = 0;
      sfxWrong();
    }
    $('radGameScore').textContent = radState.gameScore;
    $('radGameCombo').textContent = `🔥 ${radState.gameCombo}`;

    const rInfo = RADICALS[ans];
    const fb = $('radGameFb');
    fb.classList.remove('hidden');
    fb.innerHTML = ok
      ? `✅ Chính xác! Bộ <strong>${escapeHtml(ans)} ${escapeHtml(rInfo.name)}</strong> nghĩa là <strong>${escapeHtml(rInfo.meaning)}</strong>${radState.gameCurrent.parts ? ` • Cấu tạo: ${escapeHtml(radState.gameCurrent.parts)}` : ''}.`
      : `❌ Đáp án đúng: Bộ <strong>${escapeHtml(ans)} ${escapeHtml(rInfo.name)}</strong> (${escapeHtml(rInfo.meaning)})${radState.gameCurrent.parts ? ` • Cấu tạo: ${escapeHtml(radState.gameCurrent.parts)}` : ''}.`;
  }

  function renderRhymeGuide() {
    const rules = window.HV_RHYME_RULES || [];
    const norm = window.normalizeVN || ((s) => String(s || '').toLowerCase().trim());
    const qRaw = ($('rhymeSearchInput').value || '').trim();
    const qNorm = norm(qRaw);

    const quickBox = $('rhymeQuickResult');
    if (qNorm) {
      const matchedRule = typeof window.getHvRhymeRule === 'function' ? window.getHvRhymeRule(qRaw) : null;
      const matchedKanji = Object.keys(KANJI).filter((k) => {
        const [hv, m] = KANJI[k];
        return norm(hv).includes(qNorm) || norm(m).includes(qNorm) || k === qRaw;
      }).slice(0, 12);

      quickBox.classList.remove('hidden');
      quickBox.innerHTML = `
        <div style="display:flex; flex-direction:column; gap:10px;">
          <div>
            <strong>🔮 Tra cứu nhanh cho "${escapeHtml(qRaw)}":</strong>
            ${matchedRule
              ? `<span class="rhyme-badge">${escapeHtml(matchedRule.jpHint)}</span> — ${escapeHtml(matchedRule.tip)}`
              : '<span class="muted"> Xem các chữ Kanji khớp bên dưới:</span>'}
          </div>
          <div class="rad-kc-words">
            ${matchedKanji.length > 0
              ? matchedKanji.map((k) => {
                  const [hv, m] = KANJI[k];
                  const sampleW = (wordsByKanji[k] || [])[0];
                  return sampleW
                    ? `<button type="button" class="rad-word-pill" data-speak="${escapeHtml(sampleW.jp)}">🔊 <strong class="jp">${k}</strong> ${escapeHtml(hv)} → <span class="jp">${escapeHtml(sampleW.jp)}</span> (${escapeHtml(sampleW.kana)}: ${escapeHtml(sampleW.meaning.split(';')[0])})</button>`
                    : `<span class="rhyme-ex-tag"><strong class="jp">${k}</strong> ${escapeHtml(hv)} (${escapeHtml(m)})</span>`;
                }).join('')
              : '<span class="muted">Không tìm thấy chữ Kanji N4 nào khớp âm Hán Việt này.</span>'}
          </div>
        </div>
      `;
    } else {
      quickBox.classList.add('hidden');
    }

    const filteredRules = qNorm
      ? rules.filter((r) => norm(`${r.title} ${r.pattern} ${r.tip} ${r.examples.join(' ')}`).includes(qNorm) || r.test(qNorm))
      : rules;

    $('rhymeSearchCount').textContent = `${filteredRules.length} / ${rules.length} quy tắc chuyển vần`;

    $('rhymeRulesGrid').innerHTML = filteredRules.map((r) => {
      // Tìm các từ N4 thật trong kho minh họa cho quy tắc này
      const liveWords = [];
      const seenW = new Set();
      for (const k of Object.keys(KANJI)) {
        if (liveWords.length >= 5) break;
        const [hv] = KANJI[k];
        if (r.test(norm(hv))) {
          const w = (wordsByKanji[k] || []).find((x) => !seenW.has(x.id) && x.jp.length <= 4);
          if (w) {
            seenW.add(w.id);
            liveWords.push({ k, hv, w });
          }
        }
      }
      return `
        <div class="rhyme-card">
          <div class="rhyme-card-head">
            <strong>${escapeHtml(r.title)}</strong>
            <span class="rhyme-jp-pill">${escapeHtml(r.jpHint)}</span>
          </div>
          <div class="muted" style="font-size:0.82rem;">💡 ${escapeHtml(r.tip)}</div>
          <div class="rhyme-examples">
            ${r.examples.map((ex) => `<span class="rhyme-ex-tag jp">${escapeHtml(ex)}</span>`).join('')}
          </div>
          ${liveWords.length > 0 ? `
            <div class="rad-kc-words" style="margin-top:4px;">
              ${liveWords.map(({ hv, w }) => `
                <button type="button" class="rad-word-pill" data-speak="${escapeHtml(w.jp)}" title="${escapeHtml(w.meaning)}">
                  🔊 <span class="jp">${escapeHtml(w.jp)}</span> (${escapeHtml(w.kana)}) • ${escapeHtml(hv)}
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }

  // --- WORD QUICK LOOKUP MODAL & SINGLE-KANJI FLASHCARD ---
  function isKanjiMastered(k) {
    return Boolean(state.kanjiMastered && state.kanjiMastered[k]);
  }

  function setKanjiMastered(k, done) {
    if (!state.kanjiMastered) state.kanjiMastered = {};
    if (done) state.kanjiMastered[k] = true;
    else delete state.kanjiMastered[k];
    saveState();
  }

  function openWordLookup(wordId) {
    const w = vocabById.get(Number(wordId));
    if (!w) return;
    activeLookupWordId = w.id;
    $('wlJp').textContent = w.jp;
    $('wlKana').textContent = `${w.kana}  •  ${w.romaji}  •  Từ #${w.id}`;
    $('wlMeaning').textContent = w.meaning;
    const verbHint = getVerbPolarityHint(w.jp);
    $('wlNote').textContent = [w.note ? `💡 ${w.note}` : '', verbHint].filter(Boolean).join('  •  ');
    $('wlTopic').textContent = w.topic;

    const st = getStatus(w.id);
    const statusLabel = { new: 'Chưa học', learning: 'Đang ôn', mastered: 'Đã thuộc ✅' };
    const stBtn = $('wlStatusBtn');
    stBtn.className = `status-cycle-btn ${st}`;
    stBtn.textContent = statusLabel[st];

    const kList = extractKanjiList(w.jp);
    $('wlKanjiParts').innerHTML = kList.length > 0
      ? kList.map((k) => {
          const [hv, m, rk, parts] = KANJI[k];
          const rInfo = RADICALS[rk];
          const rhyme = typeof window.getHvRhymeRule === 'function' ? window.getHvRhymeRule(hv) : null;
          return `
            <div class="wl-kanji-row">
              <button type="button" class="rad-kc-glyph-btn" data-speak-kanji="${k}" title="Nghe chữ lẻ ${k}">${k}</button>
              <div style="flex:1;">
                <div>
                  <strong class="kanji-hv">${escapeHtml(hv)}</strong> (${escapeHtml(m)})
                  ${rhyme ? `<span class="rhyme-badge">🔮 ${escapeHtml(rhyme.jpHint)}</span>` : ''}
                  • <span class="badge soft">Bộ ${escapeHtml(rk)} ${rInfo ? escapeHtml(rInfo.name.split(' ')[0]) : ''}</span>
                </div>
                <div class="muted" style="font-size:0.78rem; margin-top:2px;">${escapeHtml(parts)}</div>
              </div>
            </div>
          `;
        }).join('')
      : '<div class="muted">Từ này không có chữ Kanji (viết bằng Kana).</div>';

    $('wordLookupModal').classList.remove('hidden');
    if ($('btnCloseWordModal')) $('btnCloseWordModal').focus();
    speakJP(w.jp, false);
  }

  function populateKanjiFcFilter() {
    const keys = Object.keys(RADICALS)
      .filter((rk) => (kanjiByRadical[rk] || []).length > 0)
      .sort((a, b) => (kanjiByRadical[b] || []).length - (kanjiByRadical[a] || []).length);
    const total = Object.keys(KANJI).length;
    const radOpts =
      `<option value="all">Tất cả ${total} chữ Kanji N4</option>` +
      keys.map((rk) => `<option value="${escapeHtml(rk)}">Bộ ${escapeHtml(rk)} ${escapeHtml(RADICALS[rk].name.split(' ')[0])} (${(kanjiByRadical[rk] || []).length} chữ)</option>`).join('');
    $('kfcRadFilter').innerHTML = radOpts;
    $('kqRadFilter').innerHTML = radOpts;
  }

  function initKanjiFlashcard(doShuffle = false, filterRad = null) {
    if (filterRad !== null) {
      $('kfcRadFilter').value = filterRad;
    }
    const rk = $('kfcRadFilter').value || 'all';
    const stF = $('kfcStatusFilter').value || 'all';
    let list = rk === 'all' ? Object.keys(KANJI) : (kanjiByRadical[rk] || []).slice();
    list = list.filter((k) => {
      const done = isKanjiMastered(k);
      if (stF === 'mastered' && !done) return false;
      if (stF === 'unmastered' && done) return false;
      return true;
    });
    kfc.deck = doShuffle ? shuffle(list) : list;
    kfc.index = 0;
    kfc.flipped = false;
    renderKanjiFlashcard();
  }

  function renderKanjiFlashcard() {
    if (kfc.deck.length === 0) {
      $('kfcCounter').textContent = '0 / 0';
      $('kfcGlyph').textContent = '—';
      $('kfcBackHv').textContent = 'Không có chữ Kanji nào khớp bộ lọc';
      $('kfcBackMeaning').textContent = '';
      $('kfcBackParts').textContent = '';
      $('kfcBackWords').innerHTML = '';
      return;
    }
    if (kfc.index >= kfc.deck.length) {
      kfc.index = 0;
      sfxWin();
      showToast('🎉 Bạn đã hoàn thành vòng Flashcard Kanji lẻ!');
    }
    const k = kfc.deck[kfc.index];
    const [hv, m, rk, parts] = KANJI[k];
    const rInfo = RADICALS[rk];
    const done = isKanjiMastered(k);
    const rhyme = typeof window.getHvRhymeRule === 'function' ? window.getHvRhymeRule(hv) : null;
    const words = (wordsByKanji[k] || []).slice(0, 4);

    kfc.flipped = false;
    $('kfcCard').classList.remove('flipped');
    $('kfcCounter').textContent = `${kfc.index + 1} / ${kfc.deck.length}`;
    $('kfcRadBadge').textContent = `Bộ ${rk} ${rInfo ? rInfo.name.split(' ')[0] : ''}`;
    const stB = $('kfcStatusBadge');
    stB.className = `badge ${done ? 'status-mastered' : 'status-new'}`;
    stB.textContent = done ? 'Đã thuộc ✅' : 'Chưa thuộc';

    $('kfcFrontHint').textContent = `Chữ Kanji lẻ #${kfc.index + 1} • Bộ ${rk}`;
    $('kfcGlyph').textContent = k;
    $('kfcBackRad').textContent = `Bộ ${rk} ${rInfo ? rInfo.name : ''}`;
    const kReading = KANJI_READINGS[k] || '';
    $('kfcBackHv').innerHTML = `${k} — <span class="kanji-hv">${escapeHtml(hv)}</span> ${kReading ? `<span class="jp" style="font-size:0.95rem; color:var(--accent);">(${escapeHtml(kReading)})</span>` : ''} ${rhyme ? `<span class="rhyme-badge">🔮 ${escapeHtml(rhyme.jpHint)}</span>` : ''}`;
    $('kfcBackMeaning').textContent = m;
    $('kfcBackParts').textContent = `🧩 ${parts}`;
    $('kfcBackWords').innerHTML = words.map((w) => `
      <span class="rad-word-group">
        <button type="button" class="rad-word-spk" data-speak="${escapeHtml(w.jp)}" title="Nghe phát âm">🔊</button>
        <button type="button" class="rad-word-lookup" data-lookup-id="${w.id}" title="Tra nhanh từ ghép">
          <span class="jp">${escapeHtml(w.jp)}</span> 🔍
        </button>
      </span>
    `).join('');

    if ($('kfcAutoSpeak').checked) {
      speakJP(k, false);
    }
  }

  // --- SINGLE-KANJI QUIZ (TRẮC NGHIỆM KANJI LẺ) ---
  function startKanjiQuiz(overrideList = null, filterRad = null) {
    if (filterRad !== null) {
      $('kqRadFilter').value = filterRad;
    }
    const allKanjiKeys = Object.keys(KANJI);
    let pool;
    if (overrideList && overrideList.length > 0) {
      pool = overrideList.slice();
    } else {
      const rk = $('kqRadFilter').value || 'all';
      const stF = $('kqStatusFilter').value || 'all';
      pool = rk === 'all' ? allKanjiKeys.slice() : (kanjiByRadical[rk] || []).slice();
      pool = pool.filter((k) => {
        const done = isKanjiMastered(k);
        if (stF === 'mastered' && !done) return false;
        if (stF === 'unmastered' && done) return false;
        return true;
      });
    }

    if (pool.length === 0) {
      showToast('Không có chữ Kanji nào khớp bộ lọc hiện tại!');
      return;
    }

    const qMode = $('kqTypeSelect').value || 'mixed';
    const picked = shuffle(pool).slice(0, Math.min(20, pool.length));
    kq.questions = picked.map((k) => {
      let qType = qMode;
      if (qType === 'mixed') {
        const modes = ['k2meaning', 'k2reading', 'meaning2k'];
        qType = modes[Math.floor(Math.random() * modes.length)];
      }
      const [hv, m, rk] = KANJI[k];
      const reading = KANJI_READINGS[k] || '';
      const sameRad = (kanjiByRadical[rk] || []).filter((x) => x !== k && KANJI[x][0] !== hv && (KANJI_READINGS[x] || '') !== reading);
      const others = allKanjiKeys.filter((x) => x !== k && KANJI[x][2] !== rk && KANJI[x][0] !== hv && (KANJI_READINGS[x] || '') !== reading);
      const dist = shuffle(sameRad).slice(0, 2);
      const rest = shuffle(others).slice(0, 3 - dist.length);
      const choices = shuffle([k, ...dist, ...rest]).slice(0, 4);
      return { k, qType, choices };
    });

    kq.index = 0;
    kq.score = 0;
    kq.combo = 0;
    kq.answered = false;
    kq.wrongKanji = [];

    $('kqDoneBox').classList.add('hidden');
    $('kqOptions').classList.remove('hidden');
    $('kqFb').classList.add('hidden');
    renderKanjiQuizQuestion();
  }

  function renderKanjiQuizQuestion() {
    if (kq.index >= kq.questions.length) {
      const total = kq.questions.length;
      const correct = total - kq.wrongKanji.length;
      const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
      $('kqOptions').classList.add('hidden');
      $('kqFb').classList.add('hidden');
      $('kqSpeakBtn').classList.add('hidden');
      $('kqDoneBox').classList.remove('hidden');
      $('kqDoneTitle').textContent = acc >= 80 ? '🏆 Xuất sắc! Hoàn thành Trắc nghiệm Kanji lẻ!' : '🎯 Hoàn thành Trắc nghiệm Kanji lẻ!';
      $('kqDoneSummary').textContent = `Đúng ${correct}/${total} chữ (${acc}%) • Tổng điểm: ${kq.score}`;
      $('kqRetryWrongBtn').classList.toggle('hidden', kq.wrongKanji.length === 0);
      sfxWin();
      track('kanji_quiz_completed', { total, correct, accuracy: acc, score: kq.score });
      return;
    }

    const q = kq.questions[kq.index];
    const [hv, m] = KANJI[q.k];
    kq.answered = false;

    $('kqProgress').textContent = `${kq.index + 1} / ${kq.questions.length}`;
    $('kqScore').textContent = kq.score;
    $('kqCombo').textContent = `🔥 ${kq.combo}`;
    $('kqFb').classList.add('hidden');

    const mainEl = $('kqMain');
    const speakBtn = $('kqSpeakBtn');

    if (q.qType === 'k2meaning') {
      $('kqTypeBadge').textContent = 'Kanji → Hán Việt & Nghĩa';
      $('kqSub').textContent = 'Chọn Âm Hán Việt & nghĩa đúng của chữ Kanji này:';
      mainEl.textContent = q.k;
      mainEl.style.fontSize = '4.2rem';
      speakBtn.classList.remove('hidden');
    } else if (q.qType === 'k2reading') {
      $('kqTypeBadge').textContent = 'Kanji → Cách đọc';
      $('kqSub').textContent = `Chọn cách đọc Hiragana (ON / KUN) của chữ này (${hv} — ${m}):`;
      mainEl.textContent = q.k;
      mainEl.style.fontSize = '4.2rem';
      speakBtn.classList.add('hidden');
    } else {
      $('kqTypeBadge').textContent = 'Hán Việt → Chọn Kanji';
      $('kqSub').textContent = 'Chọn chữ Kanji tương ứng với Hán Việt & nghĩa sau:';
      mainEl.textContent = `${hv} — ${m}`;
      mainEl.style.fontSize = 'clamp(1.35rem, 4vw, 2rem)';
      speakBtn.classList.add('hidden');
    }

    $('kqOptions').innerHTML = q.choices.map((ck, idx) => {
      const [chv, cm] = KANJI[ck];
      let label = `${chv} — ${cm}`;
      let extraClass = '';
      if (q.qType === 'k2reading') {
        label = KANJI_READINGS[ck] || ck;
        extraClass = 'jp';
      } else if (q.qType === 'meaning2k') {
        label = ck;
        extraClass = 'jp';
      }
      return `
        <button type="button" class="quiz-opt ${extraClass}" data-kq-ans="${escapeHtml(ck)}" style="${q.qType === 'meaning2k' ? 'font-size:1.7rem; justify-content:center;' : ''}">
          <span class="opt-key">${idx + 1}</span>
          <span>${escapeHtml(label)}</span>
        </button>
      `;
    }).join('');
  }

  function handleKanjiQuizAnswer(chosenK) {
    if (kq.answered) return;
    kq.answered = true;
    const q = kq.questions[kq.index];
    const ok = chosenK === q.k;

    document.querySelectorAll('#kqOptions .quiz-opt').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.kqAns === q.k) btn.classList.add('correct');
      else if (btn.dataset.kqAns === chosenK && !ok) btn.classList.add('wrong');
    });

    if (ok) {
      kq.combo++;
      kq.score += 10 + Math.min(kq.combo * 2, 16);
      addXP(8);
      sfxCorrect();
    } else {
      kq.combo = 0;
      if (!kq.wrongKanji.includes(q.k)) kq.wrongKanji.push(q.k);
      sfxWrong();
    }

    $('kqScore').textContent = kq.score;
    $('kqCombo').textContent = `🔥 ${kq.combo}`;

    const [hv, m, rk, parts] = KANJI[q.k];
    const rInfo = RADICALS[rk];
    const reading = KANJI_READINGS[q.k] || '';
    const rhyme = typeof window.getHvRhymeRule === 'function' ? window.getHvRhymeRule(hv) : null;
    const fb = $('kqFb');
    fb.classList.remove('hidden', 'is-wrong');
    if (!ok) fb.classList.add('is-wrong');
    $('kqFbTitle').textContent = ok ? '✅ Chính xác!' : `❌ Đáp án đúng: ${q.k} (${hv} — ${m})`;
    $('kqFbDetail').innerHTML = `<strong class="jp" style="font-size:1.05rem;">${q.k}</strong> <strong class="kanji-hv">${escapeHtml(hv)}</strong> (${escapeHtml(m)}) • 🔊 <strong class="jp">${escapeHtml(reading)}</strong>${rhyme ? ` <span class="rhyme-badge">🔮 ${escapeHtml(rhyme.jpHint)}</span>` : ''}<br/>Bộ <strong>${escapeHtml(rk)} ${rInfo ? escapeHtml(rInfo.name.split(' ')[0]) : ''}</strong> — ${escapeHtml(parts)}`;
    speakJP(q.k, false);
  }

  // --- GRAMMAR N4 ---
  function isGrammarMastered(id) {
    return Boolean(state.grammarMastered && state.grammarMastered[id]);
  }

  function setGrammarMastered(id, mastered) {
    if (!state.grammarMastered) state.grammarMastered = {};
    if (mastered) state.grammarMastered[id] = true;
    else delete state.grammarMastered[id];
    saveState();
  }

  function populateGrammarFilters() {
    const counts = {};
    GRAMMAR.forEach((g) => { counts[g.group] = (counts[g.group] || 0) + 1; });
    const groups = Object.keys(counts);
    $('gramGroupFilter').innerHTML =
      `<option value="all">Tất cả ${groups.length} nhóm (${GRAMMAR.length} cấu trúc)</option>` +
      groups.map((g) => `<option value="${escapeHtml(g)}">${escapeHtml(g)} (${counts[g]})</option>`).join('');
  }

  function getFilteredGrammar() {
    const grp = $('gramGroupFilter').value;
    const st = $('gramStatusFilter').value;
    const q = ($('gramSearchInput').value || '').trim().toLowerCase();
    return GRAMMAR.filter((g) => {
      if (grp !== 'all' && g.group !== grp) return false;
      const done = isGrammarMastered(g.id);
      if (st === 'hot' && !HOT_GRAMMAR_IDS.has(g.id)) return false;
      if (st === 'mastered' && !done) return false;
      if (st === 'unmastered' && done) return false;
      if (q) {
        const hay = `${g.pattern} ${g.form} ${g.meaning} ${g.note} ${GRAMMAR_PARTICLES[g.id] || ''} ${GRAMMAR_SCAN_TIPS[g.id] || ''} ${g.exJp} ${g.exVi} ${g.group}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function updateGrammarProgressHeader() {
    const done = GRAMMAR.filter((g) => isGrammarMastered(g.id)).length;
    $('gramProgressDesc').textContent = `Đã thuộc ${done} / ${GRAMMAR.length} cấu trúc N4 • 🔥 ${HOT_GRAMMAR_IDS.size} mẫu hay ra đề JLPT gần đây kèm mẹo lướt 3 giây.`;
  }

  function renderGrammarTab() {
    updateGrammarProgressHeader();
    $('gramFilterCard').classList.toggle('hidden', gramState.mode === 'scan' || gramState.mode === 'practice');
    $('gramListPanel').classList.toggle('hidden', gramState.mode !== 'list');
    $('gramScanPanel').classList.toggle('hidden', gramState.mode !== 'scan');
    $('gramPracticePanel').classList.toggle('hidden', gramState.mode !== 'practice');
    $('gramFcPanel').classList.toggle('hidden', gramState.mode !== 'flashcard');
    $('gramQuizPanel').classList.toggle('hidden', gramState.mode !== 'quiz');

    if (gramState.mode === 'list') renderGrammarList();
    else if (gramState.mode === 'scan') renderGrammarScanPanel();
    else if (gramState.mode === 'practice') startGrammarPractice();
    else if (gramState.mode === 'flashcard') initGrammarFlashcard(false);
    else if (gramState.mode === 'quiz') startGrammarQuiz();
  }

  function renderGrammarScanPanel() {
    const container = $('gramScanPanel');
    if (!GRAMMAR_FAST_SCAN) {
      container.innerHTML = '';
      return;
    }
    const { signals, pairs, colloquial, keigo, starTips } = GRAMMAR_FAST_SCAN;
    container.innerHTML = `
      <div class="card scan-section-card">
        <div class="scan-section-head">
          <h3>⚡ 1. Bảng "Thấy dấu hiệu ➔ Khoanh đáp án" trong 3 giây</h3>
          <p class="muted">Không cần dịch hết cả câu — chỉ cần quét đầu câu, cuối câu hoặc từ sát chỗ trống để chốt ngay đáp án.</p>
        </div>
        <div class="scan-signal-grid">
          ${signals.map((s) => `
            <div class="scan-signal-item">
              <div class="scan-signal-cue jp">👀 ${escapeHtml(s.cue)}</div>
              <div class="scan-signal-pick jp">✅ Chọn: ${escapeHtml(s.pick)}</div>
              <div class="scan-signal-trap jp">🚫 Tránh bẫy: ${escapeHtml(s.trap)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card scan-section-card">
        <div class="scan-section-head">
          <h3>⚔️ 2. Top 10 Cặp Dễ Nhầm Nhất Đề Thi JLPT N4 Gần Đây</h3>
          <p class="muted">Học đối chiếu theo cặp để loại ngay 2/4 đáp án nhiễu chỉ bằng trợ từ hoặc động từ đi kèm.</p>
        </div>
        <div class="scan-pair-grid">
          ${pairs.map((p) => `
            <div class="scan-pair-card">
              <h4 class="jp">${escapeHtml(p.title)}</h4>
              <div class="scan-pair-side jp">🔵 ${escapeHtml(p.left)}</div>
              <div class="scan-pair-side jp">🩷 ${escapeHtml(p.right)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card scan-section-card">
        <div class="scan-section-head">
          <h3>💬 3. Khẩu ngữ rút gọn hay ra trong Hội thoại & Nghe hiểu N4</h3>
          <p class="muted">Đề JLPT gần đây đưa rất nhiều dạng nói tắt vào Mondai 1 (ngữ pháp) và Mondai nghe hiểu.</p>
        </div>
        <div class="scan-colloq-grid">
          ${colloquial.map((c) => `
            <div class="scan-colloq-item">
              <div><strong class="jp" style="color:var(--primary); font-size:1rem;">${escapeHtml(c.short)}</strong> <span class="muted">=</span> <strong class="jp">${escapeHtml(c.full)}</strong></div>
              <div class="muted jp">${escapeHtml(c.ex)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card scan-section-card">
        <div class="scan-section-head">
          <h3>🙇 4. Bảng đối chiếu nhanh Kính ngữ Đặc biệt (Chắc chắn có 1–2 câu thi)</h3>
          <p class="muted">Mẹo 1 giây: Chủ ngữ là người trên (先生・社長・お客様) ➔ Cột Tôn kính | Chủ ngữ là mình (私・弊社) ➔ Cột Khiêm nhường.</p>
        </div>
        <div class="scan-keigo-grid">
          ${keigo.map((k) => `
            <div class="scan-keigo-row">
              <strong class="jp" style="color:var(--warn);">${escapeHtml(k.base)}</strong>
              <div class="jp">👑 Tôn kính: <strong>${escapeHtml(k.sonkei)}</strong></div>
              <div class="jp">🙇 Khiêm nhường: <strong>${escapeHtml(k.kenjou)}</strong></div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card scan-section-card">
        <div class="scan-section-head">
          <h3>★ 5. Mẹo giải nhanh bài Sắp xếp Dấu sao (Mondai 2 Ngữ pháp)</h3>
          <p class="muted">3 bước xử lý dạng câu ghép từ rời dễ mất điểm nhất trong đề N4.</p>
        </div>
        <ol class="scan-star-list jp">
          ${starTips.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
        </ol>
        <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:4px;">
          <button type="button" class="btn-primary btn-sm" id="scanStartPracticeM1Btn">📝 Làm 20 bài tập Mondai 1 (Dấu hiệu 3s)</button>
          <button type="button" class="btn-secondary btn-sm" id="scanStartPracticeStarBtn">★ Làm 16 bài tập Sắp xếp Dấu sao</button>
          <button type="button" class="btn-ghost btn-sm" id="scanStartHotQuizBtn">🔥 Thi 60 cấu trúc tủ</button>
          <button type="button" class="btn-warn btn-sm" id="scanStartTrapQuizBtn">⚡ Luyện 32 câu bẫy JLPT</button>
        </div>
      </div>
    `;
  }

  function renderGrammarList() {
    const list = getFilteredGrammar();
    const container = $('gramListPanel');
    if (list.length === 0) {
      container.innerHTML = `<div class="card empty-state" style="grid-column:1/-1;"><h3>Không có cấu trúc nào khớp bộ lọc</h3></div>`;
      return;
    }
    container.innerHTML = list.map((g) => {
      const done = isGrammarMastered(g.id);
      const isHot = HOT_GRAMMAR_IDS.has(g.id);
      const scanTip = GRAMMAR_SCAN_TIPS[g.id];
      return `
        <div class="gram-card ${done ? 'is-mastered' : ''}">
          <div class="gram-card-top">
            <div>
              <div class="gram-pattern">#${g.id} ${escapeHtml(g.pattern)}${isHot ? '<span class="gram-hot-badge">🔥 Tủ JLPT</span>' : ''}</div>
              <span class="badge">${escapeHtml(g.group)}</span>
            </div>
            <button type="button" class="status-cycle-btn ${done ? 'mastered' : 'new'}" data-gram-toggle="${g.id}">
              ${done ? 'Đã thuộc ✅' : 'Chưa thuộc'}
            </button>
          </div>
          <div><span class="gram-form">📐 ${escapeHtml(g.form)}</span></div>
          ${GRAMMAR_PARTICLES[g.id] ? `<div><span class="gram-particle-tip">🏷️ Trợ từ / Dấu hiệu: ${escapeHtml(GRAMMAR_PARTICLES[g.id])}</span></div>` : ''}
          ${scanTip ? `<div class="gram-scan-tip">⚡ Mẹo lướt 3s: ${escapeHtml(scanTip)}</div>` : ''}
          <div class="gram-meaning">${escapeHtml(g.meaning)}</div>
          <div class="gram-example">
            <div class="gram-ex-row">
              <span class="jp">${escapeHtml(g.exJp)}</span>
              <button type="button" class="mini-speak" data-speak="${escapeHtml(g.exJp)}" title="Nghe câu ví dụ">🔊</button>
            </div>
            <div class="muted jp" style="font-size:0.78rem;">${escapeHtml(g.exKana)}</div>
            <div>${escapeHtml(g.exVi)}</div>
          </div>
          <div class="gram-note">💡 ${escapeHtml(g.note)}</div>
        </div>
      `;
    }).join('');
  }

  function initGrammarFlashcard(doShuffle = false) {
    const pool = getFilteredGrammar();
    gramState.fcDeck = doShuffle ? shuffle(pool) : pool.slice();
    gramState.fcIndex = 0;
    gramState.fcFlipped = false;
    renderGrammarFlashcard();
  }

  function renderGrammarFlashcard() {
    if (gramState.fcDeck.length === 0) {
      $('gramFcCounter').textContent = '0 / 0';
      $('gramFcPattern').textContent = 'Không có mẫu khớp bộ lọc';
      $('gramFcForm').textContent = '';
      return;
    }
    if (gramState.fcIndex >= gramState.fcDeck.length) {
      gramState.fcIndex = 0;
      sfxWin();
      showToast('🎉 Đã lật hết bộ Flashcard cấu trúc!');
    }
    const g = gramState.fcDeck[gramState.fcIndex];
    gramState.fcFlipped = false;
    $('gramFcCard').classList.remove('flipped');
    $('gramFcCounter').textContent = `${gramState.fcIndex + 1} / ${gramState.fcDeck.length}`;
    $('gramFcGroup').textContent = HOT_GRAMMAR_IDS.has(g.id) ? `${g.group} • 🔥 Tủ JLPT` : g.group;
    $('gramFcId').textContent = `#${g.id}`;
    $('gramFcBackId').textContent = `#${g.id}`;
    $('gramFcForm').textContent = g.form;
    $('gramFcPattern').textContent = g.pattern;
    $('gramFcMeaning').textContent = g.meaning;
    $('gramFcExJp').textContent = g.exJp;
    $('gramFcExKana').textContent = g.exKana;
    $('gramFcExVi').textContent = g.exVi;
    const pTip = GRAMMAR_PARTICLES[g.id];
    const sTip = GRAMMAR_SCAN_TIPS[g.id];
    const parts = [
      sTip ? `⚡ Lướt 3s: ${sTip}` : '',
      pTip ? `🏷️ ${pTip}` : '',
      `💡 ${g.note}`
    ].filter(Boolean);
    $('gramFcNote').textContent = parts.join('  •  ');
  }

  function startGrammarQuiz(overrideList = null) {
    let pool = overrideList && overrideList.length > 0 ? overrideList.slice() : getFilteredGrammar();
    if (pool.length === 0) pool = GRAMMAR.slice();
    const countVal = $('gramQCountSelect') ? $('gramQCountSelect').value : '15';
    const limit = overrideList ? pool.length : (countVal === 'all' ? pool.length : Math.min(parseInt(countVal, 10) || 15, pool.length));
    gramState.qList = shuffle(pool).slice(0, limit);
    gramState.qIndex = 0;
    gramState.qScore = 0;
    gramState.qCombo = 0;
    gramState.qAnswered = false;
    gramState.qWrong = [];
    $('gramQPlayWrap').classList.remove('hidden');
    $('gramQDoneBox').classList.add('hidden');
    renderGrammarQuizQuestion();
  }

  function renderGrammarQuizQuestion() {
    if (gramState.qIndex >= gramState.qList.length) {
      const total = gramState.qList.length;
      const correct = total - gramState.qWrong.length;
      const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
      $('gramQPlayWrap').classList.add('hidden');
      $('gramQDoneBox').classList.remove('hidden');
      $('gramQDoneTitle').textContent = acc >= 80 ? '🏆 Xuất sắc! Vững cấu trúc JLPT N4!' : '🎯 Hoàn thành Trắc nghiệm Cấu trúc!';
      $('gramQDoneSummary').textContent = `Đúng ${correct}/${total} câu (${acc}%) • Tổng điểm: ${gramState.qScore}`;
      $('gramQRetryWrong').classList.toggle('hidden', gramState.qWrong.length === 0);
      sfxWin();
      track('grammar_quiz_completed', { total, correct, accuracy: acc, score: gramState.qScore });
      return;
    }
    const g = gramState.qList[gramState.qIndex];
    gramState.qAnswered = false;
    $('gramQProgress').textContent = `${gramState.qIndex + 1} / ${gramState.qList.length}`;
    $('gramQScore').textContent = gramState.qScore;
    $('gramQCombo').textContent = `🔥 ${gramState.qCombo}`;
    $('gramQGroupBadge').textContent = HOT_GRAMMAR_IDS.has(g.id) ? `${g.group} • 🔥 Tủ JLPT` : g.group;
    $('gramQSentence').textContent = g.qSentence;
    $('gramQVi').textContent = `Nghĩa: ${g.qVi}`;
    $('gramQFb').classList.add('hidden');

    const choices = shuffle([g.qAnswer, ...g.qDistractors]);
    $('gramQOptions').innerHTML = choices.map((c, idx) => `
      <button type="button" class="quiz-opt jp" data-gq-ans="${escapeHtml(c)}">
        <span class="opt-key">${idx + 1}</span>
        <span>${escapeHtml(c)}</span>
      </button>
    `).join('');
  }

  function handleGrammarQuizAnswer(ans) {
    if (gramState.qAnswered) return;
    gramState.qAnswered = true;
    const g = gramState.qList[gramState.qIndex];
    const ok = ans === g.qAnswer;

    document.querySelectorAll('#gramQOptions .quiz-opt').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.gqAns === g.qAnswer) btn.classList.add('correct');
      else if (btn.dataset.gqAns === ans && !ok) btn.classList.add('wrong');
    });

    if (ok) {
      gramState.qScore += 10 + Math.min(gramState.qCombo * 2, 10);
      gramState.qCombo++;
      addXP(10);
      sfxCorrect();
    } else {
      gramState.qCombo = 0;
      if (!gramState.qWrong.some((x) => x.id === g.id)) gramState.qWrong.push(g);
      sfxWrong();
    }
    $('gramQScore').textContent = gramState.qScore;
    $('gramQCombo').textContent = `🔥 ${gramState.qCombo}`;

    const fullSentence = g.qSentence.replace('（　　　）', g.qAnswer);
    const fb = $('gramQFb');
    fb.classList.remove('hidden', 'is-wrong');
    if (!ok) fb.classList.add('is-wrong');
    $('gramQFbTitle').textContent = ok ? '✅ Chính xác!' : `❌ Đáp án đúng: ${g.qAnswer}`;
    const pTip = GRAMMAR_PARTICLES[g.id];
    const sTip = GRAMMAR_SCAN_TIPS[g.id];
    $('gramQFbDetail').innerHTML = `<strong>${escapeHtml(g.pattern)}</strong> (${escapeHtml(g.form)}) = <strong>${escapeHtml(g.meaning)}</strong>${sTip ? `<br/>⚡ <strong style="color:var(--warn)">Mẹo lướt 3s:</strong> ${escapeHtml(sTip)}` : ''}${pTip ? `<br/>🏷️ <strong style="color:var(--accent)">Trợ từ / Dấu hiệu:</strong> ${escapeHtml(pTip)}` : ''}<br/>💡 ${escapeHtml(g.note)}`;
    speakJP(fullSentence, false);
  }

  // --- GRAMMAR PRACTICE DRILL (MONDAI 1 + ★ STAR ORDERING) ---
  function startGrammarPractice(overrideList = null) {
    let pool;
    if (overrideList && overrideList.length > 0) {
      pool = overrideList.slice();
    } else {
      const tf = $('gpTypeFilter') ? $('gpTypeFilter').value : 'all';
      pool = GRAMMAR_PRACTICE.filter((item) => tf === 'all' || item.kind === tf);
    }
    if (pool.length === 0) pool = GRAMMAR_PRACTICE.slice();
    gramState.gpList = shuffle(pool);
    gramState.gpIndex = 0;
    gramState.gpScore = 0;
    gramState.gpCombo = 0;
    gramState.gpAnswered = false;
    gramState.gpWrong = [];
    $('gpPlayWrap').classList.remove('hidden');
    $('gpDoneBox').classList.add('hidden');
    renderGrammarPracticeQuestion();
  }

  function renderGrammarPracticeQuestion() {
    if (gramState.gpIndex >= gramState.gpList.length) {
      const total = gramState.gpList.length;
      const correct = total - gramState.gpWrong.length;
      const acc = total > 0 ? Math.round((correct / total) * 100) : 0;
      $('gpPlayWrap').classList.add('hidden');
      $('gpDoneBox').classList.remove('hidden');
      $('gpDoneTitle').textContent = acc >= 80 ? '🏆 Xuất sắc! Bạn đã nắm chắc bài tập JLPT N4!' : '📝 Hoàn thành lượt Bài tập JLPT N4!';
      $('gpDoneSummary').textContent = `Đúng ${correct}/${total} câu (${acc}%) • Tổng điểm: ${gramState.gpScore}`;
      $('gpRetryWrongBtn').classList.toggle('hidden', gramState.gpWrong.length === 0);
      sfxWin();
      track('grammar_practice_completed', { total, correct, accuracy: acc, score: gramState.gpScore });
      return;
    }

    const item = gramState.gpList[gramState.gpIndex];
    gramState.gpAnswered = false;
    $('gpProgress').textContent = `${gramState.gpIndex + 1} / ${gramState.gpList.length}`;
    $('gpScore').textContent = gramState.gpScore;
    $('gpCombo').textContent = `🔥 ${gramState.gpCombo}`;
    $('gpTagBadge').textContent = item.tag;
    $('gpVi').textContent = `Nghĩa: ${item.vi}`;
    $('gpFb').classList.add('hidden');

    if (item.kind === 'mondai1') {
      $('gpSub').textContent = 'Chọn đáp án đúng theo dấu hiệu lướt 3 giây:';
      $('gpPromptMain').textContent = item.sentence;
      $('gpM1Options').classList.remove('hidden');
      $('gpStarWrap').classList.add('hidden');
      const choices = shuffle([item.answer, ...item.distractors]);
      $('gpM1Options').innerHTML = choices.map((c, idx) => `
        <button type="button" class="quiz-opt jp" data-gp-m1="${escapeHtml(c)}">
          <span class="opt-key">${idx + 1}</span>
          <span>${escapeHtml(c)}</span>
        </button>
      `).join('');
    } else {
      $('gpSub').textContent = 'Bấm chọn 4 mảnh ghép để xếp thành câu hoàn chỉnh (chú ý vị trí ★):';
      $('gpPromptMain').textContent = '';
      $('gpM1Options').classList.add('hidden');
      $('gpStarWrap').classList.remove('hidden');
      gramState.gpStarSlots = [null, null, null, null];
      gramState.gpStarPool = shuffle(item.chunks.map((text, idx) => ({ id: idx, text })));
      renderStarBuilder();
    }
  }

  function renderStarBuilder() {
    const item = gramState.gpList[gramState.gpIndex];
    if (!item || item.kind !== 'star') return;

    const slotsHtml = gramState.gpStarSlots.map((chipId, sIdx) => {
      const isStar = sIdx === item.starIndex;
      const chip = chipId !== null ? gramState.gpStarPool.find((c) => c.id === chipId) : null;
      let cls = 'star-slot';
      if (isStar) cls += ' is-star';
      if (chip) cls += ' filled';
      if (gramState.gpAnswered) {
        const expected = item.answerOrder[sIdx];
        cls += (chip && chip.text === expected) ? ' is-correct' : ' is-wrong';
      }
      const label = chip ? escapeHtml(chip.text) : (isStar ? '★' : `${sIdx + 1}`);
      return `<button type="button" class="${cls}" data-star-slot="${sIdx}" ${gramState.gpAnswered ? 'disabled' : ''}>${label}</button>`;
    }).join('');

    $('gpStarSentenceBox').innerHTML = `<span>${escapeHtml(item.prefix)}</span> ${slotsHtml} <span>${escapeHtml(item.suffix)}</span>`;

    const used = new Set(gramState.gpStarSlots.filter((x) => x !== null));
    $('gpStarBank').innerHTML = gramState.gpStarPool.map((c) => `
      <button type="button" class="star-chip" data-star-chip="${c.id}" ${(used.has(c.id) || gramState.gpAnswered) ? 'disabled' : ''}>${escapeHtml(c.text)}</button>
    `).join('');

    const allFilled = gramState.gpStarSlots.every((x) => x !== null);
    $('gpStarCheckBtn').disabled = !allFilled || gramState.gpAnswered;
    $('gpStarResetBtn').disabled = gramState.gpAnswered;
  }

  function handlePracticeMondai1(ans) {
    if (gramState.gpAnswered) return;
    gramState.gpAnswered = true;
    const item = gramState.gpList[gramState.gpIndex];
    const ok = ans === item.answer;

    document.querySelectorAll('#gpM1Options .quiz-opt').forEach((btn) => {
      btn.disabled = true;
      if (btn.dataset.gpM1 === item.answer) btn.classList.add('correct');
      else if (btn.dataset.gpM1 === ans && !ok) btn.classList.add('wrong');
    });

    if (ok) {
      gramState.gpScore += 10 + Math.min(gramState.gpCombo * 2, 10);
      gramState.gpCombo++;
      addXP(10);
      sfxCorrect();
    } else {
      gramState.gpCombo = 0;
      if (!gramState.gpWrong.some((x) => x.id === item.id)) gramState.gpWrong.push(item);
      sfxWrong();
    }
    $('gpScore').textContent = gramState.gpScore;
    $('gpCombo').textContent = `🔥 ${gramState.gpCombo}`;

    const fullSentence = item.sentence.replace('（　　　）', item.answer);
    const fb = $('gpFb');
    fb.classList.remove('hidden', 'is-wrong');
    if (!ok) fb.classList.add('is-wrong');
    $('gpFbTitle').textContent = ok ? '✅ Chính xác!' : `❌ Đáp án đúng: ${item.answer}`;
    $('gpFbDetail').innerHTML = `<strong>${escapeHtml(fullSentence)}</strong><br/>⚡ <strong style="color:var(--warn)">Mẹo giải:</strong> ${escapeHtml(item.tip)}`;
    speakJP(fullSentence, false);
  }

  function handlePracticeStarCheck() {
    if (gramState.gpAnswered) return;
    const item = gramState.gpList[gramState.gpIndex];
    if (!item || gramState.gpStarSlots.some((x) => x === null)) return;

    gramState.gpAnswered = true;
    const userWords = gramState.gpStarSlots.map((id) => gramState.gpStarPool.find((c) => c.id === id).text);
    const isExact = userWords.every((w, i) => w === item.answerOrder[i]);
    const starWord = item.answerOrder[item.starIndex];
    const starCorrect = userWords[item.starIndex] === starWord;
    const ok = isExact;

    renderStarBuilder();

    if (ok) {
      gramState.gpScore += 15 + Math.min(gramState.gpCombo * 2, 12);
      gramState.gpCombo++;
      addXP(12);
      sfxCorrect();
    } else {
      gramState.gpCombo = 0;
      if (!gramState.gpWrong.some((x) => x.id === item.id)) gramState.gpWrong.push(item);
      sfxWrong();
    }
    $('gpScore').textContent = gramState.gpScore;
    $('gpCombo').textContent = `🔥 ${gramState.gpCombo}`;

    const fullSentence = `${item.prefix} ${item.answerOrder.join(' ')} ${item.suffix}`;
    const fb = $('gpFb');
    fb.classList.remove('hidden', 'is-wrong');
    if (!ok) fb.classList.add('is-wrong');
    $('gpFbTitle').textContent = ok
      ? `✅ Chuẩn xác! Đáp án ★ là 「${starWord}」`
      : (starCorrect ? `⚠️ Đúng vị trí ★「${starWord}」nhưng thứ tự các mảnh khác chưa chuẩn!` : `❌ Đáp án ★ đúng là 「${starWord}」`);
    $('gpFbDetail').innerHTML = `<strong>Câu chuẩn:</strong> <span class="jp">${escapeHtml(fullSentence)}</span><br/>⚡ <strong style="color:var(--warn)">Mẹo Mondai 2:</strong> ${escapeHtml(item.tip)}`;
    speakJP(`${item.prefix}${item.answerOrder.join('')}${item.suffix}`, false);
  }

  // --- VOCAB LIST ---
  function renderVocabList() {
    const q = $('searchInput').value.trim().toLowerCase();
    const topic = $('listTopicFilter').value;
    const statusF = $('listStatusFilter').value;

    const filtered = getActiveVocab().filter((v) => {
      if (topic !== 'all' && v.topic !== topic) return false;
      const st = getStatus(v.id);
      if (statusF === 'hot' && !HOT_VOCAB_IDS.has(v.id)) return false;
      else if (statusF !== 'all' && statusF !== 'hot' && st !== statusF) return false;
      if (q) {
        const ex = VOCAB_SENTENCES[v.id];
        const exText = ex ? `${ex.jp} ${ex.kana} ${ex.vi}` : '';
        const hay = `${v.id} ${v.jp} ${v.kana} ${v.romaji} ${v.meaning} ${v.note} ${v.topic} ${exText}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / listState.perPage));
    if (listState.page > totalPages) listState.page = totalPages;
    const start = (listState.page - 1) * listState.perPage;
    const pageItems = filtered.slice(start, start + listState.perPage);

    $('listResultCount').textContent = `Hiển thị ${pageItems.length} / ${filtered.length} từ (Trang ${listState.page}/${totalPages})`;

    const pag = $('listPagination');
    pag.innerHTML = `
      <button class="btn-ghost btn-sm" id="btnPagePrev" ${listState.page <= 1 ? 'disabled' : ''}>← Trước</button>
      <button class="btn-ghost btn-sm" id="btnPageNext" ${listState.page >= totalPages ? 'disabled' : ''}>Sau →</button>
    `;

    const statusLabel = { new: 'Chưa học', learning: 'Đang ôn', mastered: 'Đã thuộc ✅' };
    $('vocabTableBody').innerHTML = pageItems.map((v) => {
      const st = getStatus(v.id);
      const isHot = HOT_VOCAB_IDS.has(v.id);
      const ex = VOCAB_SENTENCES[v.id];
      const exHtml = ex ? `
        <div class="list-ex-box">
          <div class="list-ex-row">
            <button type="button" class="mini-speak" data-speak="${escapeHtml(ex.jp)}" title="Nghe câu ví dụ">🔊</button>
            <span class="list-ex-jp jp">${escapeHtml(ex.jp)}</span>
          </div>
          <div class="list-ex-vi">${escapeHtml(ex.vi)}</div>
        </div>
      ` : '';
      return `
        <tr>
          <td class="muted">${v.id}</td>
          <td>
            <div class="vocab-jp-cell">
              <button class="mini-speak" data-speak="${escapeHtml(v.jp)}" title="Nghe phát âm">🔊</button>
              <span>${escapeHtml(v.jp)}</span>
              ${isHot ? '<span class="vocab-hot-badge">🔥 Tủ JLPT</span>' : ''}
            </div>
          </td>
          <td>
            <div class="jp">${escapeHtml(v.kana)}</div>
            <small class="muted">${escapeHtml(v.romaji)}</small>
          </td>
          <td><strong>${escapeHtml(v.meaning)}</strong></td>
          <td class="muted">${escapeHtml(v.note)}${exHtml}</td>
          <td><span class="badge">${escapeHtml(v.topic)}</span></td>
          <td>
            <button class="status-cycle-btn ${st}" data-cycle-id="${v.id}" title="Nhấn để đổi trạng thái">
              ${statusLabel[st]}
            </button>
          </td>
        </tr>
      `;
    }).join('');
  }

  // --- EVENTS ---
  function bindEvents() {
    // Nav tabs
    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        customSubset = null;
        switchTab(btn.dataset.tab);
      });
    });

    // Deck switcher
    $('deckPills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-deck]');
      if (!btn) return;
      setActiveDeck(btn.dataset.deck);
      const label = btn.dataset.deck === 'common'
        ? '⭐ Bộ Thông dụng N4 (145 từ)'
        : btn.dataset.deck === 'core'
          ? '📘 Bộ gốc N4 (656 từ)'
          : '📚 Tất cả (780 từ)';
      showToast(`Đã chuyển sang ${label}`);
    });

    // JLPT Cheat Sheet Modal
    const closeJlptModal = () => $('jlptModal').classList.add('hidden');
    $('btnJlptGuide').addEventListener('click', () => {
      $('jlptModal').classList.remove('hidden');
      if ($('btnCloseJlptModal')) $('btnCloseJlptModal').focus();
      track('jlpt_guide_opened');
    });
    $('btnCloseJlptModal').addEventListener('click', closeJlptModal);
    $('btnCloseJlptModal2').addEventListener('click', closeJlptModal);
    $('jlptModal').addEventListener('click', (e) => {
      if (e.target === $('jlptModal')) closeJlptModal();
    });
    $('btnPracticeTrapsFromModal').addEventListener('click', () => {
      closeJlptModal();
      quiz.source = 'jlpt_traps';
      $('quizSourceGroup').querySelectorAll('.pill-opt').forEach((b) => {
        b.classList.toggle('active', b.dataset.val === 'jlpt_traps');
      });
      switchTab('quiz');
      startQuiz();
    });
    if ($('btnPracticeVocabContextFromModal')) {
      $('btnPracticeVocabContextFromModal').addEventListener('click', () => {
        closeJlptModal();
        quiz.source = 'vocab_context';
        $('quizSourceGroup').querySelectorAll('.pill-opt').forEach((b) => {
          b.classList.toggle('active', b.dataset.val === 'vocab_context');
        });
        switchTab('quiz');
        startQuiz();
      });
    }
    if ($('btnQuickVocabContext')) {
      $('btnQuickVocabContext').addEventListener('click', () => {
        quiz.source = 'vocab_context';
        $('quizSourceGroup').querySelectorAll('.pill-opt').forEach((b) => {
          b.classList.toggle('active', b.dataset.val === 'vocab_context');
        });
        switchTab('quiz');
        startQuiz();
      });
    }
    if ($('fcExSpeakBtn')) {
      $('fcExSpeakBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        const jp = $('fcExSpeakBtn').dataset.speak;
        if (jp) speakJP(jp, $('fcSlowSpeak') ? $('fcSlowSpeak').checked : false);
      });
    }
    $('btnOpenGramScanFromModal').addEventListener('click', () => {
      closeJlptModal();
      gramState.mode = 'scan';
      $('gramModeGroup').querySelectorAll('.pill-opt').forEach((b) => {
        b.classList.toggle('active', b.dataset.val === 'scan');
      });
      switchTab('grammar');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('jlptModal').classList.contains('hidden')) closeJlptModal();
    });

    // Header buttons
    $('btnSound').addEventListener('click', () => {
      state.sound = !state.sound;
      saveState();
      renderHeaderStats();
    });

    $('btnTheme').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      renderHeaderStats();
    });

    // Global filters
    $('filterPack').addEventListener('change', onFilterChange);
    $('filterTopic').addEventListener('change', onFilterChange);
    $('filterStatus').addEventListener('change', onFilterChange);
    $('btnResetFilter').addEventListener('click', () => {
      customSubset = null;
      $('filterPack').value = 'all';
      $('filterTopic').value = 'all';
      $('filterStatus').value = 'all';
      onFilterChange();
    });

    // Dashboard Quick Actions
    $('btnQuickFlashcard').addEventListener('click', () => {
      const p = $('btnQuickFlashcard').dataset.pack || '1';
      customSubset = null;
      $('filterPack').value = p;
      $('filterTopic').value = 'all';
      $('filterStatus').value = 'unmastered';
      filter.pack = p;
      filter.topic = 'all';
      filter.status = 'unmastered';
      switchTab('flashcard');
    });

    $('btnQuickQuiz').addEventListener('click', () => {
      customSubset = null;
      $('filterPack').value = 'all';
      $('filterTopic').value = 'all';
      $('filterStatus').value = 'unmastered';
      filter.pack = 'all';
      filter.topic = 'all';
      filter.status = 'unmastered';
      quiz.count = '20';
      switchTab('quiz');
      startQuiz(getFilteredVocab());
    });

    $('btnQuickReview').addEventListener('click', () => {
      const learningItems = VOCAB.filter((v) => getStatus(v.id) === 'learning');
      if (learningItems.length === 0) {
        showToast('Bạn chưa có từ nào ở trạng thái Đang ôn / Hay sai!');
        return;
      }
      customSubset = null;
      $('filterPack').value = 'all';
      $('filterTopic').value = 'all';
      $('filterStatus').value = 'learning';
      filter.pack = 'all';
      filter.topic = 'all';
      filter.status = 'learning';
      switchTab('flashcard');
    });

    $('btnQuickMatch').addEventListener('click', () => {
      customSubset = null;
      switchTab('match');
    });

    // Packs Grid clicks
    $('packsGrid').addEventListener('click', (e) => {
      const fcBtn = e.target.closest('[data-pack-fc]');
      const qzBtn = e.target.closest('[data-pack-qz]');
      if (fcBtn) {
        const p = fcBtn.dataset.packFc;
        customSubset = null;
        $('filterPack').value = p;
        $('filterTopic').value = 'all';
        $('filterStatus').value = 'all';
        filter.pack = p;
        filter.topic = 'all';
        filter.status = 'all';
        switchTab('flashcard');
      } else if (qzBtn) {
        const p = qzBtn.dataset.packQz;
        customSubset = null;
        $('filterPack').value = p;
        $('filterTopic').value = 'all';
        $('filterStatus').value = 'all';
        filter.pack = p;
        filter.topic = 'all';
        filter.status = 'all';
        switchTab('quiz');
        startQuiz(getFilteredVocab());
      }
    });

    // Flashcard controls
    $('fcCard').addEventListener('click', (e) => {
      const radBtn = e.target.closest('[data-open-rad]');
      if (radBtn) {
        e.stopPropagation();
        const rk = radBtn.dataset.openRad;
        radState.mode = 'explore';
        radState.selectedKey = rk;
        $('radModeGroup').querySelectorAll('.pill-opt').forEach((b) => b.classList.toggle('active', b.dataset.val === 'explore'));
        $('radExplorePanel').classList.remove('hidden');
        $('radGamePanel').classList.add('hidden');
        switchTab('radicals');
        openRadicalDetail(rk, true);
        return;
      }
      if (e.target.closest('.btn-speak')) return;
      flipFlashcard();
    });
    $('fcFlipBtn').addEventListener('click', flipFlashcard);
    $('fcSpeakFront').addEventListener('click', (e) => {
      e.stopPropagation();
      if (fc.deck[fc.index]) speakJP(fc.deck[fc.index].jp, $('fcSlowSpeak').checked);
    });
    $('fcSpeakBack').addEventListener('click', (e) => {
      e.stopPropagation();
      if (fc.deck[fc.index]) speakJP(fc.deck[fc.index].jp, $('fcSlowSpeak').checked);
    });
    $('fcRateAgain').addEventListener('click', () => rateFlashcard('again'));
    $('fcRateHard').addEventListener('click', () => rateFlashcard('hard'));
    $('fcRateGood').addEventListener('click', () => rateFlashcard('good'));
    $('fcPrev').addEventListener('click', () => {
      if (fc.index > 0) {
        fc.index--;
        renderFlashcard();
      }
    });
    $('fcNext').addEventListener('click', () => {
      if (fc.index < fc.deck.length - 1) {
        fc.index++;
        renderFlashcard();
      }
    });
    // Flashcard roadmap & stage events
    $('fcChunkGroup').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-size]');
      if (!btn) return;
      $('fcChunkGroup').querySelectorAll('.pill-opt').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      fc.chunkSize = Number(btn.dataset.size) || 10;
      showFlashcardMap();
    });

    $('fcContinueStageBtn').addEventListener('click', () => {
      const idx = Number($('fcContinueStageBtn').dataset.stageIdx) || 0;
      startFlashcardStage(idx, false);
    });

    $('fcStagesGrid').addEventListener('click', (e) => {
      const card = e.target.closest('[data-stage-idx]');
      if (!card) return;
      startFlashcardStage(Number(card.dataset.stageIdx), false);
    });

    $('fcBackToMap').addEventListener('click', showFlashcardMap);
    $('fcDoneToMap').addEventListener('click', showFlashcardMap);
    $('fcNextStage').addEventListener('click', () => {
      if (fc.stageIdx + 1 < fc.stages.length) {
        startFlashcardStage(fc.stageIdx + 1, false);
      }
    });

    $('fcShuffle').addEventListener('click', () => {
      startFlashcardStage(fc.stageIdx, true);
      showToast('Đã xáo trộn thẻ trong chặng này!');
    });
    ['fcShowKana', 'fcShowRomaji', 'fcReverse'].forEach((id) => {
      $(id).addEventListener('change', () => {
        if (fc.deck.length > 0 && fc.index < fc.deck.length) renderFlashcard();
      });
    });
    $('fcRestart').addEventListener('click', () => startFlashcardStage(fc.stageIdx, true));
    $('fcToQuiz').addEventListener('click', () => {
      const items = fc.currentStageItems.length > 0 ? fc.currentStageItems.slice() : getFilteredVocab();
      switchTab('quiz');
      startQuiz(items);
    });

    // Quiz setup pills
    function bindPillGroup(groupId, setter) {
      $(groupId).addEventListener('click', (e) => {
        const btn = e.target.closest('.pill-opt');
        if (!btn) return;
        $(groupId).querySelectorAll('.pill-opt').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        setter(btn.dataset.val);
      });
    }
    bindPillGroup('quizSourceGroup', (v) => {
      quiz.source = v;
      renderQuizStagesPicker();
    });
    bindPillGroup('quizTypeGroup', (v) => { quiz.type = v; });
    bindPillGroup('quizCountGroup', (v) => { quiz.count = v; });
    bindPillGroup('quizModeGroup', (v) => { quiz.mode = v; });

    $('qspChips').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-qsp-idx]');
      if (!chip) return;
      const idx = Number(chip.dataset.qspIdx);
      if (quiz.selectedStages.includes(idx)) {
        quiz.selectedStages = quiz.selectedStages.filter((i) => i !== idx);
      } else {
        quiz.selectedStages.push(idx);
        quiz.selectedStages.sort((a, b) => a - b);
      }
      renderQuizStagesPicker();
    });

    $('qspSelectAll').addEventListener('click', () => {
      quiz.selectedStages = getCompletedStageIndices(fc.chunkSize);
      renderQuizStagesPicker();
    });

    $('qspClearAll').addEventListener('click', () => {
      quiz.selectedStages = [];
      renderQuizStagesPicker();
    });

    $('btnGoFcFromQuiz').addEventListener('click', () => {
      customSubset = null;
      switchTab('flashcard');
    });

    $('btnStartQuiz').addEventListener('click', () => startQuiz());
    $('btnQuitQuiz').addEventListener('click', showQuizSetup);
    $('quizSpeakBtn').addEventListener('click', () => {
      const q = quiz.questions[quiz.index];
      if (q) speakJP(q.item.jp, false);
    });
    $('quizOptions').addEventListener('click', (e) => {
      const btn = e.target.closest('.quiz-opt');
      if (btn) handleQuizAnswer(btn.dataset.choiceId, btn.dataset.choiceVal);
    });
    $('btnNextQuiz').addEventListener('click', () => {
      quiz.index++;
      renderQuizQuestion();
    });
    $('btnNewQuiz').addEventListener('click', showQuizSetup);
    $('btnRetryWrongQuiz').addEventListener('click', () => {
      const unique = Array.from(new Map(quiz.wrongItems.map((i) => [i.id, i])).values());
      if (unique.length < 4) {
        // Bổ sung thêm từ ngẫu nhiên cho đủ 4 câu nếu muốn hoặc vẫn thi được vì distractor lấy từ VOCAB!
        startQuiz(unique);
      } else {
        startQuiz(unique);
      }
    });
    $('btnReviewWrongFc').addEventListener('click', () => {
      customSubset = Array.from(new Map(quiz.wrongItems.map((i) => [i.id, i])).values());
      switchTab('flashcard');
    });

    // Radicals tab events
    bindPillGroup('radModeGroup', (v) => {
      radState.mode = v;
      $('radExplorePanel').classList.toggle('hidden', v !== 'explore');
      $('radKanjiFcPanel').classList.toggle('hidden', v !== 'kanji_fc');
      $('radKanjiQuizPanel').classList.toggle('hidden', v !== 'kanji_quiz');
      $('radRhymePanel').classList.toggle('hidden', v !== 'rhyme');
      $('radGamePanel').classList.toggle('hidden', v !== 'game');
      if (v === 'kanji_fc') initKanjiFlashcard(false);
      if (v === 'kanji_quiz') startKanjiQuiz();
      if (v === 'rhyme') renderRhymeGuide();
      if (v === 'game') nextRadGameQuestion();
    });

    $('radStudyKanjiFc').addEventListener('click', () => {
      const rk = radState.selectedKey || 'all';
      radState.mode = 'kanji_fc';
      $('radModeGroup').querySelectorAll('.pill-opt').forEach((b) => b.classList.toggle('active', b.dataset.val === 'kanji_fc'));
      $('radExplorePanel').classList.add('hidden');
      $('radKanjiQuizPanel').classList.add('hidden');
      $('radRhymePanel').classList.add('hidden');
      $('radGamePanel').classList.add('hidden');
      $('radKanjiFcPanel').classList.remove('hidden');
      initKanjiFlashcard(false, rk);
    });

    $('radStudyKanjiQuiz').addEventListener('click', () => {
      const rk = radState.selectedKey || 'all';
      radState.mode = 'kanji_quiz';
      $('radModeGroup').querySelectorAll('.pill-opt').forEach((b) => b.classList.toggle('active', b.dataset.val === 'kanji_quiz'));
      $('radExplorePanel').classList.add('hidden');
      $('radKanjiFcPanel').classList.add('hidden');
      $('radRhymePanel').classList.add('hidden');
      $('radGamePanel').classList.add('hidden');
      $('radKanjiQuizPanel').classList.remove('hidden');
      startKanjiQuiz(null, rk);
    });

    // Single-Kanji Quiz controls
    $('kqRadFilter').addEventListener('change', () => startKanjiQuiz());
    $('kqStatusFilter').addEventListener('change', () => startKanjiQuiz());
    $('kqTypeSelect').addEventListener('change', () => startKanjiQuiz());
    $('kqRestartBtn').addEventListener('click', () => startKanjiQuiz());
    $('kqNewRoundBtn').addEventListener('click', () => startKanjiQuiz());
    $('kqRetryWrongBtn').addEventListener('click', () => startKanjiQuiz(kq.wrongKanji.slice()));
    $('kqSpeakBtn').addEventListener('click', () => {
      const q = kq.questions[kq.index];
      if (q) speakJP(q.k, false);
    });
    $('kqOptions').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-kq-ans]');
      if (btn) handleKanjiQuizAnswer(btn.dataset.kqAns);
    });
    $('kqNextBtn').addEventListener('click', () => {
      kq.index++;
      renderKanjiQuizQuestion();
    });

    // Single-Kanji Flashcard controls
    $('kfcRadFilter').addEventListener('change', () => initKanjiFlashcard(false));
    $('kfcStatusFilter').addEventListener('change', () => initKanjiFlashcard(false));
    $('kfcShuffle').addEventListener('click', () => {
      initKanjiFlashcard(true);
      showToast('Đã xáo trộn bộ Kanji lẻ!');
    });
    const flipKfc = () => {
      kfc.flipped = !kfc.flipped;
      $('kfcCard').classList.toggle('flipped', kfc.flipped);
      sfxFlip();
    };
    $('kfcCard').addEventListener('click', (e) => {
      const spk = e.target.closest('[data-speak]');
      if (spk) {
        e.stopPropagation();
        speakJP(spk.dataset.speak, false);
        return;
      }
      const lkp = e.target.closest('[data-lookup-id]');
      if (lkp) {
        e.stopPropagation();
        openWordLookup(lkp.dataset.lookupId);
        return;
      }
      if (e.target.closest('.btn-speak')) return;
      flipKfc();
    });
    $('kfcFlip').addEventListener('click', flipKfc);
    const speakCurKanji = (e) => {
      e.stopPropagation();
      const k = kfc.deck[kfc.index];
      if (k) speakJP(k, false);
    };
    $('kfcSpeakFront').addEventListener('click', speakCurKanji);
    $('kfcSpeakBack').addEventListener('click', speakCurKanji);
    $('kfcPrev').addEventListener('click', () => {
      if (kfc.index > 0) {
        kfc.index--;
        renderKanjiFlashcard();
      }
    });
    $('kfcNext').addEventListener('click', () => {
      if (kfc.index < kfc.deck.length - 1) {
        kfc.index++;
        renderKanjiFlashcard();
      }
    });
    $('kfcRateAgain').addEventListener('click', () => {
      const k = kfc.deck[kfc.index];
      if (k) {
        setKanjiMastered(k, false);
        const insertAt = Math.min(kfc.index + 4, kfc.deck.length);
        kfc.deck.splice(insertAt, 0, k);
        sfxWrong();
      }
      kfc.index++;
      renderKanjiFlashcard();
    });
    $('kfcRateGood').addEventListener('click', () => {
      const k = kfc.deck[kfc.index];
      if (k) {
        setKanjiMastered(k, true);
        addXP(10);
        sfxCorrect();
      }
      kfc.index++;
      renderKanjiFlashcard();
    });

    // Word Quick Lookup Modal controls
    const closeWordModal = () => $('wordLookupModal').classList.add('hidden');
    $('btnCloseWordModal').addEventListener('click', closeWordModal);
    $('btnCloseWordModal2').addEventListener('click', closeWordModal);
    $('wordLookupModal').addEventListener('click', (e) => {
      if (e.target === $('wordLookupModal')) closeWordModal();
    });
    $('wlSpeakBtn').addEventListener('click', () => {
      const w = vocabById.get(activeLookupWordId);
      if (w) speakJP(w.jp, false);
    });
    $('wlSlowSpeakBtn').addEventListener('click', () => {
      const w = vocabById.get(activeLookupWordId);
      if (w) speakJP(w.jp, true);
    });
    $('wlKanjiParts').addEventListener('click', (e) => {
      const kBtn = e.target.closest('[data-speak-kanji]');
      if (kBtn) speakJP(kBtn.dataset.speakKanji, false);
    });
    $('wlStatusBtn').addEventListener('click', () => {
      if (!activeLookupWordId) return;
      const cur = getStatus(activeLookupWordId);
      const next = cur === 'new' ? 'learning' : cur === 'learning' ? 'mastered' : 'new';
      setStatus(activeLookupWordId, next);
      const statusLabel = { new: 'Chưa học', learning: 'Đang ôn', mastered: 'Đã thuộc ✅' };
      $('wlStatusBtn').className = `status-cycle-btn ${next}`;
      $('wlStatusBtn').textContent = statusLabel[next];
    });
    $('wlStudyCardBtn').addEventListener('click', () => {
      const w = vocabById.get(activeLookupWordId);
      if (!w) return;
      closeWordModal();
      customSubset = [w];
      switchTab('flashcard');
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('wordLookupModal').classList.contains('hidden')) closeWordModal();
    });

    $('rhymeSearchInput').addEventListener('input', renderRhymeGuide);
    $('radRhymePanel').addEventListener('click', (e) => {
      const spk = e.target.closest('[data-speak]');
      if (spk) speakJP(spk.dataset.speak, false);
    });

    $('radSearchInput').addEventListener('input', renderRadicalsExplorer);

    $('radicalsGrid').addEventListener('click', (e) => {
      const tile = e.target.closest('[data-rad-key]');
      if (tile) openRadicalDetail(tile.dataset.radKey, true);
    });

    $('radCloseDetail').addEventListener('click', () => {
      radState.selectedKey = null;
      $('radDetailCard').classList.add('hidden');
      document.querySelectorAll('#radicalsGrid .rad-tile').forEach((el) => el.classList.remove('active'));
    });

    $('radKanjiGrid').addEventListener('click', (e) => {
      const kBtn = e.target.closest('[data-speak-kanji]');
      if (kBtn) {
        speakJP(kBtn.dataset.speakKanji, false);
        return;
      }
      const lkp = e.target.closest('[data-lookup-id]');
      if (lkp) {
        openWordLookup(lkp.dataset.lookupId);
        return;
      }
      const btn = e.target.closest('[data-speak]');
      if (btn) speakJP(btn.dataset.speak, false);
    });

    $('radStudyFc').addEventListener('click', () => {
      const words = wordsByRadical[radState.selectedKey] || [];
      if (words.length === 0) return;
      customSubset = words.slice();
      switchTab('flashcard');
      showToast(`Đang học ${words.length} từ N4 chứa bộ ${radState.selectedKey}!`);
    });

    $('radStudyQuiz').addEventListener('click', () => {
      const words = wordsByRadical[radState.selectedKey] || [];
      if (words.length < 4) {
        showToast('Bộ thủ này có ít hơn 4 từ N4!');
        return;
      }
      customSubset = words.slice();
      switchTab('quiz');
      startQuiz(words);
    });

    $('radGameOptions').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rg-val]');
      if (btn) handleRadGameAnswer(btn.dataset.rgVal);
    });

    $('radGameNext').addEventListener('click', nextRadGameQuestion);

    // Grammar tab events
    bindPillGroup('gramModeGroup', (v) => {
      gramState.mode = v;
      renderGrammarTab();
    });
    $('gramGroupFilter').addEventListener('change', renderGrammarTab);
    $('gramStatusFilter').addEventListener('change', renderGrammarTab);
    $('gramSearchInput').addEventListener('input', () => {
      if (gramState.mode === 'list') renderGrammarList();
    });
    $('gramListPanel').addEventListener('click', (e) => {
      const spk = e.target.closest('[data-speak]');
      if (spk) {
        speakJP(spk.dataset.speak, false);
        return;
      }
      const tog = e.target.closest('[data-gram-toggle]');
      if (tog) {
        const id = Number(tog.dataset.gramToggle);
        const next = !isGrammarMastered(id);
        setGrammarMastered(id, next);
        if (next) addXP(8);
        updateGrammarProgressHeader();
        renderGrammarList();
      }
    });
    $('gramFcCard').addEventListener('click', (e) => {
      if (e.target.closest('.btn-speak')) return;
      gramState.fcFlipped = !gramState.fcFlipped;
      $('gramFcCard').classList.toggle('flipped', gramState.fcFlipped);
    });
    $('gramFcFlip').addEventListener('click', () => {
      gramState.fcFlipped = !gramState.fcFlipped;
      $('gramFcCard').classList.toggle('flipped', gramState.fcFlipped);
    });
    const speakCurGramEx = (e) => {
      e.stopPropagation();
      const g = gramState.fcDeck[gramState.fcIndex];
      if (g) speakJP(g.exJp, false);
    };
    $('gramFcSpeakFront').addEventListener('click', speakCurGramEx);
    $('gramFcSpeakBack').addEventListener('click', speakCurGramEx);
    $('gramFcShuffle').addEventListener('click', () => {
      initGrammarFlashcard(true);
      showToast('Đã xáo trộn thẻ cấu trúc!');
    });
    $('gramFcPrev').addEventListener('click', () => {
      if (gramState.fcIndex > 0) {
        gramState.fcIndex--;
        renderGrammarFlashcard();
      }
    });
    $('gramFcNext').addEventListener('click', () => {
      if (gramState.fcIndex < gramState.fcDeck.length - 1) {
        gramState.fcIndex++;
        renderGrammarFlashcard();
      }
    });
    $('gramFcAgain').addEventListener('click', () => {
      const g = gramState.fcDeck[gramState.fcIndex];
      if (g) {
        setGrammarMastered(g.id, false);
        const insertAt = Math.min(gramState.fcIndex + 4, gramState.fcDeck.length);
        gramState.fcDeck.splice(insertAt, 0, g);
        sfxWrong();
      }
      gramState.fcIndex++;
      updateGrammarProgressHeader();
      renderGrammarFlashcard();
    });
    $('gramFcGood').addEventListener('click', () => {
      const g = gramState.fcDeck[gramState.fcIndex];
      if (g) {
        setGrammarMastered(g.id, true);
        addXP(10);
        sfxCorrect();
      }
      gramState.fcIndex++;
      updateGrammarProgressHeader();
      renderGrammarFlashcard();
    });
    $('gramQOptions').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gq-ans]');
      if (btn) handleGrammarQuizAnswer(btn.dataset.gqAns);
    });
    $('gramQNextBtn').addEventListener('click', () => {
      gramState.qIndex++;
      renderGrammarQuizQuestion();
    });
    $('gramQCountSelect').addEventListener('change', () => startGrammarQuiz());
    $('gramQRestart').addEventListener('click', () => startGrammarQuiz());
    $('gramQNewRound').addEventListener('click', () => startGrammarQuiz());
    $('gramQRetryWrong').addEventListener('click', () => startGrammarQuiz(gramState.qWrong.slice()));
    $('gramScanPanel').addEventListener('click', (e) => {
      if (e.target.closest('#scanStartPracticeM1Btn')) {
        $('gpTypeFilter').value = 'mondai1';
        gramState.mode = 'practice';
        $('gramModeGroup').querySelectorAll('.pill-opt').forEach((b) => {
          b.classList.toggle('active', b.dataset.val === 'practice');
        });
        renderGrammarTab();
        return;
      }
      if (e.target.closest('#scanStartPracticeStarBtn')) {
        $('gpTypeFilter').value = 'star';
        gramState.mode = 'practice';
        $('gramModeGroup').querySelectorAll('.pill-opt').forEach((b) => {
          b.classList.toggle('active', b.dataset.val === 'practice');
        });
        renderGrammarTab();
        return;
      }
      if (e.target.closest('#scanStartHotQuizBtn')) {
        $('gramGroupFilter').value = 'all';
        $('gramStatusFilter').value = 'hot';
        gramState.mode = 'quiz';
        $('gramModeGroup').querySelectorAll('.pill-opt').forEach((b) => {
          b.classList.toggle('active', b.dataset.val === 'quiz');
        });
        renderGrammarTab();
        return;
      }
      if (e.target.closest('#scanStartTrapQuizBtn')) {
        quiz.source = 'jlpt_traps';
        $('quizSourceGroup').querySelectorAll('.pill-opt').forEach((b) => {
          b.classList.toggle('active', b.dataset.val === 'jlpt_traps');
        });
        switchTab('quiz');
        startQuiz();
      }
    });

    // Grammar Practice Drill events (Mondai 1 + Star Ordering)
    $('gpTypeFilter').addEventListener('change', () => startGrammarPractice());
    $('gpRestartBtn').addEventListener('click', () => startGrammarPractice());
    $('gpNewRoundBtn').addEventListener('click', () => startGrammarPractice());
    $('gpRetryWrongBtn').addEventListener('click', () => startGrammarPractice(gramState.gpWrong.slice()));
    $('gpM1Options').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gp-m1]');
      if (btn) handlePracticeMondai1(btn.dataset.gpM1);
    });
    $('gpStarBank').addEventListener('click', (e) => {
      if (gramState.gpAnswered) return;
      const chipBtn = e.target.closest('[data-star-chip]');
      if (!chipBtn) return;
      const chipId = Number(chipBtn.dataset.starChip);
      const emptyIdx = gramState.gpStarSlots.indexOf(null);
      if (emptyIdx !== -1) {
        gramState.gpStarSlots[emptyIdx] = chipId;
        renderStarBuilder();
      }
    });
    $('gpStarSentenceBox').addEventListener('click', (e) => {
      if (gramState.gpAnswered) return;
      const slotBtn = e.target.closest('[data-star-slot]');
      if (!slotBtn) return;
      const sIdx = Number(slotBtn.dataset.starSlot);
      if (gramState.gpStarSlots[sIdx] !== null) {
        gramState.gpStarSlots[sIdx] = null;
        renderStarBuilder();
      }
    });
    $('gpStarResetBtn').addEventListener('click', () => {
      if (gramState.gpAnswered) return;
      gramState.gpStarSlots = [null, null, null, null];
      renderStarBuilder();
    });
    $('gpStarCheckBtn').addEventListener('click', handlePracticeStarCheck);
    $('gpNextBtn').addEventListener('click', () => {
      gramState.gpIndex++;
      renderGrammarPracticeQuestion();
    });

    // Match game
    $('matchBoard').addEventListener('click', (e) => {
      const tile = e.target.closest('.match-tile');
      if (tile) handleMatchClick(Number(tile.dataset.idx));
    });
    $('btnNewMatch').addEventListener('click', startMatchGame);
    $('btnMatchAgain').addEventListener('click', startMatchGame);

    // Vocab List
    $('searchInput').addEventListener('input', () => {
      listState.page = 1;
      renderVocabList();
    });
    $('listTopicFilter').addEventListener('change', () => {
      listState.page = 1;
      renderVocabList();
    });
    $('listStatusFilter').addEventListener('change', () => {
      listState.page = 1;
      renderVocabList();
    });
    $('listPagination').addEventListener('click', (e) => {
      if (e.target.id === 'btnPagePrev' && listState.page > 1) {
        listState.page--;
        renderVocabList();
      } else if (e.target.id === 'btnPageNext') {
        listState.page++;
        renderVocabList();
      }
    });
    $('vocabTableBody').addEventListener('click', (e) => {
      const spk = e.target.closest('[data-speak]');
      if (spk) {
        speakJP(spk.dataset.speak, false);
        return;
      }
      const cyc = e.target.closest('[data-cycle-id]');
      if (cyc) {
        const id = Number(cyc.dataset.cycleId);
        const cur = getStatus(id);
        const next = cur === 'new' ? 'learning' : cur === 'learning' ? 'mastered' : 'new';
        setStatus(id, next);
        renderVocabList();
      }
    });

    // Export / Import / Reset
    $('btnExportData').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `n4-vocab-dojo-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Đã tải xuống file sao lưu tiến độ!');
    });

    $('importDataInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          if (typeof imported !== 'object' || !imported.statusById) throw new Error('Invalid');
          state = { ...defaultProgress, ...imported };
          saveState();
          renderHeaderStats();
          renderVocabList();
          showToast('Khôi phục tiến độ thành công!');
        } catch (_) {
          showToast('File sao lưu không hợp lệ!');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    $('btnResetProgress').addEventListener('click', () => {
      if (!confirm('Bạn có chắc muốn xóa toàn bộ tiến độ học 656 từ không?')) return;
      state = { ...defaultProgress, theme: state.theme, sound: state.sound };
      saveState();
      renderHeaderStats();
      renderVocabList();
      showToast('Đã đặt lại toàn bộ tiến độ!');
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

      if (currentTab === 'flashcard' && !$('fcStage').classList.contains('hidden')) {
        if (e.code === 'Space') {
          e.preventDefault();
          flipFlashcard();
        } else if (e.key === '1') {
          rateFlashcard('again');
        } else if (e.key === '2') {
          rateFlashcard('hard');
        } else if (e.key === '3') {
          rateFlashcard('good');
        } else if (e.key.toLowerCase() === 's') {
          if (fc.deck[fc.index]) speakJP(fc.deck[fc.index].jp, $('fcSlowSpeak').checked);
        } else if (e.key === 'ArrowLeft' && fc.index > 0) {
          fc.index--;
          renderFlashcard();
        } else if (e.key === 'ArrowRight' && fc.index < fc.deck.length - 1) {
          fc.index++;
          renderFlashcard();
        }
      } else if (currentTab === 'quiz' && !$('quizPlay').classList.contains('hidden')) {
        if (!quiz.answered && ['1', '2', '3', '4'].includes(e.key)) {
          const btns = document.querySelectorAll('#quizOptions .quiz-opt');
          const idx = Number(e.key) - 1;
          if (btns[idx]) handleQuizAnswer(btns[idx].dataset.choiceId, btns[idx].dataset.choiceVal);
        } else if (quiz.answered && (e.key === 'Enter' || e.code === 'Space')) {
          e.preventDefault();
          quiz.index++;
          renderQuizQuestion();
        } else if (e.key.toLowerCase() === 's') {
          const q = quiz.questions[quiz.index];
          if (q) speakJP(q.item.jp, false);
        }
      }
    });
  }

  // Fix: allow retrying wrong quiz even if < 4 wrong items (distractors always come from full VOCAB)
  const origStartQuiz = startQuiz;
  // Note: override check inside startQuiz cleanly by patching directly:
  function patchRetryWrong() {
    $('btnRetryWrongQuiz').replaceWith($('btnRetryWrongQuiz').cloneNode(true));
    $('btnRetryWrongQuiz').addEventListener('click', () => {
      const unique = Array.from(new Map(quiz.wrongItems.map((i) => [i.id, i])).values());
      if (unique.length === 0) return;
      quiz.questions = shuffle(unique).map((item) => buildQuizQuestion(item, quiz.type));
      quiz.index = 0;
      quiz.score = 0;
      quiz.combo = 0;
      quiz.maxCombo = 0;
      quiz.lives = 3;
      quiz.answered = false;
      quiz.wrongItems = [];
      quiz.startTime = Date.now();
      $('quizSetup').classList.add('hidden');
      $('quizResult').classList.add('hidden');
      $('quizPlay').classList.remove('hidden');
      $('quizLivesWrap').classList.toggle('hidden', quiz.mode !== 'challenge');
      stopQuizTimer();
      quiz.timerId = setInterval(() => {
        const sec = Math.floor((Date.now() - quiz.startTime) / 1000);
        $('quizTimerText').textContent = formatTime(sec);
      }, 500);
      renderQuizQuestion();
    });
  }

  // Hỗ trợ vuốt trái / phải trên điện thoại cho tất cả các thẻ Flashcard
  function bindCardSwipe(el, onSwipeLeft, onSwipeRight) {
    if (!el) return;
    let startX = 0;
    let startY = 0;
    el.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (!e.changedTouches || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) onSwipeLeft();
        else onSwipeRight();
      }
    }, { passive: true });
  }

  // --- INIT ---
  function init() {
    initSakugaVisuals();
    renderDeckSwitcher();
    populateFilters();
    populateGrammarFilters();
    populateKanjiFcFilter();
    renderHeaderStats();
    bindEvents();
    patchRetryWrong();
    bindCardSwipe(
      $('fcCard'),
      () => { if (fc.index < fc.deck.length - 1) { fc.index++; renderFlashcard(); sfxClick(); } },
      () => { if (fc.index > 0) { fc.index--; renderFlashcard(); sfxClick(); } }
    );
    bindCardSwipe(
      $('kfcCard'),
      () => { if (kfc.index < kfc.deck.length - 1) { kfc.index++; renderKanjiFlashcard(); sfxClick(); } },
      () => { if (kfc.index > 0) { kfc.index--; renderKanjiFlashcard(); sfxClick(); } }
    );
    bindCardSwipe(
      $('gramFcCard'),
      () => { if (gramState.fcIndex < gramState.fcDeck.length - 1) { gramState.fcIndex++; renderGrammarFlashcard(); sfxClick(); } },
      () => { if (gramState.fcIndex > 0) { gramState.fcIndex--; renderGrammarFlashcard(); sfxClick(); } }
    );
    renderDashboard();
  }

  init();
})();

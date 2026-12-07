/**
 * Dual-Goal Study Studio Engine — IELTS Target 6.0 & JLPT N3
 * Consumes window.DualGoalContract, window.IELTS6_DATA, window.JLPT_N3_DATA
 */
(function () {
  'use strict';

  const Contract = window.DualGoalContract;
  const IELTS = window.IELTS6_DATA || { vocab: [], patterns: [], quizzes: [] };
  const N3 = window.JLPT_N3_DATA || { vocab: [], patterns: [], quizzes: [], roadmap: [] };

  const STORAGE_KEY = (Contract && Contract.STORAGE_KEY) || 'dual_goal_hub_v1';
  const N4_STORAGE_KEY = 'n4_vocab_dojo_v1';

  const $ = (id) => document.getElementById(id);

  function track(eventName, params) {
    if (typeof window.trackEvent === 'function') {
      window.trackEvent(eventName, params || {});
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function todayIso() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function loadInitialTheme() {
    try {
      const n4Raw = localStorage.getItem(N4_STORAGE_KEY);
      if (n4Raw) {
        const parsed = JSON.parse(n4Raw);
        if (parsed && (parsed.theme === 'light' || parsed.theme === 'dark')) return parsed.theme;
      }
    } catch (_) {}
    return 'dark';
  }

  const defaultState = {
    theme: loadInitialTheme(),
    sound: true,
    activeTrack: 'ielts',
    activeMode: 'overview',
    xp: 0,
    streak: 1,
    lastStudyDate: todayIso(),
    pomoDate: todayIso(),
    pomoDoneToday: 0,
    vocabStatus: {}, // id -> 'learning' | 'mastered'
    roadmapChecks: {}, // "sp_1_0" -> true
    wrongQuizIds: [],
    simIelts: { l: 24, r: 24, w: 5.5, s: 6.0 },
    simN3: { lang: 36, read: 32, listen: 34 }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const saved = JSON.parse(raw);
      const merged = {
        ...structuredClone(defaultState),
        ...saved,
        vocabStatus: { ...(saved.vocabStatus || {}) },
        roadmapChecks: { ...(saved.roadmapChecks || {}) },
        simIelts: { ...defaultState.simIelts, ...(saved.simIelts || {}) },
        simN3: { ...defaultState.simN3, ...(saved.simN3 || {}) },
        wrongQuizIds: Array.isArray(saved.wrongQuizIds) ? saved.wrongQuizIds : []
      };
      const today = todayIso();
      if (merged.pomoDate !== today) {
        merged.pomoDate = today;
        merged.pomoDoneToday = 0;
      }
      if (merged.lastStudyDate !== today) {
        const prev = new Date(merged.lastStudyDate + 'T00:00:00');
        const curr = new Date(today + 'T00:00:00');
        const diffDays = Math.round((curr - prev) / 86400000);
        merged.streak = diffDays === 1 ? (merged.streak || 1) + 1 : 1;
        merged.lastStudyDate = today;
      }
      return merged;
    } catch (_) {
      return structuredClone(defaultState);
    }
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  // --- SUBTLE WEB AUDIO FEEDBACK ---
  let audioCtx = null;
  function playTone(freq, durationMs, type) {
    if (!state.sound) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.055, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + durationMs / 1000);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + durationMs / 1000);
    } catch (_) {}
  }

  const sfxClick = () => playTone(520, 55, 'triangle');
  const sfxGood = () => {
    playTone(587, 80, 'sine');
    setTimeout(() => playTone(784, 130, 'sine'), 65);
  };
  const sfxWarn = () => playTone(260, 140, 'sawtooth');

  // --- TEXT TO SPEECH (EN & JP) ---
  function speakText(text, lang) {
    if (!text || typeof window.speechSynthesis === 'undefined') {
      showToast('Trình duyệt hiện tại không hỗ trợ đọc giọng nói trực tiếp.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'ja' ? 'ja-JP' : 'en-US';
      utter.rate = lang === 'ja' ? 0.92 : 0.95;
      const voices = window.speechSynthesis.getVoices() || [];
      const preferred = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(lang === 'ja' ? 'ja' : 'en'));
      if (preferred) utter.voice = preferred;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $('studioToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  // --- THEME & TOPBAR ---
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const isLight = state.theme === 'light';
    $('icoThemeMoon').classList.toggle('hidden', isLight);
    $('icoThemeSun').classList.toggle('hidden', !isLight);
    $('btnToggleTheme').setAttribute('aria-pressed', String(isLight));
  }

  function applySoundIcon() {
    $('icoSoundOn').classList.toggle('hidden', !state.sound);
    $('icoSoundOff').classList.toggle('hidden', state.sound);
    $('btnToggleSound').setAttribute('aria-pressed', String(state.sound));
  }

  function getVocabStats(list) {
    let mastered = 0;
    let learning = 0;
    list.forEach((item) => {
      const st = state.vocabStatus[item.id];
      if (st === 'mastered') mastered++;
      else if (st === 'learning') learning++;
    });
    const total = list.length || 1;
    const pct = Math.round((mastered / total) * 100);
    return { mastered, learning, total: list.length, pct };
  }

  function renderTopMetrics() {
    const ie = getVocabStats(IELTS.vocab);
    const n3 = getVocabStats(N3.vocab);
    $('xpBadge').textContent = `${state.xp} XP`;
    $('masteredBadge').textContent = `${ie.mastered + n3.mastered} Đã thuộc`;
    $('streakBadge').textContent = `${state.streak} ngày`;
    $('countIeltsTrack').textContent = `${ie.pct}%`;
    $('countN3Track').textContent = `${n3.pct}%`;

    $('ieltsPct').textContent = `${ie.pct}%`;
    $('ieltsBar').style.width = `${ie.pct}%`;
    $('ieltsMasteredCount').textContent = String(ie.mastered);
    $('ieltsLearningCount').textContent = String(ie.learning);
    $('ieltsTotalCount').textContent = String(ie.total);

    $('n3Pct').textContent = `${n3.pct}%`;
    $('n3Bar').style.width = `${n3.pct}%`;
    $('n3MasteredCount').textContent = String(n3.mastered);
    $('n3LearningCount').textContent = String(n3.learning);
    $('n3TotalCount').textContent = String(n3.total);
  }

  // --- TRACK & MODE SWITCHING ---
  function setTrack(trackId) {
    state.activeTrack = trackId;
    document.body.setAttribute('data-track', trackId);
    document.querySelectorAll('.track-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.setTrack === trackId);
    });
    if (trackId === 'ielts' || trackId === 'n3') {
      $('fcTrackSelect').value = trackId;
      $('patTrackSelect').value = trackId;
      $('quizTrackSelect').value = trackId;
      populateFcTopics();
      rebuildFlashcardDeck(true);
      populatePatternCategories();
      renderPatterns();
    } else {
      $('quizTrackSelect').value = 'dual';
    }
    renderWrongBankBadge();
    saveState();
  }

  function setMode(modeId) {
    state.activeMode = modeId;
    document.querySelectorAll('.mode-tab').forEach((tab) => {
      const active = tab.dataset.mode === modeId;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    ['overview', 'flashcard', 'patterns', 'quiz'].forEach((m) => {
      $(`panel-${m}`).classList.toggle('hidden', m !== modeId);
    });
    track('dual_studio_mode_switch', { mode: modeId, track: state.activeTrack });
    saveState();
  }

  // --- POMODORO 25 / 5 TIMER ---
  const pomo = {
    secondsLeft: 25 * 60,
    isBreak: false,
    running: false,
    timerId: null
  };

  function renderPomo() {
    const mins = Math.floor(pomo.secondsLeft / 60);
    const secs = pomo.secondsLeft % 60;
    $('pomoClock').textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    $('pomoPhaseText').textContent = pomo.isBreak ? 'Nghỉ hồi sức 5p' : 'Tập trung 25p';
    $('btnPomoToggle').textContent = pomo.running ? 'Tạm dừng' : 'Bắt đầu';
    $('pomoSessionsDone').textContent = `${state.pomoDoneToday} phiên`;
  }

  function stopPomoInterval() {
    if (pomo.timerId) {
      clearInterval(pomo.timerId);
      pomo.timerId = null;
    }
    pomo.running = false;
  }

  function togglePomo() {
    sfxClick();
    if (pomo.running) {
      stopPomoInterval();
      renderPomo();
      return;
    }
    pomo.running = true;
    renderPomo();
    pomo.timerId = setInterval(() => {
      pomo.secondsLeft--;
      if (pomo.secondsLeft <= 0) {
        stopPomoInterval();
        if (!pomo.isBreak) {
          state.pomoDoneToday++;
          state.xp += 30;
          saveState();
          renderTopMetrics();
          sfxGood();
          showToast('Hoàn thành 1 phiên tập trung 25 phút! +30 XP');
          pomo.isBreak = true;
          pomo.secondsLeft = 5 * 60;
        } else {
          sfxGood();
          showToast('Hết giờ nghỉ 5 phút — sẵn sàng phiên tiếp theo!');
          pomo.isBreak = false;
          pomo.secondsLeft = 25 * 60;
        }
      }
      renderPomo();
    }, 1000);
  }

  // --- SCORE SIMULATORS ---
  function updateIeltsSimulator() {
    const rawL = Number($('simIeltsL').value);
    const rawR = Number($('simIeltsR').value);
    const bandW = Number($('simIeltsW').value);
    const bandS = Number($('simIeltsS').value);

    state.simIelts = { l: rawL, r: rawR, w: bandW, s: bandS };
    const bandL = Contract.rawToIeltsAcademicBand(rawL, 'listening');
    const bandR = Contract.rawToIeltsAcademicBand(rawR, 'reading');
    const res = Contract.calcIeltsOverall(bandL, bandR, bandW, bandS);

    $('valIeltsL').textContent = `${rawL} (${bandL.toFixed(1)})`;
    $('valIeltsR').textContent = `${rawR} (${bandR.toFixed(1)})`;
    $('valIeltsW').textContent = bandW.toFixed(1);
    $('valIeltsS').textContent = bandS.toFixed(1);

    const badge = $('badgeIeltsOverall');
    badge.textContent = `Overall ${res.overall.toFixed(1)}`;
    badge.className = `sim-badge ${res.targetReached ? 'pass' : 'gap'}`;

    const needL = Contract.neededRawForBand6(rawL);
    const needR = Contract.neededRawForBand6(rawR);

    if (res.targetReached) {
      $('verdictIeltsText').innerHTML =
        `<strong style="color:var(--success);">Đạt chỉ tiêu IELTS ${res.overall.toFixed(1)}!</strong> ` +
        `Trung bình cộng 4 kỹ năng là <strong class="num">${res.rawAverage.toFixed(3)}</strong> (tổng <strong class="num">${res.currentSum}</strong> &ge; 23.5 được làm tròn chuẩn lên 6.0+).`;
    } else {
      const tips = [];
      if (needL > 0) tips.push(`Listening cần thêm +${needL} câu đúng để lên 6.0 (23/40)`);
      if (needR > 0) tips.push(`Reading cần thêm +${needR} câu đúng để lên 6.0 (23/40)`);
      if (tips.length === 0) tips.push('Nâng thêm +0.5 ở Writing hoặc Speaking nhờ bộ Công thức Band 6.0');
      $('verdictIeltsText').innerHTML =
        `<strong style="color:var(--danger);">Đang ở Band ${res.overall.toFixed(1)} (còn thiếu +${res.sumGapTo6} tổng điểm thành phần để làm tròn lên 6.0).</strong><br/>` +
        `Gợi ý dễ ăn điểm nhất: ${escapeHtml(tips.join(' · '))}.`;
    }
    saveState();
  }

  function updateN3Simulator() {
    const lang = Number($('simN3Lang').value);
    const read = Number($('simN3Read').value);
    const list = Number($('simN3Listen').value);
    state.simN3 = { lang, read, listen: list };

    const res = Contract.calcJlptN3Score(lang, read, list);
    $('valN3Lang').textContent = `${lang} / 60`;
    $('valN3Read').textContent = `${read} / 60`;
    $('valN3Listen').textContent = `${list} / 60`;

    const badge = $('badgeN3Total');
    badge.textContent = `${res.total} / 180`;
    badge.className = `sim-badge ${res.passed ? 'pass' : 'gap'}`;

    if (res.verdict === 'PASS') {
      $('verdictN3Text').innerHTML =
        `<strong style="color:var(--success);">ĐỖ JLPT N3 an toàn (+${res.total - 95} điểm vượt chuẩn 95/180)!</strong> ` +
        `Cả 3 kỹ năng đều vượt ngưỡng điểm liệt 19/60.`;
    } else if (res.verdict === 'FAIL_SECTIONAL') {
      $('verdictN3Text').innerHTML =
        `<strong style="color:var(--danger);">Cảnh báo ĐIỂM LIỆT dù tổng đạt ${res.total}/180!</strong> ` +
        `Phần <strong>${escapeHtml(res.failedSections.join(', '))}</strong> đang dưới 19/60 điểm — cần kéo lên tối thiểu 19 điểm.`;
    } else {
      const warnSec = res.sectionalFail ? ` (đồng thời chú ý kéo ${escapeHtml(res.failedSections.join(', '))} lên &ge; 19/60)` : '';
      $('verdictN3Text').innerHTML =
        `<strong style="color:var(--danger);">Còn thiếu +${res.pointsToPass} điểm để chạm mốc đỗ 95/180</strong>${warnSec}. ` +
        `Mẹo nhanh: Ưu tiên ăn chắc Từ vựng Hán-Việt &amp; Nghe hiểu phản xạ ngắn.`;
    }
    saveState();
  }

  // --- 12-WEEK DUAL ROADMAP ---
  function renderRoadmap() {
    const container = $('roadmapContainer');
    const sprints = Array.isArray(N3.roadmap) ? N3.roadmap : [];
    let doneTasks = 0;
    let totalTasks = 0;

    container.innerHTML = sprints
      .map((sp) => {
        const checks = Array.isArray(sp.dailyChecklist) ? sp.dailyChecklist : [];
        let spDone = 0;
        const checksHtml = checks
          .map((task, idx) => {
            const key = `${sp.id}_${idx}`;
            totalTasks++;
            const checked = Boolean(state.roadmapChecks[key]);
            if (checked) {
              doneTasks++;
              spDone++;
            }
            return `<li>
              <label>
                <input type="checkbox" data-roadmap-key="${escapeHtml(key)}" ${checked ? 'checked' : ''} />
                <span>${escapeHtml(task)}</span>
              </label>
            </li>`;
          })
          .join('');

        const allSprintDone = checks.length > 0 && spDone === checks.length;
        return `<article class="sprint-card ${allSprintDone ? 'done' : ''}">
          <div class="sprint-top">
            <span class="sprint-weeks">${escapeHtml(sp.weeks)}</span>
            <span style="font-size:0.76rem;font-weight:700;color:var(--muted);" class="num">${spDone}/${checks.length}</span>
          </div>
          <h4>${escapeHtml(sp.title)}</h4>
          <div class="sprint-focus">
            <div><strong style="color:var(--ielts);">IELTS 6.0:</strong> ${escapeHtml(sp.ieltsFocus)}</div>
            <div><strong style="color:var(--n3);">JLPT N3:</strong> ${escapeHtml(sp.n3Focus)}</div>
          </div>
          <ul class="sprint-checks">${checksHtml}</ul>
        </article>`;
      })
      .join('');

    $('roadmapProgressBadge').textContent = `${doneTasks} / ${totalTasks} mục hoàn thành`;
  }

  // --- 3D FLASHCARD STUDIO ---
  const fc = {
    deck: [],
    index: 0,
    flipped: false
  };

  function getActiveFcSource() {
    return $('fcTrackSelect').value === 'n3' ? N3.vocab : IELTS.vocab;
  }

  function populateFcTopics() {
    const isN3 = $('fcTrackSelect').value === 'n3';
    const topics = isN3 ? Contract.N3_TOPICS : Contract.IELTS_TOPICS;
    const sel = $('fcTopicSelect');
    sel.innerHTML = `<option value="all">Tất cả chủ đề (${topics.length})</option>` +
      topics.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('');
  }

  function rebuildFlashcardDeck(resetIdx) {
    const isN3 = $('fcTrackSelect').value === 'n3';
    const source = getActiveFcSource();
    const topic = $('fcTopicSelect').value;
    const status = $('fcStatusSelect').value;
    const q = $('fcSearchInput').value.trim().toLowerCase();

    fc.deck = source.filter((item) => {
      if (topic !== 'all' && item.topic !== topic) return false;
      const st = state.vocabStatus[item.id] || 'new';
      if (status === 'hot' && !item.hot) return false;
      if (status === 'unmastered' && st === 'mastered') return false;
      if (status === 'learning' && st !== 'learning') return false;
      if (status === 'mastered' && st !== 'mastered') return false;
      if (q) {
        const hay = isN3
          ? `${item.jp} ${item.kana} ${item.romaji} ${item.hanViet} ${item.meaningVi}`
          : `${item.term} ${item.meaningVi} ${item.band5}`;
        if (!hay.toLowerCase().includes(q)) return false;
      }
      return true;
    });

    if (resetIdx || fc.index >= fc.deck.length) fc.index = 0;
    fc.flipped = false;
    $('fcCard3d').classList.remove('is-flipped');
    $('fcFilterSummary').textContent = `${fc.deck.length} thẻ`;
    $('fcQueueCount').textContent = `${fc.deck.length} mục`;
    renderFlashcard();
    renderFlashcardQueue();
  }

  function renderFlashcard() {
    const isN3 = $('fcTrackSelect').value === 'n3';
    const kickerClass = isN3 ? 'kicker-n3' : 'kicker-ielts';

    if (fc.deck.length === 0) {
      $('fcFrontTopic').textContent = isN3 ? 'JLPT N3' : 'IELTS 6.0';
      $('fcFrontTopic').className = `card-kicker ${kickerClass}`;
      $('fcFrontHot').classList.add('hidden');
      $('fcFrontCounter').textContent = '0 / 0';
      $('fcFrontTerm').textContent = 'Không có thẻ khớp bộ lọc';
      $('fcFrontReading').textContent = 'Hãy đổi trạng thái hoặc xóa ô tìm kiếm';
      $('fcFrontHint').textContent = '';
      $('btnFcPrev').disabled = true;
      $('btnFcNext').disabled = true;
      $('btnFcNeedReview').disabled = true;
      $('btnFcMastered').disabled = true;
      return;
    }

    const item = fc.deck[fc.index];
    $('btnFcPrev').disabled = fc.index === 0;
    $('btnFcNext').disabled = fc.index >= fc.deck.length - 1;
    $('btnFcNeedReview').disabled = false;
    $('btnFcMastered').disabled = false;

    $('fcFrontTopic').textContent = item.topic;
    $('fcFrontTopic').className = `card-kicker ${kickerClass}`;
    $('fcBackTrackLabel').className = `card-kicker ${kickerClass}`;
    $('fcFrontHot').classList.toggle('hidden', !item.hot);
    $('fcFrontCounter').textContent = `${fc.index + 1} / ${fc.deck.length}`;

    if (isN3) {
      $('fcFrontTerm').textContent = item.jp;
      $('fcFrontTerm').classList.add('jp');
      $('fcFrontReading').textContent = `${item.kana} · [${item.hanViet}]`;
      $('fcFrontHint').textContent = 'Chạm thẻ hoặc nhấn Space để xem mẹo N3 & ví dụ song ngữ';
      $('fcBackTrackLabel').textContent = `JLPT N3 · ${item.romaji}`;
      $('fcBackMeaning').textContent = item.meaningVi;
      $('fcBackUpgradeTitle').textContent = `Hán-Việt [${item.hanViet}] & Mẹo thi N3`;
      $('fcBackUpgradeBody').textContent = item.nuanceTip;
      $('fcBackExampleMain').textContent = item.exampleJp;
      $('fcBackExampleMain').classList.add('jp');
      $('fcBackExampleSub').textContent = item.exampleKana;
      $('fcBackExampleVi').textContent = item.exampleVi;
    } else {
      $('fcFrontTerm').textContent = item.term;
      $('fcFrontTerm').classList.remove('jp');
      $('fcFrontReading').textContent = `${item.ipa} · (${item.pos})`;
      $('fcFrontHint').textContent = `Thay thế cho cụm Band 5.0: "${item.band5}"`;
      $('fcBackTrackLabel').textContent = `IELTS Band 6.0+ · ${item.pos}`;
      $('fcBackMeaning').textContent = item.meaningVi;
      $('fcBackUpgradeTitle').textContent = `Nâng cấp từ Band 5.0 ("${item.band5}") → Band 6.0+`;
      $('fcBackUpgradeBody').textContent = item.upgradeTip;
      $('fcBackExampleMain').textContent = item.exampleEn;
      $('fcBackExampleMain').classList.remove('jp');
      $('fcBackExampleSub').textContent = '';
      $('fcBackExampleVi').textContent = item.exampleVi;
    }

    $('fcCard3d').classList.toggle('is-flipped', fc.flipped);
    highlightQueueActive();
  }

  function renderFlashcardQueue() {
    const isN3 = $('fcTrackSelect').value === 'n3';
    $('fcQueueList').innerHTML = fc.deck
      .map((item, idx) => {
        const st = state.vocabStatus[item.id] || 'new';
        const title = isN3 ? `${item.jp} (${item.kana})` : item.term;
        return `<button type="button" class="queue-item ${idx === fc.index ? 'current' : ''}" data-fc-jump="${idx}">
          <div style="min-width:0;">
            <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(title)}</strong>
            <span style="font-size:0.77rem;color:var(--muted);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item.meaningVi)}</span>
          </div>
          <span class="status-dot ${escapeHtml(st)}" title="${escapeHtml(st)}"></span>
        </button>`;
      })
      .join('');
  }

  function highlightQueueActive() {
    document.querySelectorAll('#fcQueueList .queue-item').forEach((btn, idx) => {
      btn.classList.toggle('current', idx === fc.index);
    });
  }

  function markCurrentCard(newStatus) {
    if (fc.deck.length === 0) return;
    const item = fc.deck[fc.index];
    const prev = state.vocabStatus[item.id];
    state.vocabStatus[item.id] = newStatus;
    if (newStatus === 'mastered' && prev !== 'mastered') {
      state.xp += 15;
      sfxGood();
      track('dual_flashcard_mastered', { id: item.id, track: $('fcTrackSelect').value });
    } else {
      sfxClick();
    }
    saveState();
    renderTopMetrics();
    renderFlashcardQueue();
    if (fc.index < fc.deck.length - 1) {
      fc.index++;
      fc.flipped = false;
      renderFlashcard();
    } else {
      showToast('Đã duyệt tới thẻ cuối cùng trong danh sách!');
    }
  }

  // --- PATTERNS & N3 GRAMMAR EXPLORER ---
  let patHotOnly = false;

  function populatePatternCategories() {
    const isN3 = $('patTrackSelect').value === 'n3';
    const cats = isN3 ? Contract.N3_GRAMMAR_CATEGORIES : Contract.IELTS_PATTERN_CATEGORIES;
    $('patCategorySelect').innerHTML = `<option value="all">Tất cả nhóm (${cats.length})</option>` +
      cats.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
  }

  function renderPatterns() {
    const isN3 = $('patTrackSelect').value === 'n3';
    const list = isN3 ? N3.patterns : IELTS.patterns;
    const cat = $('patCategorySelect').value;
    const q = $('patSearchInput').value.trim().toLowerCase();

    const filtered = list.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false;
      if (patHotOnly && !p.hot) return false;
      if (q) {
        const hay = isN3
          ? `${p.structure} ${p.meaningVi} ${p.formation} ${p.scanCueVi} ${p.exampleJp} ${p.exampleVi}`
          : `${p.title} ${p.formula} ${p.band5Avoid} ${p.band6Target} ${p.tipVi}`;
        if (!hay.toLowerCase().includes(q)) return false;
      }
      return true;
    });

    $('patCountText').textContent = `${filtered.length} mẫu`;

    $('patternsGrid').innerHTML = filtered
      .map((p) => {
        if (isN3) {
          return `<article class="pattern-card">
            <div class="fc-meta-bar">
              <span class="card-kicker kicker-n3">${escapeHtml(p.category)}</span>
              ${p.hot ? '<span class="card-kicker kicker-gold">Hay ra thi N3</span>' : ''}
            </div>
            <div>
              <h3 class="jp" style="font-size:1.15rem;font-weight:800;">${escapeHtml(p.structure)}</h3>
              <p style="font-weight:700;color:var(--n3);margin-top:2px;">${escapeHtml(p.meaningVi)}</p>
            </div>
            <div class="pattern-formula jp">Cấu tạo: ${escapeHtml(p.formation)}</div>
            <div class="tip-callout"><strong>Mẹo bắt đề 3 giây:</strong> ${escapeHtml(p.scanCueVi)}</div>
            <div class="compare-good">
              <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
                <div>
                  <strong class="jp" style="display:block;">${escapeHtml(p.exampleJp)}</strong>
                  <span class="jp" style="font-size:0.79rem;color:var(--muted);display:block;">${escapeHtml(p.exampleKana)}</span>
                  <span style="color:var(--text-secondary);display:block;margin-top:3px;">${escapeHtml(p.exampleVi)}</span>
                </div>
                <button type="button" class="icon-control" data-speak-lang="ja" data-speak-text="${escapeHtml(p.exampleKana)}" title="Nghe phát âm câu mẫu" aria-label="Nghe câu tiếng Nhật">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                </button>
              </div>
            </div>
          </article>`;
        }

        return `<article class="pattern-card">
          <div class="fc-meta-bar">
            <span class="card-kicker kicker-ielts">${escapeHtml(p.category)}</span>
            ${p.hot ? '<span class="card-kicker kicker-gold">Ăn điểm Band 6.0+</span>' : ''}
          </div>
          <h3 style="font-size:1.06rem;font-weight:800;">${escapeHtml(p.title)}</h3>
          <div class="pattern-formula">${escapeHtml(p.formula)}</div>
          <div class="compare-pair">
            <div class="compare-bad">
              <strong style="color:var(--danger);display:block;font-size:0.77rem;text-transform:uppercase;">Band 5.0 (Nên tránh)</strong>
              <span>${escapeHtml(p.band5Avoid)}</span>
            </div>
            <div class="compare-good">
              <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start;">
                <div>
                  <strong style="color:var(--success);display:block;font-size:0.77rem;text-transform:uppercase;">Band 6.0+ (Mục tiêu)</strong>
                  <span>${escapeHtml(p.band6Target)}</span>
                </div>
                <button type="button" class="icon-control" data-speak-lang="en" data-speak-text="${escapeHtml(p.band6Target)}" title="Nghe câu mẫu Band 6.0" aria-label="Nghe câu tiếng Anh">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
                </button>
              </div>
            </div>
          </div>
          <div class="tip-callout"><strong>Mẹo phòng thi:</strong> ${escapeHtml(p.tipVi)}</div>
        </article>`;
      })
      .join('');
  }

  // --- SMART QUIZ & EXAM TRAP ARENA ---
  const quiz = {
    questions: [],
    index: 0,
    score: 0,
    combo: 0,
    answered: false,
    sessionWrong: []
  };

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildDynamicVocabQuestions(trackMode) {
    const pools = [];
    if (trackMode === 'ielts' || trackMode === 'dual') {
      IELTS.vocab.forEach((v) => {
        const distractors = shuffle(IELTS.vocab.filter((x) => x.id !== v.id))
          .slice(0, 3)
          .map((x) => x.meaningVi);
        const options = shuffle([v.meaningVi, ...distractors]);
        pools.push({
          id: `dyn_${v.id}`,
          trackTag: 'IELTS 6.0',
          topic: v.topic,
          prompt: `Nghĩa chuẩn nhất của cụm Band 6.0 "${v.term}" ${v.ipa} là gì?`,
          options,
          answerIndex: options.indexOf(v.meaningVi),
          explanationVi: `"${v.term}" nghĩa là "${v.meaningVi}" (nâng cấp từ "${v.band5}"). Ví dụ: ${v.exampleEn}`
        });
      });
    }
    if (trackMode === 'n3' || trackMode === 'dual') {
      N3.vocab.forEach((v) => {
        const distractors = shuffle(N3.vocab.filter((x) => x.id !== v.id))
          .slice(0, 3)
          .map((x) => `${x.meaningVi} (${x.kana})`);
        const correct = `${v.meaningVi} (${v.kana})`;
        const options = shuffle([correct, ...distractors]);
        pools.push({
          id: `dyn_${v.id}`,
          trackTag: 'JLPT N3',
          topic: v.topic,
          prompt: `Từ N3 「${v.jp}」 [Hán-Việt: ${v.hanViet}] có cách đọc và nghĩa là gì?`,
          options,
          answerIndex: options.indexOf(correct),
          explanationVi: `「${v.jp}」 đọc là 「${v.kana}」 (${v.meaningVi}). ${v.nuanceTip}`
        });
      });
    }
    return pools;
  }

  function randomizeQuizItem(q) {
    const correctText = q.options[q.answerIndex];
    const mixed = shuffle(q.options);
    return {
      ...q,
      options: mixed,
      answerIndex: mixed.indexOf(correctText)
    };
  }

  function getExamQuestionsPool(trackMode) {
    const out = [];
    if (trackMode === 'ielts' || trackMode === 'dual') {
      IELTS.quizzes.forEach((q) => out.push(randomizeQuizItem({ ...q, trackTag: 'IELTS 6.0' })));
    }
    if (trackMode === 'n3' || trackMode === 'dual') {
      N3.quizzes.forEach((q) => out.push(randomizeQuizItem({ ...q, trackTag: 'JLPT N3' })));
    }
    return out;
  }

  function renderWrongBankBadge() {
    $('wrongBankBadge').textContent = `${state.wrongQuizIds.length} câu cần ôn lại`;
  }

  function startQuizSession(customList) {
    const trackMode = $('quizTrackSelect').value;
    const sourceMode = $('quizSourceSelect').value;
    const limit = Number($('quizCountSelect').value) || 10;

    let pool = [];
    if (Array.isArray(customList) && customList.length > 0) {
      pool = customList;
    } else if (sourceMode === 'vocab') {
      pool = shuffle(buildDynamicVocabQuestions(trackMode)).slice(0, limit);
    } else if (sourceMode === 'wrong') {
      const allExam = getExamQuestionsPool('dual');
      const wrongSet = new Set(state.wrongQuizIds);
      pool = shuffle(allExam.filter((q) => wrongSet.has(q.id))).slice(0, limit);
      if (pool.length === 0) {
        showToast('Bạn chưa có câu sai nào trong kho — hãy luyện đề thi thật trước nhé!');
        return;
      }
    } else {
      pool = shuffle(getExamQuestionsPool(trackMode)).slice(0, limit);
    }

    if (pool.length === 0) {
      showToast('Chưa có câu hỏi phù hợp.');
      return;
    }

    quiz.questions = pool;
    quiz.index = 0;
    quiz.score = 0;
    quiz.combo = 0;
    quiz.answered = false;
    quiz.sessionWrong = [];

    $('quizSetupBox').classList.add('hidden');
    $('quizResultBox').classList.add('hidden');
    $('quizPlayBox').classList.remove('hidden');
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    if (quiz.index >= quiz.questions.length) {
      finishQuizSession();
      return;
    }
    const q = quiz.questions[quiz.index];
    quiz.answered = false;

    $('quizProgressText').textContent = `Câu ${quiz.index + 1} / ${quiz.questions.length}`;
    $('quizTopicBadge').textContent = `${q.trackTag || 'Exam'} · ${q.topic}`;
    $('quizTopicBadge').className = `card-kicker ${q.trackTag === 'JLPT N3' ? 'kicker-n3' : 'kicker-ielts'}`;
    $('quizComboText').textContent = `Combo x${quiz.combo}`;
    $('quizScoreText').textContent = `Đúng: ${quiz.score}`;
    $('quizPromptBox').textContent = q.prompt;

    $('quizExplainBox').classList.add('hidden');
    $('btnNextQuizQuestion').classList.add('hidden');

    $('quizOptionsBox').innerHTML = q.options
      .map(
        (opt, idx) => `<button type="button" class="quiz-option" data-opt-idx="${idx}">
          <span class="key-cap">${idx + 1}</span>
          <span>${escapeHtml(opt)}</span>
        </button>`
      )
      .join('');
  }

  function answerQuiz(choiceIdx) {
    if (quiz.answered) return;
    quiz.answered = true;
    const q = quiz.questions[quiz.index];
    const isCorrect = choiceIdx === q.answerIndex;

    document.querySelectorAll('#quizOptionsBox .quiz-option').forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answerIndex) btn.classList.add('correct');
      else if (idx === choiceIdx) btn.classList.add('wrong');
    });

    if (isCorrect) {
      quiz.score++;
      quiz.combo++;
      state.xp += 10;
      state.wrongQuizIds = state.wrongQuizIds.filter((id) => id !== q.id);
      sfxGood();
    } else {
      quiz.combo = 0;
      quiz.sessionWrong.push(q);
      if (!String(q.id).startsWith('dyn_') && !state.wrongQuizIds.includes(q.id)) {
        state.wrongQuizIds.push(q.id);
      }
      sfxWarn();
    }

    $('quizComboText').textContent = `Combo x${quiz.combo}`;
    $('quizScoreText').textContent = `Đúng: ${quiz.score}`;
    $('quizExplainBox').innerHTML =
      `<strong style="color:${isCorrect ? 'var(--success)' : 'var(--danger)'};">${isCorrect ? 'Chính xác! (+10 XP)' : 'Chưa đúng — Ghi chú bẫy đề:'}</strong> ` +
      `${escapeHtml(q.explanationVi)}`;
    $('quizExplainBox').classList.remove('hidden');
    $('btnNextQuizQuestion').classList.remove('hidden');

    saveState();
    renderTopMetrics();
    renderWrongBankBadge();
  }

  function finishQuizSession() {
    $('quizPlayBox').classList.add('hidden');
    $('quizResultBox').classList.remove('hidden');
    const total = quiz.questions.length || 1;
    const pct = Math.round((quiz.score / total) * 100);
    $('quizFinalScore').textContent = `${quiz.score} / ${total}`;
    $('quizFinalAccuracy').textContent = `Độ chính xác: ${pct}%`;

    if (pct >= 80) {
      $('quizFinalVerdict').textContent = 'Phong độ rất vững! Tốc độ xử lý câu bẫy này hoàn toàn đáp ứng ngưỡng IELTS 6.0 & JLPT N3.';
    } else if (pct >= 60) {
      $('quizFinalVerdict').textContent = 'Đang tiệm cận ngưỡng mục tiêu! Hãy bấm ôn lại ngay các câu vừa sai để khóa chặt kiến thức.';
    } else {
      $('quizFinalVerdict').textContent = 'Bạn vừa phát hiện được các lỗ hổng quan trọng. Ôn lại ngay các câu sai bên dưới rồi lật thêm Flashcard nhé!';
    }

    $('btnRetryWrongOnly').classList.toggle('hidden', quiz.sessionWrong.length === 0);
    track('dual_quiz_completed', { score: quiz.score, total, accuracy: pct });
  }

  // --- EVENTS & TOUCH / KEYBOARD ---
  function bindSwipe(el, onLeft, onRight) {
    let sx = 0;
    let sy = 0;
    el.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }
    }, { passive: true });
    el.addEventListener('touchend', (e) => {
      if (!e.changedTouches || e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - sx;
      const dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.35) {
        if (dx < 0) onLeft();
        else onRight();
      }
    }, { passive: true });
  }

  function bindEvents() {
    $('btnToggleTheme').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      saveState();
      sfxClick();
    });

    $('btnToggleSound').addEventListener('click', () => {
      state.sound = !state.sound;
      applySoundIcon();
      saveState();
      if (state.sound) sfxClick();
    });

    document.querySelectorAll('.track-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        sfxClick();
        setTrack(btn.dataset.setTrack);
      });
    });

    document.querySelectorAll('.mode-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        sfxClick();
        setMode(tab.dataset.mode);
      });
    });

    // Overview quick jumps
    $('btnStartIeltsFc').addEventListener('click', () => { setTrack('ielts'); setMode('flashcard'); });
    $('btnStartIeltsQuiz').addEventListener('click', () => { setTrack('ielts'); setMode('quiz'); });
    $('btnStartN3Fc').addEventListener('click', () => { setTrack('n3'); setMode('flashcard'); });
    $('btnStartN3Quiz').addEventListener('click', () => { setTrack('n3'); setMode('quiz'); });

    // Pomodoro
    $('btnPomoToggle').addEventListener('click', togglePomo);
    $('btnPomoModeBreak').addEventListener('click', () => {
      stopPomoInterval();
      pomo.isBreak = true;
      pomo.secondsLeft = 5 * 60;
      renderPomo();
      sfxClick();
    });
    $('btnPomoReset').addEventListener('click', () => {
      stopPomoInterval();
      pomo.isBreak = false;
      pomo.secondsLeft = 25 * 60;
      renderPomo();
      sfxClick();
    });

    // Simulators
    ['simIeltsL', 'simIeltsR', 'simIeltsW', 'simIeltsS'].forEach((id) => {
      $(id).addEventListener('input', updateIeltsSimulator);
    });
    ['simN3Lang', 'simN3Read', 'simN3Listen'].forEach((id) => {
      $(id).addEventListener('input', updateN3Simulator);
    });

    // Roadmap delegation
    $('roadmapContainer').addEventListener('change', (e) => {
      const cb = e.target.closest('input[data-roadmap-key]');
      if (!cb) return;
      const key = cb.dataset.roadmapKey;
      state.roadmapChecks[key] = cb.checked;
      if (cb.checked) {
        state.xp += 10;
        sfxGood();
      } else {
        sfxClick();
      }
      saveState();
      renderTopMetrics();
      renderRoadmap();
    });

    // Flashcards
    $('fcTrackSelect').addEventListener('change', () => {
      setTrack($('fcTrackSelect').value);
    });
    $('fcTopicSelect').addEventListener('change', () => rebuildFlashcardDeck(true));
    $('fcStatusSelect').addEventListener('change', () => rebuildFlashcardDeck(true));
    $('fcSearchInput').addEventListener('input', () => rebuildFlashcardDeck(true));
    $('btnShuffleFc').addEventListener('click', () => {
      fc.deck = shuffle(fc.deck);
      fc.index = 0;
      fc.flipped = false;
      renderFlashcard();
      renderFlashcardQueue();
      sfxClick();
    });

    $('fcCard3d').addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      fc.flipped = !fc.flipped;
      $('fcCard3d').classList.toggle('is-flipped', fc.flipped);
      sfxClick();
    });

    $('btnFcFlip').addEventListener('click', () => {
      fc.flipped = !fc.flipped;
      $('fcCard3d').classList.toggle('is-flipped', fc.flipped);
      sfxClick();
    });

    $('btnFcPrev').addEventListener('click', () => {
      if (fc.index > 0) {
        fc.index--;
        fc.flipped = false;
        renderFlashcard();
        sfxClick();
      }
    });

    $('btnFcNext').addEventListener('click', () => {
      if (fc.index < fc.deck.length - 1) {
        fc.index++;
        fc.flipped = false;
        renderFlashcard();
        sfxClick();
      }
    });

    $('btnFcNeedReview').addEventListener('click', () => markCurrentCard('learning'));
    $('btnFcMastered').addEventListener('click', () => markCurrentCard('mastered'));

    $('btnSpeakFront').addEventListener('click', (e) => {
      e.stopPropagation();
      if (!fc.deck[fc.index]) return;
      const isN3 = $('fcTrackSelect').value === 'n3';
      const item = fc.deck[fc.index];
      speakText(isN3 ? item.kana : item.term, isN3 ? 'ja' : 'en');
    });

    $('btnSpeakExample').addEventListener('click', (e) => {
      e.stopPropagation();
      if (!fc.deck[fc.index]) return;
      const isN3 = $('fcTrackSelect').value === 'n3';
      const item = fc.deck[fc.index];
      speakText(isN3 ? item.exampleKana : item.exampleEn, isN3 ? 'ja' : 'en');
    });

    $('fcQueueList').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-fc-jump]');
      if (!btn) return;
      fc.index = Number(btn.dataset.fcJump) || 0;
      fc.flipped = false;
      renderFlashcard();
      sfxClick();
    });

    bindSwipe(
      $('fcCard3d'),
      () => { if (fc.index < fc.deck.length - 1) { fc.index++; fc.flipped = false; renderFlashcard(); sfxClick(); } },
      () => { if (fc.index > 0) { fc.index--; fc.flipped = false; renderFlashcard(); sfxClick(); } }
    );

    // Patterns
    $('patTrackSelect').addEventListener('change', () => {
      setTrack($('patTrackSelect').value);
    });
    $('patCategorySelect').addEventListener('change', renderPatterns);
    $('patSearchInput').addEventListener('input', renderPatterns);
    $('patHotOnlyBtn').addEventListener('click', () => {
      patHotOnly = !patHotOnly;
      $('patHotOnlyBtn').setAttribute('aria-pressed', String(patHotOnly));
      $('patHotOnlyBtn').classList.toggle('btn-warn', patHotOnly);
      renderPatterns();
      sfxClick();
    });
    $('patternsGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-speak-text]');
      if (!btn) return;
      speakText(btn.dataset.speakText, btn.dataset.speakLang);
    });

    // Quiz
    $('btnStartQuiz').addEventListener('click', () => {
      sfxClick();
      startQuizSession();
    });
    $('quizOptionsBox').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-opt-idx]');
      if (!btn) return;
      answerQuiz(Number(btn.dataset.optIdx));
    });
    $('btnNextQuizQuestion').addEventListener('click', () => {
      quiz.index++;
      renderQuizQuestion();
      sfxClick();
    });
    $('btnQuitQuiz').addEventListener('click', () => {
      $('quizPlayBox').classList.add('hidden');
      $('quizSetupBox').classList.remove('hidden');
      sfxClick();
    });
    $('btnRetryWrongOnly').addEventListener('click', () => {
      sfxClick();
      startQuizSession(shuffle(quiz.sessionWrong));
    });
    $('btnRestartQuiz').addEventListener('click', () => {
      sfxClick();
      startQuizSession();
    });
    $('btnBackQuizSetup').addEventListener('click', () => {
      $('quizResultBox').classList.add('hidden');
      $('quizSetupBox').classList.remove('hidden');
      sfxClick();
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

      if (state.activeMode === 'flashcard') {
        if (e.code === 'Space') {
          e.preventDefault();
          fc.flipped = !fc.flipped;
          $('fcCard3d').classList.toggle('is-flipped', fc.flipped);
          sfxClick();
        } else if (e.key === 'ArrowRight' && fc.index < fc.deck.length - 1) {
          fc.index++;
          fc.flipped = false;
          renderFlashcard();
          sfxClick();
        } else if (e.key === 'ArrowLeft' && fc.index > 0) {
          fc.index--;
          fc.flipped = false;
          renderFlashcard();
          sfxClick();
        } else if (e.key === '1') {
          markCurrentCard('learning');
        } else if (e.key === '2') {
          markCurrentCard('mastered');
        }
      } else if (state.activeMode === 'quiz' && !$('quizPlayBox').classList.contains('hidden')) {
        if (!quiz.answered && ['1', '2', '3', '4'].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < (quiz.questions[quiz.index]?.options.length || 0)) answerQuiz(idx);
        } else if (quiz.answered && (e.key === 'Enter' || e.code === 'Space')) {
          e.preventDefault();
          quiz.index++;
          renderQuizQuestion();
        }
      }
    });
  }

  function init() {
    const params = new URLSearchParams(window.location.search || '');
    const qTheme = params.get('theme');
    const qTrack = params.get('track');
    const qMode = params.get('mode');
    if (qTheme === 'light' || qTheme === 'dark') state.theme = qTheme;
    if (['ielts', 'n3', 'dual'].includes(qTrack)) state.activeTrack = qTrack;
    if (['overview', 'flashcard', 'patterns', 'quiz'].includes(qMode)) state.activeMode = qMode;

    applyTheme();
    applySoundIcon();

    $('simIeltsL').value = String(state.simIelts.l);
    $('simIeltsR').value = String(state.simIelts.r);
    $('simIeltsW').value = String(state.simIelts.w);
    $('simIeltsS').value = String(state.simIelts.s);

    $('simN3Lang').value = String(state.simN3.lang);
    $('simN3Read').value = String(state.simN3.read);
    $('simN3Listen').value = String(state.simN3.listen);

    populateFcTopics();
    populatePatternCategories();
    renderTopMetrics();
    renderPomo();
    updateIeltsSimulator();
    updateN3Simulator();
    renderRoadmap();
    rebuildFlashcardDeck(true);
    renderPatterns();
    renderWrongBankBadge();
    bindEvents();
    setTrack(state.activeTrack || 'ielts');
    setMode(state.activeMode || 'overview');
  }

  init();
})();

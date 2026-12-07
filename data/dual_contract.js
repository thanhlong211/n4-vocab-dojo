/**
 * Shared Typed Contract, Official Scoring Engines & Schema Validators
 * Dual-Goal Hub: IELTS Academic Target 6.0 + JLPT N3
 * Works in Browser (window.DualGoalContract via file:// or http://) and Node.js (CommonJS).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.DualGoalContract = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this, function () {
  'use strict';

  const STORAGE_KEY = 'dual_goal_hub_v1';

  const IELTS_TOPICS = [
    'Environment & Energy',
    'Education & Learning',
    'Technology & Media',
    'Health & Lifestyle',
    'Work & Economy',
    'Society & Urban Life'
  ];

  const IELTS_PATTERN_CATEGORIES = [
    'Writing Task 2',
    'Writing Task 1',
    'Speaking Part 2',
    'Speaking Part 3'
  ];

  const N3_TOPICS = [
    'Công việc & Tuyển dụng',
    'Cảm xúc & Giao tiếp',
    'Đời sống & Sinh hoạt',
    'Xã hội & Tin tức',
    'Động từ ghép & Trạng thái',
    'Phó từ & Liên từ N3'
  ];

  const N3_GRAMMAR_CATEGORIES = [
    'Nguyên nhân & Kết quả',
    'Đối lập & Phủ định bộ phận',
    'Thời gian & Tần suất',
    'Chủ đề, Phạm vi & Giả định'
  ];

  function clamp(num, min, max) {
    const n = Number(num);
    if (!Number.isFinite(n)) return min;
    return Math.min(max, Math.max(min, n));
  }

  /**
   * Official IELTS 0.5-band rounding:
   * .00 - .24 -> .0 | .25 - .74 -> .5 | .75 - .99 -> +1.0
   * e.g., 5.875 -> 6.0, 6.125 -> 6.0, 6.25 -> 6.5
   */
  function roundIeltsBand(rawAvg) {
    const val = clamp(rawAvg, 0, 9);
    const whole = Math.floor(val);
    const frac = Number((val - whole).toFixed(4));
    if (frac < 0.25) return whole;
    if (frac < 0.75) return whole + 0.5;
    return Math.min(9, whole + 1);
  }

  function calcIeltsOverall(listening, reading, writing, speaking) {
    const l = clamp(listening, 0, 9);
    const r = clamp(reading, 0, 9);
    const w = clamp(writing, 0, 9);
    const s = clamp(speaking, 0, 9);
    const rawAverage = Number(((l + r + w + s) / 4).toFixed(3));
    const overall = roundIeltsBand(rawAverage);
    const targetReached = overall >= 6.0;
    // Minimum total sum of 4 skills to round to 6.0 is 5.875 * 4 = 23.5
    const currentSum = Number((l + r + w + s).toFixed(2));
    const sumGapTo6 = Math.max(0, Number((23.5 - currentSum).toFixed(2)));
    return {
      listening: l,
      reading: r,
      writing: w,
      speaking: s,
      rawAverage,
      overall,
      currentSum,
      targetReached,
      sumGapTo6
    };
  }

  /**
   * Official IELTS Academic raw score (0-40) -> Band conversion
   */
  function rawToIeltsAcademicBand(correctCount, skill) {
    const c = Math.round(clamp(correctCount, 0, 40));
    const isReading = skill === 'reading';
    const table = isReading
      ? [
          [39, 9.0], [37, 8.5], [35, 8.0], [33, 7.5], [30, 7.0],
          [27, 6.5], [23, 6.0], [19, 5.5], [15, 5.0], [13, 4.5],
          [10, 4.0], [8, 3.5], [6, 3.0], [4, 2.5]
        ]
      : [
          [39, 9.0], [37, 8.5], [35, 8.0], [32, 7.5], [30, 7.0],
          [26, 6.5], [23, 6.0], [18, 5.5], [16, 5.0], [13, 4.5],
          [10, 4.0], [8, 3.5], [6, 3.0], [4, 2.5]
        ];
    for (let i = 0; i < table.length; i++) {
      if (c >= table[i][0]) return table[i][1];
    }
    return c > 0 ? 2.0 : 0.0;
  }

  function neededRawForBand6(correctCount) {
    const c = Math.round(clamp(correctCount, 0, 40));
    return Math.max(0, 23 - c);
  }

  /**
   * Official JLPT N3 Pass Rule:
   * - Total >= 95 / 180
   * - Each section (Language Knowledge, Reading, Listening) >= 19 / 60
   */
  function calcJlptN3Score(language, reading, listening) {
    const lang = Math.round(clamp(language, 0, 60));
    const read = Math.round(clamp(reading, 0, 60));
    const list = Math.round(clamp(listening, 0, 60));
    const total = lang + read + list;
    const failedSections = [];
    if (lang < 19) failedSections.push('Từ vựng & Ngữ pháp');
    if (read < 19) failedSections.push('Đọc hiểu');
    if (list < 19) failedSections.push('Nghe hiểu');

    const sectionalFail = failedSections.length > 0;
    const passed = total >= 95 && !sectionalFail;
    const pointsToPass = Math.max(0, 95 - total);

    let verdict = 'FAIL_TOTAL';
    if (passed) verdict = 'PASS';
    else if (total >= 95 && sectionalFail) verdict = 'FAIL_SECTIONAL';

    return {
      language: lang,
      reading: read,
      listening: list,
      total,
      passed,
      sectionalFail,
      failedSections,
      pointsToPass,
      verdict
    };
  }

  function isNonEmptyStr(v, minLen) {
    return typeof v === 'string' && v.trim().length >= (minLen || 1);
  }

  function hasKanji(str) {
    return /[\u4e00-\u9faf]/.test(String(str || ''));
  }

  function validateQuizList(quizzes, validTopics, prefix, minCount, errors) {
    if (!Array.isArray(quizzes) || quizzes.length < minCount) {
      errors.push(`${prefix}.quizzes must have >= ${minCount} items`);
      return;
    }
    const ids = new Set();
    quizzes.forEach((q, idx) => {
      if (!isNonEmptyStr(q.id, 3) || ids.has(q.id)) errors.push(`${prefix}.quizzes[${idx}] duplicate/invalid id`);
      ids.add(q.id);
      if (!validTopics.includes(q.topic)) errors.push(`${prefix}.quizzes[${idx}] invalid topic: ${q.topic}`);
      if (!isNonEmptyStr(q.prompt, 14)) errors.push(`${prefix}.quizzes[${idx}] prompt too short`);
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        errors.push(`${prefix}.quizzes[${idx}] must have 4 options`);
      } else {
        const uniq = new Set(q.options.map((o) => String(o || '').trim()));
        if (uniq.size !== 4 || uniq.has('')) errors.push(`${prefix}.quizzes[${idx}] options must be 4 distinct strings`);
      }
      if (!Number.isInteger(q.answerIndex) || q.answerIndex < 0 || q.answerIndex > 3) {
        errors.push(`${prefix}.quizzes[${idx}] invalid answerIndex`);
      }
      if (!isNonEmptyStr(q.explanationVi, 30)) errors.push(`${prefix}.quizzes[${idx}] explanationVi too short`);
    });
  }

  function validateIeltsDataset(data) {
    const errors = [];
    if (!data || typeof data !== 'object') return { valid: false, errors: ['Missing IELTS6_DATA object'] };

    if (!Array.isArray(data.vocab) || data.vocab.length < 48) {
      errors.push('IELTS6_DATA.vocab must contain >= 48 items');
    } else {
      const ids = new Set();
      const topicCounts = Object.fromEntries(IELTS_TOPICS.map((t) => [t, 0]));
      let hotCount = 0;
      data.vocab.forEach((v, idx) => {
        if (!isNonEmptyStr(v.id, 3) || ids.has(v.id)) errors.push(`vocab[${idx}] invalid/duplicate id`);
        ids.add(v.id);
        if (!IELTS_TOPICS.includes(v.topic)) errors.push(`vocab[${idx}] invalid topic: ${v.topic}`);
        else topicCounts[v.topic]++;
        if (!isNonEmptyStr(v.term, 3)) errors.push(`vocab[${idx}] invalid term`);
        if (!isNonEmptyStr(v.ipa, 3)) errors.push(`vocab[${idx}] invalid ipa`);
        if (!isNonEmptyStr(v.meaningVi, 5)) errors.push(`vocab[${idx}] meaningVi too short`);
        if (!isNonEmptyStr(v.band5, 3)) errors.push(`vocab[${idx}] band5 missing`);
        if (!isNonEmptyStr(v.upgradeTip, 22)) errors.push(`vocab[${idx}] upgradeTip too short`);
        if (!isNonEmptyStr(v.exampleEn, 40)) errors.push(`vocab[${idx}] exampleEn too short`);
        if (!isNonEmptyStr(v.exampleVi, 20)) errors.push(`vocab[${idx}] exampleVi too short`);
        if (v.hot === true) hotCount++;
      });
      IELTS_TOPICS.forEach((t) => {
        if (topicCounts[t] < 6) errors.push(`IELTS topic "${t}" has too few items (${topicCounts[t]})`);
      });
      if (hotCount < 14) errors.push(`IELTS6_DATA.vocab needs >= 14 hot items, got ${hotCount}`);
    }

    if (!Array.isArray(data.patterns) || data.patterns.length < 18) {
      errors.push('IELTS6_DATA.patterns must contain >= 18 items');
    } else {
      const ids = new Set();
      data.patterns.forEach((p, idx) => {
        if (!isNonEmptyStr(p.id, 3) || ids.has(p.id)) errors.push(`patterns[${idx}] invalid/duplicate id`);
        ids.add(p.id);
        if (!IELTS_PATTERN_CATEGORIES.includes(p.category)) errors.push(`patterns[${idx}] invalid category: ${p.category}`);
        if (!isNonEmptyStr(p.title, 5)) errors.push(`patterns[${idx}] title too short`);
        if (!isNonEmptyStr(p.formula, 12)) errors.push(`patterns[${idx}] formula too short`);
        if (!isNonEmptyStr(p.band5Avoid, 20)) errors.push(`patterns[${idx}] band5Avoid too short`);
        if (!isNonEmptyStr(p.band6Target, 40)) errors.push(`patterns[${idx}] band6Target too short`);
        if (!isNonEmptyStr(p.tipVi, 22)) errors.push(`patterns[${idx}] tipVi too short`);
      });
    }

    validateQuizList(data.quizzes, IELTS_TOPICS, 'IELTS6_DATA', 24, errors);
    return { valid: errors.length === 0, errors };
  }

  function validateJlptN3Dataset(data) {
    const errors = [];
    if (!data || typeof data !== 'object') return { valid: false, errors: ['Missing JLPT_N3_DATA object'] };

    if (!Array.isArray(data.vocab) || data.vocab.length < 48) {
      errors.push('JLPT_N3_DATA.vocab must contain >= 48 items');
    } else {
      const ids = new Set();
      const topicCounts = Object.fromEntries(N3_TOPICS.map((t) => [t, 0]));
      let hotCount = 0;
      data.vocab.forEach((v, idx) => {
        if (!isNonEmptyStr(v.id, 3) || ids.has(v.id)) errors.push(`n3.vocab[${idx}] invalid/duplicate id`);
        ids.add(v.id);
        if (!N3_TOPICS.includes(v.topic)) errors.push(`n3.vocab[${idx}] invalid topic: ${v.topic}`);
        else topicCounts[v.topic]++;
        if (!isNonEmptyStr(v.jp, 1)) errors.push(`n3.vocab[${idx}] missing jp`);
        if (!isNonEmptyStr(v.kana, 1) || hasKanji(v.kana)) errors.push(`n3.vocab[${idx}] kana must not contain Kanji`);
        if (!isNonEmptyStr(v.romaji, 2)) errors.push(`n3.vocab[${idx}] missing romaji`);
        if (!isNonEmptyStr(v.hanViet, 2)) errors.push(`n3.vocab[${idx}] missing hanViet`);
        if (!isNonEmptyStr(v.meaningVi, 4)) errors.push(`n3.vocab[${idx}] meaningVi too short`);
        if (!isNonEmptyStr(v.nuanceTip, 22)) errors.push(`n3.vocab[${idx}] nuanceTip too short`);
        if (!isNonEmptyStr(v.exampleJp, 10)) errors.push(`n3.vocab[${idx}] exampleJp too short`);
        if (!isNonEmptyStr(v.exampleKana, 10) || hasKanji(v.exampleKana)) {
          errors.push(`n3.vocab[${idx}] exampleKana must be pure kana without Kanji`);
        }
        if (!isNonEmptyStr(v.exampleVi, 15)) errors.push(`n3.vocab[${idx}] exampleVi too short`);
        if (v.hot === true) hotCount++;
      });
      N3_TOPICS.forEach((t) => {
        if (topicCounts[t] < 6) errors.push(`N3 topic "${t}" has too few items (${topicCounts[t]})`);
      });
      if (hotCount < 14) errors.push(`JLPT_N3_DATA.vocab needs >= 14 hot items, got ${hotCount}`);
    }

    if (!Array.isArray(data.patterns) || data.patterns.length < 20) {
      errors.push('JLPT_N3_DATA.patterns must contain >= 20 items');
    } else {
      const ids = new Set();
      data.patterns.forEach((g, idx) => {
        if (!isNonEmptyStr(g.id, 3) || ids.has(g.id)) errors.push(`n3.patterns[${idx}] invalid/duplicate id`);
        ids.add(g.id);
        if (!N3_GRAMMAR_CATEGORIES.includes(g.category)) errors.push(`n3.patterns[${idx}] invalid category: ${g.category}`);
        if (!isNonEmptyStr(g.structure, 2)) errors.push(`n3.patterns[${idx}] structure too short`);
        if (!isNonEmptyStr(g.meaningVi, 4)) errors.push(`n3.patterns[${idx}] meaningVi too short`);
        if (!isNonEmptyStr(g.formation, 5)) errors.push(`n3.patterns[${idx}] formation too short`);
        if (!isNonEmptyStr(g.scanCueVi, 22)) errors.push(`n3.patterns[${idx}] scanCueVi too short`);
        if (!isNonEmptyStr(g.exampleJp, 10)) errors.push(`n3.patterns[${idx}] exampleJp too short`);
        if (!isNonEmptyStr(g.exampleKana, 10) || hasKanji(g.exampleKana)) {
          errors.push(`n3.patterns[${idx}] exampleKana must be pure kana without Kanji`);
        }
        if (!isNonEmptyStr(g.exampleVi, 15)) errors.push(`n3.patterns[${idx}] exampleVi too short`);
      });
    }

    validateQuizList(data.quizzes, N3_TOPICS, 'JLPT_N3_DATA', 24, errors);

    if (!Array.isArray(data.roadmap) || data.roadmap.length !== 6) {
      errors.push('JLPT_N3_DATA.roadmap must contain 6 2-week sprint milestones');
    } else {
      data.roadmap.forEach((sp, idx) => {
        if (!isNonEmptyStr(sp.id, 3) || !isNonEmptyStr(sp.weeks, 4) || !isNonEmptyStr(sp.title, 6)) {
          errors.push(`roadmap[${idx}] missing id/weeks/title`);
        }
        if (!isNonEmptyStr(sp.ieltsFocus, 20) || !isNonEmptyStr(sp.n3Focus, 20)) {
          errors.push(`roadmap[${idx}] focus descriptions too short`);
        }
        if (!Array.isArray(sp.dailyChecklist) || sp.dailyChecklist.length < 3) {
          errors.push(`roadmap[${idx}] dailyChecklist must have >= 3 tasks`);
        }
      });
    }

    return { valid: errors.length === 0, errors };
  }

  return {
    STORAGE_KEY,
    IELTS_TOPICS,
    IELTS_PATTERN_CATEGORIES,
    N3_TOPICS,
    N3_GRAMMAR_CATEGORIES,
    roundIeltsBand,
    calcIeltsOverall,
    rawToIeltsAcademicBand,
    neededRawForBand6,
    calcJlptN3Score,
    validateIeltsDataset,
    validateJlptN3Dataset
  };
});

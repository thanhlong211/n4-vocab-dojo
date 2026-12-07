# Dual-Goal Study Hub Contract — IELTS Target 6.0 & JLPT N3

## 1. Overview & Runtime Compatibility
This module adds a dedicated, standalone learning page (`ielts-n3.html`) to `n4-vocab-game` for learners simultaneously targeting **IELTS Academic Band 6.0** and **JLPT N3**, with seamless bidirectional navigation to/from `index.html` (JLPT N4 Dojo).

- **Offline & Static-Host Ready:** All scripts use classic UMD/global browser loading (`window.DualGoalContract`, `window.IELTS6_DATA`, `window.JLPT_N3_DATA`) AND `module.exports` when loaded in Node.js. This guarantees `ielts-n3.html` works both via direct `file://` double-click and on Vercel/Netlify, while allowing `node --test` automated verification.

## 2. Disjoint File Ownership (Strict Parallel Boundaries)

### Phase 0 Hub Files (Locked Upfront — Read-Only for Parallel Workers)
- `CONTRACT.md` — Architecture, domain formulas, Seed Richness Standard, and file boundaries.
- `data/dual_contract.js` — Shared constants, official IELTS 6.0 & JLPT N3 scoring engines, and dataset schema validators (`window.DualGoalContract` / CommonJS export).
- `dual-goal.css` — Shared design tokens (Dark Indigo Night & Light Study Paper themes), responsive bento grids, 3D flashcard styles, score calculators, and anti-slop UI components.

### Track A — Codex CLI Owns Exclusively
- `data/ielts6_data.js` — Exposes `window.IELTS6_DATA` (and `module.exports` in Node).
- `data/jlpt_n3_data.js` — Exposes `window.JLPT_N3_DATA` (and `module.exports` in Node).
- `test/dual_goal.test.mjs` — Node `node:test` suite verifying scoring rules, dataset counts, ID uniqueness, schema compliance, non-placeholder richness, and quiz option integrity.

### Track B — Antigravity Lead Owns Exclusively
- `ielts-n3.html` — Dedicated IELTS 6.0 & JLPT N3 multi-mode learning studio.
- `dual-goal.js` — Interactive client state (`localStorage` key `dual_goal_hub_v1`), Web Speech `en-US` & `ja-JP` TTS, Web Audio micro-SFX, 3D flashcards (keyboard + touch swipe), Band 6.0 & JLPT N3 live score simulators, 25-minute Pomodoro timer, pattern explorer, smart quiz with retry-wrong loop, and GA4 event tracking.
- `index.html` & `styles.css` — Minimal non-breaking portal button in topbar linking to `ielts-n3.html`.

---

## 3. Domain Mechanics & Seed Richness Standard

### A. `data/ielts6_data.js` (`IELTS6_DATA`)
Must match `DualGoalContract.validateIeltsDataset(IELTS6_DATA)` with **0 errors**:
1. `vocab` (**>= 48 items**, evenly distributed across all 6 `DualGoalContract.IELTS_TOPICS`, >= 8 per topic, at least 16 marked `hot: true`):
   - `id`: unique string (`"ie_v01"` .. `"ie_v48"`)
   - `topic`: one of `DualGoalContract.IELTS_TOPICS`
   - `term`: high-utility Band 6.0–6.5 word or collocation (e.g. `"mitigate environmental damage"`, `"play a pivotal role"`, `"affordable housing"`)
   - `ipa`: accurate IPA transcription (e.g. `"/ˈmɪtɪɡeɪt/"` or phrase IPA)
   - `pos`: `"collocation" | "verb" | "noun" | "adj" | "adv"`
   - `meaningVi`: clear, natural Vietnamese meaning (`>= 6` chars)
   - `band5`: common Band 4.5–5.0 phrasing learners overuse (e.g. `"reduce bad things to nature"`)
   - `upgradeTip`: practical Vietnamese tip (`>= 25` chars) explaining how to use it naturally in IELTS Writing/Speaking for Band 6.0+
   - `exampleEn`: realistic IELTS Writing Task 2 / Speaking sentence (`>= 45` chars)
   - `exampleVi`: accurate Vietnamese translation (`>= 25` chars)
   - `hot`: boolean
2. `patterns` (**>= 18 items**, distributed across all 4 `DualGoalContract.IELTS_PATTERN_CATEGORIES`, at least 8 marked `hot: true`):
   - `id`: unique string (`"ie_p01"` .. `"ie_p18"`)
   - `category`: one of `DualGoalContract.IELTS_PATTERN_CATEGORIES` (`"Writing Task 2"`, `"Writing Task 1"`, `"Speaking Part 2"`, `"Speaking Part 3"`)
   - `title`: concise Vietnamese/English title
   - `formula`: clear structural template (e.g. `"While it is true that [Clause A], I firmly believe that [Clause B]."`)
   - `band5Avoid`: realistic Band 5.0 weak sentence (`>= 25` chars)
   - `band6Target`: upgraded Band 6.0–6.5 model sentence (`>= 45` chars)
   - `tipVi`: concrete 3-second Vietnamese exam tip (`>= 25` chars)
   - `hot`: boolean
3. `quizzes` (**>= 24 items**):
   - `id`: unique string (`"ie_q01"` .. `"ie_q24"`)
   - `kind`: `"paraphrase" | "collocation" | "grammar-fix"`
   - `topic`: one of `DualGoalContract.IELTS_TOPICS`
   - `prompt`: realistic exam sentence completion, paraphrase, or error-upgrade question (`>= 30` chars)
   - `options`: array of **4 distinct non-empty strings**
   - `answerIndex`: integer `0..3`
   - `explanationVi`: detailed Vietnamese explanation (`>= 35` chars) explaining why the correct choice hits Band 6.0 and why the common trap drops to Band 5.0.

### B. `data/jlpt_n3_data.js` (`JLPT_N3_DATA`)
Must match `DualGoalContract.validateJlptN3Dataset(JLPT_N3_DATA)` with **0 errors**:
1. `vocab` (**>= 48 items**, evenly distributed across all 6 `DualGoalContract.N3_TOPICS`, >= 8 per topic, at least 16 marked `hot: true`):
   - `id`: unique string (`"n3_v01"` .. `"n3_v48"`)
   - `topic`: one of `DualGoalContract.N3_TOPICS`
   - `jp`: authentic JLPT N3 Japanese word (Kanji + okurigana or N3 adverb)
   - `kana`: pure Hiragana/Katakana reading (no Kanji)
   - `romaji`: Hepburn romaji
   - `hanViet`: accurate Sino-Vietnamese reading in UPPERCASE (e.g. `"ẢNH HƯỞNG"`, `"TÌNH TRẠNG"`, or `"PHÓ TỪ N3"` if kana-only word)
   - `meaningVi`: clear Vietnamese meaning (`>= 4` chars)
   - `nuanceTip`: Vietnamese N4→N3 exam tip (`>= 25` chars: particle collocation `に/を/が`, long-vowel/rendaku trap, or synonym contrast)
   - `exampleJp`: natural N3 Japanese sentence (`>= 12` chars)
   - `exampleKana`: full Hiragana/Katakana reading of `exampleJp` (`>= 12` chars, zero Kanji so TTS reads consistently across OSes)
   - `exampleVi`: Vietnamese translation (`>= 18` chars)
   - `hot`: boolean
2. `patterns` (**>= 20 items**, distributed across all 4 `DualGoalContract.N3_GRAMMAR_CATEGORIES`, at least 10 marked `hot: true`):
   - `id`: unique string (`"n3_g01"` .. `"n3_g20"`)
   - `category`: one of `DualGoalContract.N3_GRAMMAR_CATEGORIES`
   - `structure`: N3 grammar pattern (e.g. `"～わけではない"`, `"～うちに"`, `"～に対して"`, `"～おかげで / ～せいで"`, `"～っぱなし"`, `"～とは限らない"`, `"～たびに"`, `"～ついでに"`, `"～わりに"`, `"～最中に"`, `"～によって"`, `"～に関して"`...)
   - `meaningVi`: concise Vietnamese meaning
   - `formation`: exact conjugation rule (e.g. `"Vる / Vない / Aい / Aな + わけではない"`)
   - `scanCueVi`: 3-second JLPT N3 keyword/trap distinction in Vietnamese (`>= 25` chars)
   - `exampleJp`: natural Japanese sentence (`>= 12` chars)
   - `exampleKana`: pure Hiragana/Katakana reading of `exampleJp`
   - `exampleVi`: Vietnamese translation (`>= 18` chars)
   - `hot`: boolean
3. `quizzes` (**>= 24 items**):
   - `id`: unique string (`"n3_q01"` .. `"n3_q24"`)
   - `kind`: `"kanji-reading" | "vocab-context" | "grammar-trap"`
   - `topic`: one of `DualGoalContract.N3_TOPICS`
   - `prompt`: realistic JLPT N3 Moji-Goi / Bunpou exam question (`>= 14` chars)
   - `options`: array of **4 distinct non-empty strings**
   - `answerIndex`: integer `0..3`
   - `explanationVi`: detailed Vietnamese explanation (`>= 35` chars) citing Hán-Việt reading rules, particle collocations, or N3 grammar contrasts.
4. `roadmap` (**6 sprint milestones** covering a 12-week Dual Target plan):
   - `id`: `"sp_1"` .. `"sp_6"`
   - `weeks`: `"Tuần 1–2"` .. `"Tuần 11–12"`
   - `title`: milestone title in Vietnamese
   - `ieltsFocus`: concrete Band 6.0 milestone target (`>= 25` chars)
   - `n3Focus`: concrete JLPT N3 milestone target (`>= 25` chars)
   - `dailyChecklist`: array of 3 actionable daily micro-tasks (`>= 15` chars each).

---

## 4. Visual & UX Anti-Slop Spec
- **Zero Emoji Structural Icons:** Every navigation tab, filter icon, audio button, timer control, and stat badge uses crisp inline vector SVGs (`stroke-width="2"`, `aria-hidden="true"` when paired with text).
- **Dual Theme Parity:** Both Dark (`data-theme="dark"`) and Light (`data-theme="light"`) share `localStorage` theme sync and enforce `>= 4.5:1` body text contrast.
- **Zero Cognitive Overload:** Track pill switcher (`IELTS 6.0` | `JLPT N3` | `Lộ trình Kép`) immediately adapts colors, flashcards, patterns, and quizzes without page reloads.

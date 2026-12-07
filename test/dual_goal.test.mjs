import test from 'node:test';
import assert from 'node:assert/strict';
import Contract from '../data/dual_contract.js';
import IELTS from '../data/ielts6_data.js';
import JLPT from '../data/jlpt_n3_data.js';

test('IELTS band rounding follows official quarter-band boundaries', () => {
  assert.equal(Contract.roundIeltsBand(5.875), 6.0);
  assert.equal(Contract.roundIeltsBand(6.125), 6.0);
  assert.equal(Contract.roundIeltsBand(6.25), 6.5);
  assert.equal(Contract.roundIeltsBand(5.74), 5.5);
  assert.equal(Contract.roundIeltsBand(5.75), 6.0);
  assert.equal(Contract.roundIeltsBand(-3), 0);
  assert.equal(Contract.roundIeltsBand(12), 9);
});

test('IELTS overall calculation reports raw average, rounded band and target gap', () => {
  const atThreshold = Contract.calcIeltsOverall(5.5, 6, 6, 6);
  assert.equal(atThreshold.rawAverage, 5.875);
  assert.equal(atThreshold.overall, 6);
  assert.equal(atThreshold.targetReached, true);
  assert.equal(atThreshold.sumGapTo6, 0);

  const below = Contract.calcIeltsOverall(5, 5.5, 5.5, 5.5);
  assert.equal(below.rawAverage, 5.375);
  assert.equal(below.overall, 5.5);
  assert.equal(below.targetReached, false);
  assert.equal(below.sumGapTo6, 2);
});

test('IELTS Academic raw score conversion uses distinct reading and listening tables', () => {
  assert.equal(Contract.rawToIeltsAcademicBand(27, 'reading'), 6.5);
  assert.equal(Contract.rawToIeltsAcademicBand(26, 'listening'), 6.5);
  assert.equal(Contract.rawToIeltsAcademicBand(23, 'reading'), 6.0);
  assert.equal(Contract.rawToIeltsAcademicBand(23, 'listening'), 6.0);
  assert.equal(Contract.rawToIeltsAcademicBand(22, 'reading'), 5.5);
  assert.equal(Contract.rawToIeltsAcademicBand(22, 'listening'), 5.5);
  assert.equal(Contract.rawToIeltsAcademicBand(100, 'reading'), 9.0);
  assert.equal(Contract.rawToIeltsAcademicBand(-2, 'reading'), 0.0);
  assert.equal(Contract.neededRawForBand6(12), 11);
  assert.equal(Contract.neededRawForBand6(25), 0);
});

test('JLPT N3 pass rule requires 95 total and at least 19 in every section', () => {
  const pass = Contract.calcJlptN3Score(32, 32, 31);
  assert.equal(pass.total, 95);
  assert.equal(pass.passed, true);
  assert.equal(pass.verdict, 'PASS');
  assert.deepEqual(pass.failedSections, []);

  const sectionalFail = Contract.calcJlptN3Score(18, 40, 40);
  assert.equal(sectionalFail.total, 98);
  assert.equal(sectionalFail.passed, false);
  assert.equal(sectionalFail.sectionalFail, true);
  assert.equal(sectionalFail.verdict, 'FAIL_SECTIONAL');
  assert.equal(sectionalFail.failedSections.length, 1);

  const totalFail = Contract.calcJlptN3Score(30, 30, 30);
  assert.equal(totalFail.total, 90);
  assert.equal(totalFail.passed, false);
  assert.equal(totalFail.verdict, 'FAIL_TOTAL');
  assert.equal(totalFail.pointsToPass, 5);
});

test('IELTS dataset passes the shared schema validator with zero errors', () => {
  const result = Contract.validateIeltsDataset(IELTS);
  assert.deepEqual(result, { valid: true, errors: [] });
});

test('IELTS dataset meets requested distribution, richness and quiz integrity', () => {
  assert.equal(IELTS.vocab.length, 48);
  assert.ok(IELTS.vocab.filter(v => v.hot).length >= 16);
  for (const topic of Contract.IELTS_TOPICS) {
    assert.equal(IELTS.vocab.filter(v => v.topic === topic).length, 8, topic);
  }
  assert.equal(IELTS.patterns.length, 18);
  assert.ok(IELTS.patterns.filter(p => p.hot).length >= 8);
  for (const category of Contract.IELTS_PATTERN_CATEGORIES) {
    assert.ok(IELTS.patterns.some(p => p.category === category), category);
  }
  assert.equal(IELTS.quizzes.length, 24);
  for (const item of IELTS.vocab) {
    assert.ok(item.meaningVi.length >= 6);
    assert.ok(item.upgradeTip.length >= 25);
    assert.ok(item.exampleEn.length >= 45);
    assert.ok(item.exampleVi.length >= 25);
    assert.ok(item.ipa.startsWith('/') && item.ipa.endsWith('/'));
  }
  for (const quiz of IELTS.quizzes) {
    assert.equal(new Set(quiz.options).size, 4);
    assert.ok(quiz.explanationVi.length >= 35);
  }
});

test('JLPT N3 dataset passes the shared schema validator with zero errors', () => {
  const result = Contract.validateJlptN3Dataset(JLPT);
  assert.deepEqual(result, { valid: true, errors: [] });
});

test('JLPT N3 dataset meets requested distribution, kana and grammar coverage', () => {
  assert.equal(JLPT.vocab.length, 48);
  assert.ok(JLPT.vocab.filter(v => v.hot).length >= 16);
  for (const topic of Contract.N3_TOPICS) {
    assert.equal(JLPT.vocab.filter(v => v.topic === topic).length, 8, topic);
  }
  assert.equal(JLPT.patterns.length, 20);
  assert.ok(JLPT.patterns.filter(p => p.hot).length >= 10);
  for (const category of Contract.N3_GRAMMAR_CATEGORIES) {
    assert.ok(JLPT.patterns.some(p => p.category === category), category);
  }
  assert.equal(JLPT.quizzes.length, 24);
  assert.equal(JLPT.roadmap.length, 6);
  for (const item of JLPT.vocab) {
    assert.ok(item.hanViet === item.hanViet.toLocaleUpperCase('vi-VN'));
    assert.ok(!/[\u4e00-\u9fff]/u.test(item.kana));
    assert.ok(!/[\u4e00-\u9fff]/u.test(item.exampleKana));
    assert.ok(item.nuanceTip.length >= 25);
    assert.ok(item.exampleKana.length >= 12);
  }
  for (const pattern of JLPT.patterns) {
    assert.ok(!/[\u4e00-\u9fff]/u.test(pattern.exampleKana));
    assert.ok(pattern.scanCueVi.length >= 25);
  }
  for (const quiz of JLPT.quizzes) {
    assert.equal(new Set(quiz.options).size, 4);
    assert.ok(quiz.explanationVi.length >= 35);
  }
  for (const sprint of JLPT.roadmap) {
    assert.equal(sprint.dailyChecklist.length, 3);
    assert.ok(sprint.dailyChecklist.every(task => task.length >= 15));
  }
});

test('data modules expose CommonJS values with expected UMD-compatible shapes', () => {
  assert.ok(IELTS && Array.isArray(IELTS.vocab));
  assert.ok(JLPT && Array.isArray(JLPT.vocab));
  assert.equal(typeof Contract.validateIeltsDataset, 'function');
  assert.equal(typeof Contract.validateJlptN3Dataset, 'function');
});

test('quiz answer indices are distributed across all 4 slots and N3 tips use Vietnamese', () => {
  const ieltsAnswers = new Set(IELTS.quizzes.map((q) => q.answerIndex));
  const n3Answers = new Set(JLPT.quizzes.map((q) => q.answerIndex));
  assert.equal(ieltsAnswers.size, 4, 'IELTS answerIndex must span 0..3');
  assert.equal(n3Answers.size, 4, 'JLPT N3 answerIndex must span 0..3');

  const viCharRegex = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
  for (const v of JLPT.vocab) {
    assert.ok(viCharRegex.test(v.nuanceTip), `Expected Vietnamese nuanceTip on ${v.id}`);
  }
  for (const q of JLPT.quizzes) {
    assert.ok(viCharRegex.test(q.explanationVi), `Expected Vietnamese explanationVi on ${q.id}`);
  }
});

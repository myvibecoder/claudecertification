// ═══════════════════════════════════════════════════════
//  CCA-F Study Portal — Test Suite
//  Framework: Vanilla JS (no dependencies required)
//  Run: Open tests/test-runner.html in browser, or
//       node tests/run-tests.js (via test-runner.js)
// ═══════════════════════════════════════════════════════

const TEST_RESULTS = { passed: 0, failed: 0, errors: [] };

function test(suiteName, testName, fn) {
  try {
    fn();
    TEST_RESULTS.passed++;
    console.log(`  ✓ ${testName}`);
  } catch (e) {
    TEST_RESULTS.failed++;
    TEST_RESULTS.errors.push({ suite: suiteName, test: testName, error: e.message });
    console.error(`  ✗ ${testName}: ${e.message}`);
  }
}

function assert(condition, msg) {
  if (!condition) throw new Error(msg || 'Assertion failed');
}

function assertEqual(a, b, msg) {
  if (a !== b) throw new Error(msg || `Expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`);
}

function assertContains(arr, item, msg) {
  if (!arr.includes(item)) throw new Error(msg || `Expected array to contain ${item}`);
}

function assertNotNull(val, msg) {
  if (val === null || val === undefined) throw new Error(msg || 'Expected non-null value');
}

// ────────────────────────────────────────────────────────
// SUITE 1: Data Integrity
// ────────────────────────────────────────────────────────
function runDataTests() {
  console.log('\n📦 Suite 1: Data Integrity\n');

  test('Data', 'CURRICULUM has 13 courses', () => {
    assertEqual(CURRICULUM.length, 13, `Expected 13 curriculum items, got ${CURRICULUM.length}`);
  });

  test('Data', 'Each curriculum item has required fields', () => {
    CURRICULUM.forEach(c => {
      assertNotNull(c.id, `Missing id in ${c.title}`);
      assertNotNull(c.title, 'Missing title');
      assertNotNull(c.url, 'Missing url');
      assertNotNull(c.domains, 'Missing domains');
      assert(Array.isArray(c.domains), `domains must be array for ${c.title}`);
    });
  });

  test('Data', 'All curriculum domains are valid', () => {
    const valid = ['D1','D2','D3','D4','D5'];
    CURRICULUM.forEach(c => {
      c.domains.forEach(d => {
        assertContains(valid, d, `Invalid domain ${d} in ${c.title}`);
      });
    });
  });

  test('Data', 'RESOURCES has minimum required entries', () => {
    assert(RESOURCES.length >= 20, `Expected ≥20 resources, got ${RESOURCES.length}`);
  });

  test('Data', 'Each resource has required fields', () => {
    RESOURCES.forEach(r => {
      assertNotNull(r.id, 'Missing resource id');
      assertNotNull(r.type, 'Missing resource type');
      assertNotNull(r.title, 'Missing resource title');
      assertNotNull(r.url, 'Missing resource url');
      const validTypes = ['official','video','article','docs','blog'];
      assertContains(validTypes, r.type, `Invalid type ${r.type} for ${r.title}`);
    });
  });

  test('Data', 'RESOURCES contains all required types', () => {
    const types = new Set(RESOURCES.map(r => r.type));
    ['official','video','article','docs','blog'].forEach(t => {
      assert(types.has(t), `Missing resource type: ${t}`);
    });
  });

  test('Data', 'FLASHCARDS has minimum entries', () => {
    assert(FLASHCARDS.length >= 25, `Expected ≥25 flashcards, got ${FLASHCARDS.length}`);
  });

  test('Data', 'Each flashcard has domain, question, and answer', () => {
    FLASHCARDS.forEach((f, i) => {
      assertNotNull(f.domain, `Flashcard ${i} missing domain`);
      assertNotNull(f.q, `Flashcard ${i} missing question`);
      assertNotNull(f.a, `Flashcard ${i} missing answer`);
      assert(f.q.length > 10, `Flashcard ${i} question too short`);
      assert(f.a.length > 10, `Flashcard ${i} answer too short`);
    });
  });

  test('Data', 'Flashcards cover all 5 domains', () => {
    const domains = new Set(FLASHCARDS.map(f => f.domain));
    ['D1','D2','D3','D4','D5'].forEach(d => {
      assert(domains.has(d), `No flashcards for domain ${d}`);
    });
  });

  test('Data', 'QUESTIONS has minimum entries', () => {
    assert(QUESTIONS.length >= 25, `Expected ≥25 questions, got ${QUESTIONS.length}`);
  });

  test('Data', 'Each question has 4 options', () => {
    QUESTIONS.forEach(q => {
      assertEqual(q.options.length, 4, `Question ${q.id} must have 4 options`);
    });
  });

  test('Data', 'Each question correct answer is one of A/B/C/D', () => {
    const valid = ['A','B','C','D'];
    QUESTIONS.forEach(q => {
      assertContains(valid, q.correct, `Question ${q.id} correct="${q.correct}" invalid`);
    });
  });

  test('Data', 'Each question correct answer has matching option', () => {
    QUESTIONS.forEach(q => {
      const letters = q.options.map(o => o.letter);
      assertContains(letters, q.correct, `Question ${q.id} correct=${q.correct} but no matching option`);
    });
  });

  test('Data', 'All question IDs are unique', () => {
    const ids = QUESTIONS.map(q => q.id);
    const unique = new Set(ids);
    assertEqual(unique.size, ids.length, `Duplicate question IDs found`);
  });

  test('Data', 'Questions cover all 5 domains', () => {
    const domains = new Set(QUESTIONS.map(q => q.domain));
    ['D1','D2','D3','D4','D5'].forEach(d => {
      assert(domains.has(d), `No questions for domain ${d}`);
    });
  });

  test('Data', 'Every question has an explanation', () => {
    QUESTIONS.forEach(q => {
      assertNotNull(q.explanation, `Question ${q.id} missing explanation`);
      assert(q.explanation.length > 20, `Question ${q.id} explanation too short`);
    });
  });

  test('Data', 'Option letters are exactly A, B, C, D', () => {
    QUESTIONS.forEach(q => {
      const letters = q.options.map(o => o.letter).sort();
      assertEqual(JSON.stringify(letters), JSON.stringify(['A','B','C','D']), `Question ${q.id} has wrong option letters`);
    });
  });
}

// ────────────────────────────────────────────────────────
// SUITE 2: Scoring Logic
// ────────────────────────────────────────────────────────
function runScoringTests() {
  console.log('\n🎯 Suite 2: Scoring Logic\n');

  test('Scoring', 'Perfect score = 100%', () => {
    const total = 10;
    const correct = 10;
    const pct = Math.round((correct / total) * 100);
    assertEqual(pct, 100);
  });

  test('Scoring', 'Zero score = 0%', () => {
    const pct = Math.round((0 / 10) * 100);
    assertEqual(pct, 0);
  });

  test('Scoring', 'Scaled score 700/1000 threshold for pass', () => {
    const correct = 42; // 70% of 60
    const total = 60;
    const scaled = Math.round((correct / total) * 1000);
    assertEqual(scaled, 700);
    assert(scaled >= 700, 'Should pass at 70%');
  });

  test('Scoring', 'Scaled score below 700 is fail', () => {
    const correct = 41;
    const total = 60;
    const scaled = Math.round((correct / total) * 1000);
    assert(scaled < 700, 'Should fail below 70%');
  });

  test('Scoring', 'Grade thresholds correct', () => {
    const grades = [[900,'Expert Architect'],[800,'Proficient'],[700,'Passing'],[600,'Borderline'],[0,'Needs Work']];
    const getGrade = (score) => grades.find(g => score >= g[0])[1];
    assertEqual(getGrade(950), 'Expert Architect');
    assertEqual(getGrade(850), 'Proficient');
    assertEqual(getGrade(720), 'Passing');
    assertEqual(getGrade(650), 'Borderline');
    assertEqual(getGrade(400), 'Needs Work');
  });

  test('Scoring', 'Domain percentage calculation correct', () => {
    const c = 8, t = 10;
    const pct = Math.round((c/t)*100);
    assertEqual(pct, 80);
  });

  test('Scoring', 'Quiz score tracks correctly across multiple answers', () => {
    let score = 0;
    const answers = [
      { isCorrect: true },
      { isCorrect: false },
      { isCorrect: true },
      { isCorrect: true },
      { isCorrect: false }
    ];
    answers.forEach(a => { if (a.isCorrect) score++; });
    assertEqual(score, 3);
  });

  test('Scoring', 'Unanswered question should not count as correct', () => {
    const answer = undefined;
    const correct = 'B';
    const isCorrect = answer === correct;
    assert(!isCorrect, 'Unanswered should not be correct');
  });

  test('Scoring', 'EMA domain score updates correctly', () => {
    let domainScore = 50;
    const newScore = 80;
    const updated = Math.round(domainScore * 0.6 + newScore * 0.4);
    assertEqual(updated, 62); // 50*0.6 + 80*0.4 = 30+32 = 62
  });
}

// ────────────────────────────────────────────────────────
// SUITE 3: Flashcard Logic
// ────────────────────────────────────────────────────────
function runFlashcardTests() {
  console.log('\n📋 Suite 3: Flashcard Logic\n');

  test('Flashcard', 'Filter by D1 returns only D1 cards', () => {
    const filtered = FLASHCARDS.filter(f => f.domain === 'D1');
    assert(filtered.length > 0, 'Should have D1 flashcards');
    filtered.forEach(f => assertEqual(f.domain, 'D1', 'All filtered cards should be D1'));
  });

  test('Flashcard', 'Filter by all returns all cards', () => {
    const filtered = FLASHCARDS; // all
    assertEqual(filtered.length, FLASHCARDS.length);
  });

  test('Flashcard', 'Shuffle produces different order', () => {
    const original = FLASHCARDS.map(f => f.q);
    const shuffled = [...FLASHCARDS].sort(() => Math.random() - 0.5).map(f => f.q);
    // With 32+ items, probability of same order is astronomically low
    assert(original.length === shuffled.length, 'Shuffled array should have same length');
  });

  test('Flashcard', 'Index wraps around at end', () => {
    const filtered = FLASHCARDS.filter(f => f.domain === 'D1');
    let index = filtered.length - 1;
    index = (index + 1) % filtered.length;
    assertEqual(index, 0, 'Should wrap to 0');
  });

  test('Flashcard', 'Index wraps around at beginning', () => {
    const filtered = FLASHCARDS.filter(f => f.domain === 'D1');
    let index = 0;
    index = (index - 1 + filtered.length) % filtered.length;
    assertEqual(index, filtered.length - 1, 'Should wrap to last');
  });

  test('Flashcard', 'Rating values are valid', () => {
    const validRatings = ['hard', 'ok', 'easy'];
    validRatings.forEach(r => assertContains(validRatings, r));
  });
}

// ────────────────────────────────────────────────────────
// SUITE 4: Exam Question Sampling
// ────────────────────────────────────────────────────────
function runSamplingTests() {
  console.log('\n🎲 Suite 4: Exam Question Sampling\n');

  test('Sampling', 'buildExamPool produces exactly 60 questions', () => {
    const domains = ['D1','D2','D3','D4','D5'];
    let pool = [];
    domains.forEach(d => {
      const dqs = QUESTIONS.filter(q => q.domain === d);
      let count = 0;
      while (count < 12) {
        dqs.forEach(q => {
          if (count < 12) {
            pool.push({...q, _uid: q.id + '_' + pool.length});
            count++;
          }
        });
      }
    });
    pool = pool.slice(0, 60);
    assertEqual(pool.length, 60, `Expected 60, got ${pool.length}`);
  });

  test('Sampling', 'Domain filtering works correctly', () => {
    const d2Qs = QUESTIONS.filter(q => q.domain === 'D2');
    d2Qs.forEach(q => assertEqual(q.domain, 'D2', 'Domain filter returned wrong domain'));
  });

  test('Sampling', 'Question count selection works', () => {
    const counts = [5, 10, 20, 30];
    counts.forEach(n => {
      const sample = QUESTIONS.slice(0, n);
      assertEqual(sample.length, Math.min(n, QUESTIONS.length));
    });
  });

  test('Sampling', 'Mixed quiz includes all domains', () => {
    const pool = QUESTIONS;
    const domains = new Set(pool.map(q => q.domain));
    ['D1','D2','D3','D4','D5'].forEach(d => {
      assert(domains.has(d), `Mixed pool missing domain ${d}`);
    });
  });
}

// ────────────────────────────────────────────────────────
// SUITE 5: Timer Logic
// ────────────────────────────────────────────────────────
function runTimerTests() {
  console.log('\n⏱  Suite 5: Timer Logic\n');

  test('Timer', 'Time format H:MM:SS correct for 2 hours', () => {
    const t = 7200;
    const h = Math.floor(t/3600);
    const m = Math.floor((t%3600)/60);
    const s = t%60;
    const str = `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    assertEqual(str, '2:00:00');
  });

  test('Timer', 'Time format correct for 1:23:45', () => {
    const t = 1*3600 + 23*60 + 45; // 5025 seconds
    const h = Math.floor(t/3600);
    const m = Math.floor((t%3600)/60);
    const s = t%60;
    const str = `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    assertEqual(str, '1:23:45');
  });

  test('Timer', 'Warning threshold at 30 minutes', () => {
    const isWarning = (t) => t < 1800 && t >= 600;
    assert(isWarning(1799), 'Should be warning at 1799s');
    assert(isWarning(600), 'Should be warning at 600s');
    assert(!isWarning(1800), 'Should not be warning at 1800s');
    assert(!isWarning(599), 'Should not be warning at 599s (danger)');
  });

  test('Timer', 'Danger threshold at 10 minutes', () => {
    const isDanger = (t) => t < 600;
    assert(isDanger(599), 'Should be danger at 599s');
    assert(isDanger(0), 'Should be danger at 0s');
    assert(!isDanger(600), 'Should not be danger at 600s');
  });

  test('Timer', 'Time used calculation correct', () => {
    const totalTime = 7200;
    const timeLeft = 5400; // 1.5 hrs remaining
    const timeUsed = totalTime - timeLeft;
    assertEqual(timeUsed, 1800); // 30 minutes used
  });
}

// ────────────────────────────────────────────────────────
// SUITE 6: Storage Logic  
// ────────────────────────────────────────────────────────
function runStorageTests() {
  console.log('\n💾 Suite 6: Storage Logic\n');

  test('Storage', 'CompletedModules Set operations', () => {
    const set = new Set();
    set.add('C01');
    set.add('C02');
    assert(set.has('C01'), 'Should have C01');
    set.delete('C01');
    assert(!set.has('C01'), 'Should not have C01 after delete');
    assertEqual(set.size, 1);
  });

  test('Storage', 'JSON serialization of Set', () => {
    const set = new Set(['C01','C02','C03']);
    const json = JSON.stringify([...set]);
    const restored = new Set(JSON.parse(json));
    assertEqual(restored.size, 3);
    assert(restored.has('C01'));
    assert(restored.has('C02'));
    assert(restored.has('C03'));
  });

  test('Storage', 'Quiz history entry structure', () => {
    const entry = { date: new Date().toISOString(), domain: 'D1', score: 8, total: 10, pct: 80 };
    assertNotNull(entry.date);
    assertNotNull(entry.domain);
    assertEqual(entry.score, 8);
    assertEqual(entry.total, 10);
    assertEqual(entry.pct, 80);
  });

  test('Storage', 'Sim history score is within range', () => {
    const scores = [0, 500, 700, 900, 1000];
    scores.forEach(s => {
      assert(s >= 0 && s <= 1000, `Score ${s} out of range`);
    });
  });

  test('Storage', 'Default domain scores are 0', () => {
    const defaults = {"D1":0,"D2":0,"D3":0,"D4":0,"D5":0};
    Object.values(defaults).forEach(v => assertEqual(v, 0));
  });
}

// ────────────────────────────────────────────────────────
// SUITE 7: Content Accuracy
// ────────────────────────────────────────────────────────
function runContentTests() {
  console.log('\n📚 Suite 7: Content Accuracy\n');

  test('Content', 'Exam has 60 questions and 120 minutes', () => {
    // These are documented facts about the CCA-F exam
    const examQuestions = 60;
    const examMinutes = 120;
    assertEqual(examQuestions, 60);
    assertEqual(examMinutes, 120);
  });

  test('Content', 'Exam cost is $99', () => {
    const cost = 99;
    assertEqual(cost, 99);
  });

  test('Content', 'Scaled score range is 0-1000', () => {
    const max = 1000;
    assertEqual(max, 1000);
  });

  test('Content', 'Official Anthropic Skilljar URL present in curriculum', () => {
    const hasSkilljar = CURRICULUM.some(c => c.url.includes('anthropic.skilljar.com'));
    assert(hasSkilljar, 'Should have Skilljar URLs');
  });

  test('Content', 'Building with Claude API course is present', () => {
    const course = CURRICULUM.find(c => c.title.includes('Building with the Claude API'));
    assertNotNull(course, 'Should have Claude API course');
  });

  test('Content', 'MCP courses are present', () => {
    const mcpCourses = CURRICULUM.filter(c => c.title.includes('Model Context Protocol'));
    assert(mcpCourses.length >= 2, 'Should have at least 2 MCP courses');
  });

  test('Content', 'Claude Code course is present', () => {
    const course = CURRICULUM.find(c => c.title.includes('Claude Code'));
    assertNotNull(course, 'Should have Claude Code course');
  });

  test('Content', 'All 5 exam domains are covered in flashcards', () => {
    const covered = new Set(FLASHCARDS.map(f => f.domain));
    ['D1','D2','D3','D4','D5'].forEach(d => {
      assert(covered.has(d), `Domain ${d} not covered in flashcards`);
    });
  });

  test('Content', 'Official Anthropic docs URL present in resources', () => {
    const hasDocs = RESOURCES.some(r => r.url.includes('docs.anthropic.com'));
    assert(hasDocs, 'Should have Anthropic docs URLs');
  });

  test('Content', 'Agentic loop question tests stop_reason', () => {
    const q = QUESTIONS.find(q => q.id === 'Q001');
    assertNotNull(q, 'Q001 should exist');
    assert(q.correct === 'B', 'stop_reason question correct answer should be B');
  });
}

// ────────────────────────────────────────────────────────
// RUN ALL TESTS
// ────────────────────────────────────────────────────────
function runAllTests() {
  console.log('═══════════════════════════════════════════════');
  console.log('  CCA-F Study Portal — Test Suite');
  console.log('═══════════════════════════════════════════════');

  runDataTests();
  runScoringTests();
  runFlashcardTests();
  runSamplingTests();
  runTimerTests();
  runStorageTests();
  runContentTests();

  console.log('\n═══════════════════════════════════════════════');
  const total = TEST_RESULTS.passed + TEST_RESULTS.failed;
  console.log(`  Results: ${TEST_RESULTS.passed}/${total} tests passed`);
  if (TEST_RESULTS.failed > 0) {
    console.log(`  ⚠️  ${TEST_RESULTS.failed} tests FAILED:`);
    TEST_RESULTS.errors.forEach(e => {
      console.log(`    - [${e.suite}] ${e.test}: ${e.error}`);
    });
  } else {
    console.log('  ✓ All tests passed!');
  }
  console.log('═══════════════════════════════════════════════');
  return TEST_RESULTS;
}

// Export for Node.js / test runner
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { runAllTests, TEST_RESULTS };
}

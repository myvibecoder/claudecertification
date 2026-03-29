// ═══════════════════════════════════════════════════════
//  CCA-F Study Portal — Application Logic
// ═══════════════════════════════════════════════════════

// ── STATE ──────────────────────────────────────────────
const State = {
  // Progress
  completedModules: new Set(JSON.parse(localStorage.getItem('cca_completed_modules') || '[]')),
  domainScores: JSON.parse(localStorage.getItem('cca_domain_scores') || '{"D1":0,"D2":0,"D3":0,"D4":0,"D5":0}'),
  quizHistory: JSON.parse(localStorage.getItem('cca_quiz_history') || '[]'),
  simHistory: JSON.parse(localStorage.getItem('cca_sim_history') || '[]'),
  fcRatings: JSON.parse(localStorage.getItem('cca_fc_ratings') || '{}'),
  // Current session
  flashcards: { filtered: [], index: 0 },
  quiz: { questions: [], current: 0, answers: [], score: 0 },
  sim: { questions: [], current: 0, answers: {}, flags: new Set(), timer: null, timeLeft: 7200, started: false }
};

function save() {
  localStorage.setItem('cca_completed_modules', JSON.stringify([...State.completedModules]));
  localStorage.setItem('cca_domain_scores', JSON.stringify(State.domainScores));
  localStorage.setItem('cca_quiz_history', JSON.stringify(State.quizHistory));
  localStorage.setItem('cca_sim_history', JSON.stringify(State.simHistory));
  localStorage.setItem('cca_fc_ratings', JSON.stringify(State.fcRatings));
}

// ── NAVIGATION ─────────────────────────────────────────
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const el = document.getElementById('page-' + page);
  if (el) el.classList.add('active');
  const nav = document.querySelector(`[data-page="${page}"]`);
  if (nav) nav.classList.add('active');
  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');
  // Page-specific init
  if (page === 'dashboard') updateDashboard();
  if (page === 'curriculum') renderCurriculum();
  if (page === 'resources') renderResources('all');
  if (page === 'flashcards') initFlashcards();
  if (page === 'progress') renderProgress();
  window.scrollTo(0, 0);
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(item.dataset.page);
  });
});

document.getElementById('hamburger').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// ── DASHBOARD ──────────────────────────────────────────
function updateDashboard() {
  const pct = Math.round((State.completedModules.size / CURRICULUM.length) * 100);
  document.getElementById('stat-overall').textContent = pct + '%';
  document.getElementById('stat-modules').textContent = `${State.completedModules.size}/${CURRICULUM.length}`;
  document.getElementById('stat-quizzes').textContent = State.quizHistory.length;
  const best = State.simHistory.length ? Math.max(...State.simHistory.map(h => h.score)) : null;
  document.getElementById('stat-best-score').textContent = best ? best + '/1000' : '—';

  // Domain bars
  const totals = { D1:0,D2:0,D3:0,D4:0,D5:0 };
  const counts = { D1:0,D2:0,D3:0,D4:0,D5:0 };
  State.quizHistory.forEach(h => {
    if (h.domain && h.domain in totals) {
      totals[h.domain] += h.pct;
      counts[h.domain]++;
    }
  });
  ['D1','D2','D3','D4','D5'].forEach(d => {
    const fill = document.querySelector(`.domain-fill[data-domain="${d}"]`);
    if (fill) {
      const avg = counts[d] > 0 ? Math.round(totals[d] / counts[d]) : 0;
      fill.style.width = avg + '%';
    }
  });
}

// ── CURRICULUM ─────────────────────────────────────────
function renderCurriculum() {
  const grid = document.getElementById('curriculum-grid');
  grid.innerHTML = CURRICULUM.map(c => `
    <div class="curriculum-card" id="cc-${c.id}">
      <div class="cc-header">
        <span class="cc-num">${c.num}</span>
        <span class="cc-title">${c.title}</span>
        ${State.completedModules.has(c.id) ? `<span class="cc-complete-badge">✓ Done</span>` : `<button class="cc-complete-badge" style="background:rgba(255,107,53,0.1);border-color:rgba(255,107,53,0.3);color:var(--orange)" onclick="toggleModule('${c.id}')">Mark Done</button>`}
      </div>
      <p class="cc-desc">${c.desc}</p>
      <div class="cc-meta">
        ${c.domains.map(d => `<span class="cc-tag domain">${d}</span>`).join('')}
        <span class="cc-tag">${c.level}</span>
        <span class="cc-tag">${c.duration}</span>
        <span class="cc-tag" style="border-color:rgba(0,212,168,0.3);color:var(--teal)">${c.priority}</span>
      </div>
      <a href="${c.url}" target="_blank" class="cc-cta">Open Course → </a>
    </div>
  `).join('');
}

function toggleModule(id) {
  if (State.completedModules.has(id)) {
    State.completedModules.delete(id);
  } else {
    State.completedModules.add(id);
    toast('✓ Module marked complete!');
  }
  save();
  renderCurriculum();
  updateDashboard();
}

// ── RESOURCES ──────────────────────────────────────────
function renderResources(filter) {
  const grid = document.getElementById('resources-grid');
  const filtered = filter === 'all' ? RESOURCES : RESOURCES.filter(r => r.type === filter);
  grid.innerHTML = filtered.map(r => `
    <a href="${r.url}" target="_blank" class="resource-card">
      <span class="rc-type-badge ${r.type}">${r.type.toUpperCase()}</span>
      <div class="rc-title">${r.title}</div>
      <div class="rc-desc">${r.desc}</div>
      <div class="rc-meta">
        <span>${r.source}</span>
        ${r.domain.split(',').map(d => d.trim() !== 'All' ? `<span class="rc-domain-pill">${d.trim()}</span>` : '').join('')}
      </div>
    </a>
  `).join('');
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderResources(btn.dataset.filter);
  });
});

// ── FLASHCARDS ─────────────────────────────────────────
function initFlashcards() {
  filterFlashcards();
  renderFlashcard();
}

function filterFlashcards() {
  const domain = document.getElementById('fc-domain-filter').value;
  State.flashcards.filtered = domain === 'all' ? [...FLASHCARDS] : FLASHCARDS.filter(f => f.domain === domain);
  State.flashcards.index = 0;
  // Unflip
  document.getElementById('flashcard').classList.remove('flipped');
}

function renderFlashcard() {
  const { filtered, index } = State.flashcards;
  if (!filtered.length) return;
  const card = filtered[index];
  document.getElementById('fc-domain-tag').textContent = card.domain;
  document.getElementById('fc-question').textContent = card.q;
  document.getElementById('fc-answer').textContent = card.a;
  document.getElementById('fc-counter').textContent = `Card ${index + 1} of ${filtered.length}`;
  document.getElementById('flashcard').classList.remove('flipped');
}

document.getElementById('flashcard').addEventListener('click', () => {
  document.getElementById('flashcard').classList.toggle('flipped');
});
document.getElementById('fc-prev').addEventListener('click', () => {
  const { filtered } = State.flashcards;
  State.flashcards.index = (State.flashcards.index - 1 + filtered.length) % filtered.length;
  renderFlashcard();
});
document.getElementById('fc-next').addEventListener('click', () => {
  const { filtered } = State.flashcards;
  State.flashcards.index = (State.flashcards.index + 1) % filtered.length;
  renderFlashcard();
});
document.getElementById('fc-shuffle').addEventListener('click', () => {
  State.flashcards.filtered.sort(() => Math.random() - 0.5);
  State.flashcards.index = 0;
  renderFlashcard();
  toast('🔀 Shuffled!');
});
document.getElementById('fc-domain-filter').addEventListener('change', () => {
  filterFlashcards();
  renderFlashcard();
});
document.querySelectorAll('.rating-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = State.flashcards.filtered[State.flashcards.index];
    if (!card) return;
    State.fcRatings[card.q] = btn.dataset.rating;
    save();
    toast(`Marked as ${btn.dataset.rating}`);
    // Auto-advance
    const { filtered } = State.flashcards;
    State.flashcards.index = (State.flashcards.index + 1) % filtered.length;
    renderFlashcard();
  });
});

// ── QUIZ ───────────────────────────────────────────────
document.getElementById('start-quiz-btn').addEventListener('click', startQuiz);

function startQuiz() {
  const domain = document.getElementById('quiz-domain').value;
  const count = parseInt(document.getElementById('quiz-count').value);
  let pool = domain === 'all' ? [...QUESTIONS] : QUESTIONS.filter(q => q.domain === domain);
  pool.sort(() => Math.random() - 0.5);
  State.quiz.questions = pool.slice(0, count);
  State.quiz.current = 0;
  State.quiz.answers = [];
  State.quiz.score = 0;

  document.getElementById('quiz-setup').style.display = 'none';
  document.getElementById('quiz-active').style.display = 'block';
  document.getElementById('quiz-results').style.display = 'none';
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const q = State.quiz.questions[State.quiz.current];
  const total = State.quiz.questions.length;
  const idx = State.quiz.current;

  // Progress
  const pct = ((idx) / total) * 100;
  document.getElementById('quiz-progress-fill').style.width = pct + '%';
  document.getElementById('quiz-qnum').textContent = `Q${idx+1} of ${total}`;
  document.getElementById('quiz-domain-tag').textContent = q.domain;
  document.getElementById('quiz-score-live').textContent = `Score: ${State.quiz.score}/${idx}`;

  // Scenario
  const scenarioEl = document.getElementById('quiz-scenario');
  if (q.scenario) {
    scenarioEl.textContent = '📋 Scenario: ' + q.scenario;
    scenarioEl.style.display = 'block';
  } else {
    scenarioEl.style.display = 'none';
  }

  document.getElementById('quiz-question-text').textContent = q.question;
  const optsEl = document.getElementById('quiz-options');
  optsEl.innerHTML = q.options.map(opt => `
    <div class="quiz-option" data-letter="${opt.letter}">
      <span class="opt-letter">${opt.letter}</span>
      <span>${opt.text}</span>
    </div>
  `).join('');

  document.getElementById('quiz-feedback').style.display = 'none';
  document.getElementById('quiz-next-btn').style.display = 'none';

  optsEl.querySelectorAll('.quiz-option').forEach(el => {
    el.addEventListener('click', () => selectQuizAnswer(el.dataset.letter));
  });
}

function selectQuizAnswer(letter) {
  const q = State.quiz.questions[State.quiz.current];
  if (document.getElementById('quiz-feedback').style.display === 'block') return;

  const isCorrect = letter === q.correct;
  if (isCorrect) State.quiz.score++;
  State.quiz.answers.push({ qid: q.id, domain: q.domain, selected: letter, correct: q.correct, isCorrect });

  // Highlight options
  document.querySelectorAll('.quiz-option').forEach(el => {
    el.style.pointerEvents = 'none';
    if (el.dataset.letter === q.correct) el.classList.add('correct');
    else if (el.dataset.letter === letter && !isCorrect) el.classList.add('wrong');
  });

  // Show feedback
  const fb = document.getElementById('quiz-feedback');
  fb.style.display = 'block';
  document.getElementById('feedback-result').textContent = isCorrect ? '✓ Correct!' : '✗ Incorrect';
  document.getElementById('feedback-result').className = 'feedback-result ' + (isCorrect ? 'correct' : 'wrong');
  document.getElementById('feedback-explanation').textContent = q.explanation;

  document.getElementById('quiz-next-btn').style.display = 'block';
}

document.getElementById('quiz-next-btn').addEventListener('click', () => {
  State.quiz.current++;
  if (State.quiz.current >= State.quiz.questions.length) {
    finishQuiz();
  } else {
    renderQuizQuestion();
  }
});

function finishQuiz() {
  const { questions, answers, score } = State.quiz;
  const pct = Math.round((score / questions.length) * 100);

  // Save history
  const domain = document.getElementById('quiz-domain').value;
  State.quizHistory.push({ date: new Date().toISOString(), domain, score, total: questions.length, pct });
  updateDomainScores(answers);
  save();

  document.getElementById('quiz-active').style.display = 'none';
  document.getElementById('quiz-results').style.display = 'block';

  // Score
  const scoreEl = document.getElementById('results-score');
  scoreEl.textContent = pct + '%';
  scoreEl.style.color = pct >= 70 ? 'var(--green)' : pct >= 50 ? 'var(--amber)' : 'var(--red)';

  const grades = [[90,'Excellent! Ready for the exam'], [75,'Good Progress'], [60,'Keep Studying'], [0,'Focus Needed']];
  const grade = grades.find(g => pct >= g[0]);
  document.getElementById('results-grade').textContent = grade[1];

  // Breakdown by domain
  const byDomain = {};
  answers.forEach(a => {
    if (!byDomain[a.domain]) byDomain[a.domain] = {correct:0,total:0};
    byDomain[a.domain].total++;
    if (a.isCorrect) byDomain[a.domain].correct++;
  });
  document.getElementById('results-breakdown').innerHTML = Object.entries(byDomain).map(([d,v]) => {
    const p = Math.round((v.correct/v.total)*100);
    return `<div style="margin-bottom:8px"><span style="font-size:12px;color:var(--text-2)">${d}: ${v.correct}/${v.total} (${p}%)</span></div>`;
  }).join('');

  // Review
  const reviewList = document.getElementById('review-list');
  reviewList.innerHTML = answers.map((a, i) => {
    const q = questions[i];
    const selOption = q.options.find(o => o.letter === a.selected);
    const correctOption = q.options.find(o => o.letter === a.correct);
    return `
      <div class="review-item">
        <div class="review-q-header">
          <span class="review-q-num">Q${i+1}</span>
          <span class="domain-tag">${q.domain}</span>
          <span class="${a.isCorrect ? 'review-correct-badge' : 'review-wrong-badge'}">${a.isCorrect ? '✓ Correct' : '✗ Wrong'}</span>
        </div>
        <div class="review-q-text">${q.question}</div>
        <div class="review-answer">Your answer: <strong style="color:${a.isCorrect?'var(--green)':'var(--red)'}">${a.selected}: ${selOption?.text}</strong></div>
        ${!a.isCorrect ? `<div class="review-answer">Correct: <strong style="color:var(--green)">${a.correct}: ${correctOption?.text}</strong></div>` : ''}
        <div class="review-explanation">${q.explanation}</div>
      </div>
    `;
  }).join('');
}

function retakeQuiz() {
  document.getElementById('quiz-setup').style.display = 'block';
  document.getElementById('quiz-active').style.display = 'none';
  document.getElementById('quiz-results').style.display = 'none';
}

// ── SIMULATOR ──────────────────────────────────────────
document.getElementById('start-sim-btn').addEventListener('click', startSimulator);

function startSimulator() {
  // Build 60-question exam (12 per domain)
  const q60 = buildExamQuestions();
  State.sim.questions = q60;
  State.sim.current = 0;
  State.sim.answers = {};
  State.sim.flags = new Set();
  State.sim.timeLeft = 7200;
  State.sim.started = true;

  document.getElementById('sim-setup').style.display = 'none';
  document.getElementById('sim-active').style.display = 'block';
  document.getElementById('sim-results').style.display = 'none';

  buildQMap();
  renderSimQuestion();
  startTimer();
}

function buildExamQuestions() {
  // Create a 60-question pool from available questions (repeat/cycle if needed)
  const domains = ['D1','D2','D3','D4','D5'];
  let pool = [];
  domains.forEach(d => {
    const dqs = QUESTIONS.filter(q => q.domain === d);
    // repeat to fill 12 per domain
    while (pool.filter(q => q.domain === d).length < 12) {
      dqs.forEach(q => {
        if (pool.filter(q2 => q2.domain === d).length < 12) {
          // clone with unique id
          pool.push({...q, _uid: q.id + '_' + pool.length});
        }
      });
    }
  });
  pool.sort(() => Math.random() - 0.5);
  return pool.slice(0, 60);
}

function buildQMap() {
  const map = document.getElementById('sim-q-map');
  map.innerHTML = State.sim.questions.map((q, i) => `
    <div class="sim-q-dot" id="sq-${i}" onclick="jumpToSimQ(${i})">${i+1}</div>
  `).join('');
}

function jumpToSimQ(i) {
  State.sim.current = i;
  renderSimQuestion();
}

function renderSimQuestion() {
  const { questions, current, answers, flags } = State.sim;
  const q = questions[current];

  document.getElementById('sim-progress-text').textContent = `Q${current+1} / ${questions.length}`;

  // Update map
  document.querySelectorAll('.sim-q-dot').forEach((el, i) => {
    el.classList.remove('current','answered','flagged');
    if (i === current) el.classList.add('current');
    else if (answers[i] !== undefined) el.classList.add('answered');
    if (flags.has(i)) el.classList.add('flagged');
  });

  const area = document.getElementById('sim-question-area');
  area.innerHTML = `
    <div class="sim-scenario-label">Scenario Context</div>
    <div class="sim-scenario-text">${q.scenario || 'No specific scenario for this question.'}</div>
    <p class="sim-q-text"><strong>Question ${current+1}:</strong> ${q.question}</p>
    <div class="quiz-options" id="sim-options">
      ${q.options.map(opt => `
        <div class="quiz-option ${answers[current] === opt.letter ? 'selected' : ''}" data-letter="${opt.letter}" onclick="selectSimAnswer('${opt.letter}')">
          <span class="opt-letter">${opt.letter}</span>
          <span>${opt.text}</span>
        </div>
      `).join('')}
    </div>
  `;

  // Update flag button
  const flagBtn = document.getElementById('sim-flag-btn');
  flagBtn.textContent = flags.has(current) ? '⚑ Unflag Question' : '⚑ Flag Question';
  flagBtn.style.background = flags.has(current) ? 'rgba(245,158,11,0.3)' : 'rgba(245,158,11,0.1)';
}

function selectSimAnswer(letter) {
  State.sim.answers[State.sim.current] = letter;
  renderSimQuestion();
}

document.getElementById('sim-prev-btn').addEventListener('click', () => {
  if (State.sim.current > 0) {
    State.sim.current--;
    renderSimQuestion();
  }
});
document.getElementById('sim-next-btn').addEventListener('click', () => {
  if (State.sim.current < State.sim.questions.length - 1) {
    State.sim.current++;
    renderSimQuestion();
  } else {
    submitSimulator();
  }
});
document.getElementById('sim-submit-early').addEventListener('click', () => {
  const answered = Object.keys(State.sim.answers).length;
  const unanswered = State.sim.questions.length - answered;
  if (unanswered > 0 && !confirm(`You have ${unanswered} unanswered questions. Submit anyway?`)) return;
  submitSimulator();
});
document.getElementById('sim-flag-btn').addEventListener('click', () => {
  const { current, flags } = State.sim;
  if (flags.has(current)) flags.delete(current);
  else flags.add(current);
  renderSimQuestion();
});

function startTimer() {
  clearInterval(State.sim.timer);
  State.sim.timer = setInterval(() => {
    State.sim.timeLeft--;
    updateTimerDisplay();
    if (State.sim.timeLeft <= 0) {
      clearInterval(State.sim.timer);
      toast('⏰ Time is up! Submitting exam...');
      setTimeout(submitSimulator, 1500);
    }
  }, 1000);
}

function updateTimerDisplay() {
  const t = State.sim.timeLeft;
  const h = Math.floor(t/3600);
  const m = Math.floor((t%3600)/60);
  const s = t%60;
  const str = `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  const el = document.getElementById('sim-timer');
  el.textContent = str;
  el.className = 'sim-timer' + (t < 600 ? ' danger' : t < 1800 ? ' warning' : '');
}

function submitSimulator() {
  clearInterval(State.sim.timer);
  const timeUsed = 7200 - State.sim.timeLeft;
  const { questions, answers } = State.sim;

  // Score
  let correct = 0;
  const domainResults = {D1:{c:0,t:0},D2:{c:0,t:0},D3:{c:0,t:0},D4:{c:0,t:0},D5:{c:0,t:0}};
  const reviewData = [];

  questions.forEach((q, i) => {
    const sel = answers[i];
    const isCorrect = sel === q.correct;
    if (isCorrect) correct++;
    domainResults[q.domain].t++;
    if (isCorrect) domainResults[q.domain].c++;
    reviewData.push({ q, sel, isCorrect });
  });

  const scaledScore = Math.round((correct / questions.length) * 1000);
  const pct = Math.round((correct / questions.length) * 100);

  // Save
  State.simHistory.push({
    date: new Date().toISOString(),
    score: scaledScore,
    correct,
    total: questions.length,
    timeUsed,
    domainResults
  });
  updateDomainScores(questions.map((q,i) => ({
    domain: q.domain,
    isCorrect: answers[i] === q.correct
  })));
  save();

  document.getElementById('sim-active').style.display = 'none';
  document.getElementById('sim-results').style.display = 'block';

  // Score display
  document.getElementById('sim-score-number').textContent = scaledScore;
  const circle = document.getElementById('sim-score-circle');
  circle.style.borderColor = scaledScore >= 700 ? 'var(--green)' : scaledScore >= 600 ? 'var(--amber)' : 'var(--red)';

  const grades = [[900,'Expert Architect'], [800,'Proficient'], [700,'Passing'], [600,'Borderline'], [0,'Needs Work']];
  const grade = grades.find(g => scaledScore >= g[0]);
  document.getElementById('sim-grade').textContent = grade[1];
  document.getElementById('sim-grade').style.color = scaledScore >= 700 ? 'var(--green)' : scaledScore >= 600 ? 'var(--amber)' : 'var(--red)';

  const passed = scaledScore >= 700;
  document.getElementById('sim-pass-fail').innerHTML = `<span style="color:${passed?'var(--green)':'var(--red)'}; font-weight:600">${passed ? '✓ PASS' : '✗ NOT YET — Practice More'}</span> (${correct}/${questions.length} correct · ${pct}%)`;

  const tm = Math.floor(timeUsed/60);
  const ts = timeUsed%60;
  document.getElementById('sim-time-used').textContent = `Time used: ${tm}m ${ts}s`;

  // Domain breakdown
  const dNames = {D1:'Agentic Architecture',D2:'MCP',D3:'Claude Code',D4:'Production Reliability',D5:'Prompt Engineering'};
  document.getElementById('domain-breakdown').innerHTML = Object.entries(domainResults).map(([d,v]) => {
    const p = v.t > 0 ? Math.round((v.c/v.t)*100) : 0;
    return `
      <div class="db-item">
        <div class="db-domain">${d}</div>
        <div class="db-name">${dNames[d]}</div>
        <div class="db-score" style="color:${p>=70?'var(--green)':p>=50?'var(--amber)':'var(--red)'}">${p}%</div>
        <div class="db-bar"><div class="db-fill" style="width:${p}%;background:${p>=70?'var(--green)':p>=50?'var(--amber)':'var(--red)'}"></div></div>
        <div style="font-size:11px;color:var(--text-3);margin-top:4px">${v.c}/${v.t} correct</div>
      </div>
    `;
  }).join('');

  // Review button
  document.getElementById('sim-review-btn').addEventListener('click', () => {
    const reviewArea = document.getElementById('sim-review-area');
    reviewArea.style.display = reviewArea.style.display === 'none' ? 'block' : 'none';
    if (reviewArea.style.display === 'block') {
      document.getElementById('sim-review-list').innerHTML = reviewData.map((item, i) => {
        const { q, sel, isCorrect } = item;
        const selOpt = q.options.find(o => o.letter === sel);
        const correctOpt = q.options.find(o => o.letter === q.correct);
        return `
          <div class="review-item">
            <div class="review-q-header">
              <span class="review-q-num">Q${i+1}</span>
              <span class="domain-tag">${q.domain}</span>
              <span class="${isCorrect ? 'review-correct-badge' : 'review-wrong-badge'}">${isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
            </div>
            <div class="review-q-text">${q.question}</div>
            <div class="review-answer">Your answer: <strong style="color:${isCorrect?'var(--green)':'var(--red)'}">${sel||'Not answered'}: ${selOpt?.text||''}</strong></div>
            ${!isCorrect ? `<div class="review-answer">Correct: <strong style="color:var(--green)">${q.correct}: ${correctOpt?.text}</strong></div>` : ''}
            <div class="review-explanation">${q.explanation}</div>
          </div>
        `;
      }).join('');
    }
  });
}

function resetSimulator() {
  document.getElementById('sim-setup').style.display = 'block';
  document.getElementById('sim-active').style.display = 'none';
  document.getElementById('sim-results').style.display = 'none';
  document.getElementById('sim-review-area').style.display = 'none';
}

// ── PROGRESS ───────────────────────────────────────────
function renderProgress() {
  const dNames = {D1:'Agentic Architecture',D2:'Model Context Protocol',D3:'Claude Code',D4:'Production Reliability',D5:'Prompt Engineering'};

  // Domain mastery from quiz/sim history
  const domainData = {D1:{c:0,t:0},D2:{c:0,t:0},D3:{c:0,t:0},D4:{c:0,t:0},D5:{c:0,t:0}};
  State.quizHistory.forEach(h => {
    // aggregate from all quiz attempts
  });
  // Use simHistory for domain data
  State.simHistory.forEach(h => {
    if (h.domainResults) {
      Object.entries(h.domainResults).forEach(([d,v]) => {
        domainData[d].c += v.c;
        domainData[d].t += v.t;
      });
    }
  });

  document.getElementById('domain-mastery-chart').innerHTML = Object.entries(domainData).map(([d,v]) => {
    const pct = v.t > 0 ? Math.round((v.c/v.t)*100) : 0;
    return `
      <div class="domain-mastery-item">
        <span class="dmi-name">${d}: ${dNames[d]}</span>
        <div class="dmi-bar"><div class="dmi-fill" style="width:${pct}%"></div></div>
        <span class="dmi-score" style="color:${pct>=70?'var(--green)':pct>=50?'var(--amber)':'var(--red)'}">${pct}%</span>
      </div>
    `;
  }).join('');

  // Sim history
  const simHistEl = document.getElementById('sim-history');
  if (!State.simHistory.length) {
    simHistEl.innerHTML = '<div class="empty-state">No simulations taken yet. <br>Try the Exam Simulator!</div>';
  } else {
    simHistEl.innerHTML = [...State.simHistory].reverse().slice(0,10).map(h => {
      const d = new Date(h.date);
      const dateStr = d.toLocaleDateString();
      const pass = h.score >= 700;
      return `
        <div class="sim-history-item">
          <span class="shi-date">${dateStr}</span>
          <span class="shi-score" style="color:${pass?'var(--green)':'var(--red)'}">${h.score}</span>
          <span class="${pass?'shi-pass':'shi-fail'}">${pass?'PASS':'FAIL'}</span>
        </div>
      `;
    }).join('');
  }

  // Readiness
  const overallPct = State.simHistory.length
    ? Math.round(State.simHistory.reduce((a,h) => a + h.score, 0) / State.simHistory.length / 10)
    : 0;
  document.getElementById('readiness-assessment').innerHTML = `
    <p class="readiness-label">${overallPct >= 70 ? '🎯 Ready to book the exam!' : overallPct >= 50 ? '📈 Good progress — keep practicing' : '📚 Keep studying — more practice needed'}</p>
    <div class="readiness-bar">
      <div class="readiness-fill" style="width:${overallPct}%"></div>
    </div>
    <p style="font-size:12px;color:var(--text-2)">Average sim score: ${overallPct * 10}/1000 · Target: 700/1000 to pass</p>
  `;

  // Weak areas
  const weakAreas = Object.entries(domainData)
    .filter(([,v]) => v.t > 0)
    .map(([d,v]) => ({ d, pct: Math.round((v.c/v.t)*100), name: dNames[d] }))
    .sort((a,b) => a.pct - b.pct)
    .slice(0,3);

  if (!weakAreas.length) {
    document.getElementById('weak-areas').innerHTML = '<div class="empty-state">Take some quizzes or simulations to see your weak areas.</div>';
  } else {
    document.getElementById('weak-areas').innerHTML = weakAreas.map(w => `
      <div class="weak-area-item">
        <span class="wa-icon">⚠️</span>
        <div class="wa-text">
          <strong>${w.d}: ${w.name}</strong>
          <div style="font-size:12px;color:var(--text-2);margin-top:2px">Review ${['agentic loops and orchestration','MCP tools, resources, and prompts','Claude Code and CLAUDE.md','production patterns and reliability','prompt engineering and API'][parseInt(w.d[1])-1]}</div>
        </div>
        <span class="wa-score">${w.pct}%</span>
      </div>
    `).join('');
  }
}

// ── HELPERS ────────────────────────────────────────────
function updateDomainScores(answers) {
  const byDomain = {};
  answers.forEach(a => {
    if (!byDomain[a.domain]) byDomain[a.domain] = {c:0,t:0};
    byDomain[a.domain].t++;
    if (a.isCorrect) byDomain[a.domain].c++;
  });
  Object.entries(byDomain).forEach(([d,v]) => {
    if (d in State.domainScores) {
      // exponential moving average
      const newScore = Math.round((v.c/v.t)*100);
      State.domainScores[d] = Math.round(State.domainScores[d] * 0.6 + newScore * 0.4);
    }
  });
}

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

// ── INIT ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  navigateTo('dashboard');
});

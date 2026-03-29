# ⬡ CCA-F Study Portal
### Claude Certified Architect – Foundations

A complete, production-ready study portal for the **Claude Certified Architect – Foundations (CCA-F)** certification. Built as a single-page application — no build step, no dependencies to install for the core app.

---

## 🎯 What is the CCA-F Exam?

| Detail | Info |
|--------|------|
| **Format** | 60 scenario-based MCQ |
| **Duration** | 120 minutes (proctored) |
| **Passing Score** | ~700/1000 scaled score |
| **Cost** | $99 per attempt |
| **Domains** | 5 (see below) |
| **Register** | [anthropic.skilljar.com](https://anthropic.skilljar.com) |

### Exam Domains
| Domain | Topic |
|--------|-------|
| D1 | Agentic Architecture & Orchestration |
| D2 | Model Context Protocol (MCP) |
| D3 | Claude Code & Developer Workflows |
| D4 | Production Reliability & Quality |
| D5 | Prompt Engineering & API Mastery |

---

## 🚀 Getting Started

### Run instantly (no install required)
```bash
# Option 1: Python (built into macOS/Linux)
python3 -m http.server 3000
# Open http://localhost:3000

# Option 2: Node serve
npx serve . -p 3000
# Open http://localhost:3000
```

### With npm
```bash
npm install          # installs test dependencies only
npm run serve        # serve with Node
npm test             # run unit tests
npm run test:e2e     # run E2E tests (requires serve running)
```

---

## 📦 Project Structure

```
cca-f-study-portal/
├── index.html              # Main application (single HTML file)
├── src/
│   ├── styles.css          # Complete stylesheet (dark industrial theme)
│   ├── data.js             # All data: curriculum, resources, flashcards, questions
│   └── app.js              # Application logic: navigation, quiz, simulator, progress
├── tests/
│   ├── tests.js            # Unit & integration tests (7 suites, 60+ assertions)
│   ├── test-runner.html    # Browser-based test runner
│   ├── run-tests.js        # Node.js CLI test runner
│   └── e2e.spec.js         # Playwright E2E automation tests (50+ tests)
├── package.json
├── playwright.config.js
└── README.md
```

---

## 🧭 Portal Features

### 📊 Dashboard
- Exam overview (format, cost, passing score, domains)
- 12-week study plan
- Progress stats (modules complete, quizzes taken, best sim score)
- Domain mastery bars (updates from quiz/sim history)
- Quick-action shortcuts

### 📚 Curriculum (13 Official Courses)
All courses from [anthropic.skilljar.com](https://anthropic.skilljar.com) mapped to exam domains:
- Claude 101, AI Fluency Framework
- **Building with the Claude API** (8.1 hrs — flagship course)
- Intro & Advanced Model Context Protocol
- Claude Code in Action, Subagents, Agent Skills
- Claude with Amazon Bedrock / Google Vertex AI
- Mark individual modules as complete — progress is saved

### 🌐 Resources (25+ Curated Links)
Filtered by type: Official | Videos | Articles | Docs | Blogs
- Official Anthropic documentation & Skilljar courses
- Community exam prep guides (CertSafari 360 Qs, FlashGenius, Medium articles)
- MCP specification, API reference, prompt engineering guides

### 🃏 Flashcards (32 cards)
- Covers all 5 domains
- Click to flip, domain filter, shuffle
- Rate cards as Easy/OK/Hard (spaced-repetition tracking)

### ⚡ Practice Quiz
- Configure: domain + question count (5/10/20/30)
- Instant feedback with full explanation after each answer
- Score summary + domain breakdown + answer review on completion
- History saved for progress tracking

### 🎯 Exam Simulator
- Full 60-question proctored simulation
- 120-minute countdown timer (warning at 30m, danger at 10m)
- Question navigation map (answered/current/flagged indicators)
- Flag questions for review
- Submit early or let timer expire
- **Scaled 0–1000 score** with PASS/FAIL verdict (700 = pass)
- Domain breakdown with per-domain % and color coding
- Full answer review with explanations

### 📈 Progress
- Domain mastery chart (aggregated from all quiz + sim history)
- Simulation history (last 10 attempts with score + pass/fail)
- Readiness assessment with progress bar
- Weak area identification with study suggestions

---

## 🧪 Testing

### Unit Tests (7 suites, 60+ assertions)

```bash
# CLI (Node.js)
node tests/run-tests.js

# Browser
open tests/test-runner.html
```

**Test Suites:**
| Suite | Tests | Coverage |
|-------|-------|---------|
| Data Integrity | 15 | Schema validation, required fields, domain coverage |
| Scoring Logic | 9 | Score %, scaled scores, grade thresholds, EMA |
| Flashcard Logic | 6 | Filtering, navigation, wrap-around, shuffling |
| Exam Sampling | 4 | 60-question pool, domain filtering, count selection |
| Timer Logic | 5 | Format string, warning/danger thresholds, time used |
| Storage Logic | 5 | Set operations, JSON serialization, entry structure |
| Content Accuracy | 10 | Exam facts, official URLs, domain coverage |

### E2E Tests (Playwright, 50+ tests)

```bash
npm install
npm run test:e2e          # headless
npm run test:e2e:ui       # visual UI mode
npm run test:e2e:report   # view HTML report
```

**E2E Coverage:**
- Navigation (all 7 pages)
- Dashboard (stats, domain list, study plan, quick actions)
- Curriculum (13 cards, external links, complete toggle)
- Resources (filter buttons, type filtering)
- Flashcards (flip, navigation, domain filter, shuffle, ratings)
- Practice Quiz (start, answer, feedback, completion, results)
- Exam Simulator (start, timer, Q-map, answer selection, submit, results)
- Progress (all sections visible)
- Accessibility (title, keyboard navigation)

---

## 📖 12-Week Study Plan

| Weeks | Focus | Material |
|-------|-------|---------|
| 1–2 | Foundations | Claude 101, AI Fluency, Claude Cowork |
| 3–5 | API Deep Dive | Building with Claude API (8.1hr), Messages API, Tool use |
| 6–7 | MCP Mastery | Intro MCP + Advanced MCP |
| 8–9 | Claude Code | Claude Code in Action, Subagents, Agent Skills |
| 10–11 | Practice Mode | All 30 practice questions, 3+ full simulations |
| 12 | Anti-Patterns | Edge cases, exam scenarios, final sim attempts |

---

## 🔑 Key Exam Topics

**D1 — Agentic Architecture**
- `stop_reason` based loop control (`tool_use` vs `end_turn`)
- Hub-and-spoke multi-agent patterns
- Explicit context passing (no shared memory)
- "Lost in the middle" mitigation
- Coordinator-subagent decomposition

**D2 — Model Context Protocol**
- Three primitives: Tools, Resources, Prompts
- Tool description quality (the most critical element)
- Transport mechanisms: stdio (local) vs SSE/HTTP (remote)
- MCP Sampling for server-side model calls

**D3 — Claude Code**
- CLAUDE.md as "tech lead" — hierarchy and override rules
- Hooks for lifecycle enforcement (pre/post tool)
- CI/CD integration via `-p` flag and SDK
- Subagents for context management

**D4 — Production Reliability**
- JSON schema validation + retry loops (programmatic > prompt-based)
- Independent review instances (vs. self-review)
- Batch API for high-throughput (50% cost reduction)
- Prompt caching (5-min TTL, ~10% cached token cost)

**D5 — Prompt Engineering**
- Layered format enforcement: system prompt + few-shot + validation
- Prefill for guaranteed output format
- Chain-of-thought with XML tags
- Extended thinking: cost/latency trade-offs

---

## 💾 Data Persistence

All progress is stored in `localStorage`:
- `cca_completed_modules` — set of completed course IDs
- `cca_domain_scores` — EMA of domain accuracy
- `cca_quiz_history` — array of quiz session results
- `cca_sim_history` — array of simulation results with domain breakdown
- `cca_fc_ratings` — flashcard easy/ok/hard ratings

To reset progress: Open DevTools → Application → Local Storage → Clear All

---

## 🏗 Architecture

Single-page application (no framework, no build tool):
- `data.js` — pure data module (curriculum, resources, flashcards, questions)
- `app.js` — state management + render functions + event handlers
- `styles.css` — CSS custom properties, responsive grid, animations
- All state in `localStorage` — works offline after first load

---

## 📜 License

MIT — free to use, fork, and extend for your own exam preparation.

---

*Good luck on your CCA-F exam! Target 700+/1000 on the simulator before booking.* 🎯

// ═══════════════════════════════════════════════════════
//  CCA-F Study Portal — Data
//  Contains: Curriculum, Resources, Flashcards, Questions
// ═══════════════════════════════════════════════════════

const CURRICULUM = [
  {
    id: "C01", num: "01",
    title: "Claude 101",
    desc: "Learn how to use Claude for everyday work tasks, understand core features, and explore resources for more advanced learning.",
    url: "https://anthropic.skilljar.com/claude-101",
    duration: "Self-paced",
    domains: ["D5"],
    level: "Beginner",
    priority: "Week 1-2"
  },
  {
    id: "C02", num: "02",
    title: "AI Fluency: Framework & Foundations",
    desc: "Learn to collaborate with AI systems effectively, efficiently, ethically, and safely. 4D Framework: Delegation, Description, Discernment, Diligence.",
    url: "https://anthropic.skilljar.com/ai-fluency-framework-foundations",
    duration: "Self-paced",
    domains: ["D5"],
    level: "Beginner",
    priority: "Week 1-2"
  },
  {
    id: "C03", num: "03",
    title: "Building with the Claude API",
    desc: "Flagship course (8.1 hrs): covers full spectrum from basic Messages API to advanced agentic architectures, RAG pipelines, tool use, structured output, and context management.",
    url: "https://anthropic.skilljar.com/claude-with-the-anthropic-api",
    duration: "8.1 hours",
    domains: ["D1","D4","D5"],
    level: "Advanced",
    priority: "Week 3-5"
  },
  {
    id: "C04", num: "04",
    title: "Introduction to Model Context Protocol",
    desc: "Learn to build MCP servers and clients from scratch using Python. Master tools, resources, and prompts — the three core MCP primitives.",
    url: "https://anthropic.skilljar.com/introduction-to-model-context-protocol",
    duration: "Self-paced",
    domains: ["D2"],
    level: "Intermediate",
    priority: "Week 6-7"
  },
  {
    id: "C05", num: "05",
    title: "Model Context Protocol: Advanced Topics",
    desc: "Discover advanced MCP implementation patterns: sampling, notifications, file system access, and transport mechanisms for production servers.",
    url: "https://anthropic.skilljar.com/model-context-protocol-advanced-topics",
    duration: "Self-paced",
    domains: ["D2"],
    level: "Advanced",
    priority: "Week 6-7"
  },
  {
    id: "C06", num: "06",
    title: "Claude Code in Action",
    desc: "Integrate Claude Code into your development workflow. Context management, hooks, MCP server integration, GitHub integration, and the Claude Code SDK.",
    url: "https://anthropic.skilljar.com/claude-code-in-action",
    duration: "Self-paced",
    domains: ["D3"],
    level: "Intermediate",
    priority: "Week 8-9"
  },
  {
    id: "C07", num: "07",
    title: "Introduction to Subagents",
    desc: "Learn how to use and create sub-agents in Claude Code to manage context, delegate tasks, and build specialized workflows.",
    url: "https://anthropic.skilljar.com/introduction-to-subagents",
    duration: "Self-paced",
    domains: ["D1","D3"],
    level: "Advanced",
    priority: "Week 8-9"
  },
  {
    id: "C08", num: "08",
    title: "Introduction to Agent Skills",
    desc: "Build, configure, and share Skills in Claude Code — reusable markdown instructions Claude applies automatically. From first Skill to team distribution.",
    url: "https://anthropic.skilljar.com/introduction-to-agent-skills",
    duration: "Self-paced",
    domains: ["D3"],
    level: "Intermediate",
    priority: "Week 8-9"
  },
  {
    id: "C09", num: "09",
    title: "Claude with Amazon Bedrock",
    desc: "First-of-its-kind training for working with Anthropic models on AWS Bedrock — enterprise deployment, security, and integration patterns.",
    url: "https://anthropic.skilljar.com/claude-in-amazon-bedrock",
    duration: "Self-paced",
    domains: ["D4"],
    level: "Intermediate",
    priority: "Supplemental"
  },
  {
    id: "C10", num: "10",
    title: "Claude with Google Cloud Vertex AI",
    desc: "Full spectrum coverage of working with Anthropic models through Google Cloud Vertex AI — deployment, scaling, and enterprise patterns.",
    url: "https://anthropic.skilljar.com/claude-with-google-vertex",
    duration: "Self-paced",
    domains: ["D4"],
    level: "Intermediate",
    priority: "Supplemental"
  },
  {
    id: "C11", num: "11",
    title: "Introduction to Claude Cowork",
    desc: "Learn to work alongside Claude on real files and projects. Cowork task loop, plugins, skills, file workflows, and multi-step orchestration.",
    url: "https://anthropic.skilljar.com/introduction-to-claude-cowork",
    duration: "Self-paced",
    domains: ["D3"],
    level: "Beginner",
    priority: "Week 1-2"
  },
  {
    id: "C12", num: "12",
    title: "Anthropic Docs: Prompt Engineering",
    desc: "Official Anthropic documentation on prompt engineering — system prompts, few-shot examples, chain-of-thought, XML tags, and structured output.",
    url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
    duration: "Reference",
    domains: ["D5"],
    level: "All Levels",
    priority: "Ongoing"
  },
  {
    id: "C13", num: "13",
    title: "Anthropic Docs: Claude API Reference",
    desc: "Complete API reference — Messages API, models, tool use, vision, streaming, error codes, rate limits, and all request/response parameters.",
    url: "https://docs.anthropic.com/en/api/getting-started",
    duration: "Reference",
    domains: ["D5","D4"],
    level: "All Levels",
    priority: "Ongoing"
  }
];

const RESOURCES = [
  // Official
  { id:"R01", type:"official", title:"Anthropic Academy (Skilljar)", desc:"Official Anthropic learning platform with all certification-aligned courses.", url:"https://anthropic.skilljar.com/", domain:"All", source:"Anthropic" },
  { id:"R02", type:"official", title:"Anthropic Docs — Build with Claude", desc:"Complete documentation: API reference, model guides, prompt engineering, safety best practices.", url:"https://docs.anthropic.com/", domain:"D5", source:"Anthropic" },
  { id:"R03", type:"official", title:"Claude API Changelog & Model Releases", desc:"Track the latest Claude model updates, API changes, and new capabilities.", url:"https://docs.anthropic.com/en/release-notes/api", domain:"D5", source:"Anthropic" },
  { id:"R04", type:"official", title:"Model Context Protocol Specification", desc:"Official MCP specification and developer documentation for building tools, resources, and prompts.", url:"https://modelcontextprotocol.io/", domain:"D2", source:"Anthropic/MCP" },
  { id:"R05", type:"official", title:"Claude Partner Network — CCA Certification", desc:"Official certification program home. Registration, exam details, and partner access for CCA-F.", url:"https://anthropic.skilljar.com/", domain:"All", source:"Anthropic" },
  // Videos
  { id:"V01", type:"video", title:"CCA-F Guide: Exam Structure & Domains", desc:"FlashGenius video covering exam structure, domains, costs, agentic loops, hub-and-spoke, MCP, Claude Code, prompt caching and batch APIs.", url:"https://flashgenius.net/blog-article/a-guide-to-the-claude-certified-architect-foundations-certification", domain:"All", source:"FlashGenius" },
  { id:"V02", type:"video", title:"Building with Claude API – Full Walkthrough", desc:"In-depth walkthrough of Messages API, tool use, streaming, and enterprise patterns from Anthropic's official 8.1-hour course.", url:"https://anthropic.skilljar.com/claude-with-the-anthropic-api", domain:"D5", source:"Anthropic Skilljar" },
  { id:"V03", type:"video", title:"MCP Deep Dive — Tools, Resources, Prompts", desc:"Step-by-step implementation of MCP servers and clients in Python, covering all three core primitives.", url:"https://anthropic.skilljar.com/introduction-to-model-context-protocol", domain:"D2", source:"Anthropic Skilljar" },
  { id:"V04", type:"video", title:"Claude Code in Action — Full Course", desc:"Claude Code workflows, CLAUDE.md as tech lead, hooks, CI/CD integration, and the Best-of-N pattern.", url:"https://anthropic.skilljar.com/claude-code-in-action", domain:"D3", source:"Anthropic Skilljar" },
  { id:"V05", type:"video", title:"Agentic AI Architecture Patterns", desc:"25 curated community videos on Claude Code, Skills, CoWork, and enterprise automation workflows.", url:"https://claudecertifications.com/", domain:"D1", source:"Claude Certifications" },
  // Articles
  { id:"A01", type:"article", title:"How to Become a Claude Certified Architect (Step-by-Step)", desc:"Complete step-by-step guide: required skills, Anthropic courses, exam details, and preparation path for CCA-F.", url:"https://www.lowcode.agency/blog/how-to-become-claude-certified-architect", domain:"All", source:"LowCode Agency" },
  { id:"A02", type:"article", title:"CCA-F Preparation Guide — Medium", desc:"Detailed exam prep from a practitioner who passed: scenario format, domain cheatsheet, 5 domains, mental models, and key anti-patterns.", url:"https://dynamicbalaji.medium.com/claude-certified-architect-foundations-certification-preparation-guide-c70546b51f51", domain:"All", source:"Medium" },
  { id:"A03", type:"article", title:"Inside Anthropic's CCA Program — DEV Community", desc:"What the exam tests, exam structure details, and the community-confirmed focus areas: fallback loops, Batch API, JSON schemas, MCP orchestration.", url:"https://dev.to/mcrolly/inside-anthropics-claude-certified-architect-program-what-it-tests-and-who-should-pursue-it-1dk6", domain:"All", source:"DEV.to" },
  { id:"A04", type:"article", title:"Everything Anthropic Teaches Claude Certified Architects", desc:"Full production guide: agentic loops, multi-agent orchestration, Agent SDK, Claude Code, structured extraction, MCP, and reliability patterns.", url:"https://linas.substack.com/p/claudearchitect", domain:"All", source:"Substack" },
  { id:"A05", type:"article", title:"The CCA Is Here — Unlike Any AI Cert Before", desc:"Why CCA-F matters, what it tests, who should take it, and the full 12-week study plan from the community.", url:"https://medium.com/@reliabledataengineering/the-claude-certified-architect-is-here-and-its-unlike-any-ai-certification-before-it-7abe0fe678d1", domain:"All", source:"Medium" },
  { id:"A06", type:"article", title:"Anthropic Launches CCA for $99 — AI Data Insider", desc:"Official announcement details: exam format, scenario contexts, partner network, access conditions, and early-access pricing.", url:"https://aidatainsider.com/news/anthropic-launches-claude-architect-certification-for-99-per-attempt/", domain:"All", source:"AI Data Insider" },
  // Docs
  { id:"D01", type:"docs", title:"Tool Use & Function Calling — Anthropic Docs", desc:"Complete guide to defining tools, handling tool_use stop_reason, implementing agentic loops, and best practices for tool design.", url:"https://docs.anthropic.com/en/docs/build-with-claude/tool-use", domain:"D1,D5", source:"Anthropic Docs" },
  { id:"D02", type:"docs", title:"Multi-Agent Systems — Anthropic Docs", desc:"Orchestrating multi-agent workflows, coordinator-subagent patterns, task decomposition, session state, and workflow enforcement.", url:"https://docs.anthropic.com/en/docs/build-with-claude/agentic-systems", domain:"D1", source:"Anthropic Docs" },
  { id:"D03", type:"docs", title:"Context Windows & Token Management", desc:"Understanding context limits, prompt caching, managing long contexts, the 'lost in middle' effect, and optimization strategies.", url:"https://docs.anthropic.com/en/docs/build-with-claude/context-windows", domain:"D4,D5", source:"Anthropic Docs" },
  { id:"D04", type:"docs", title:"Structured Output & JSON Schemas", desc:"Enforcing structured output with JSON schemas, retry loops for self-correction, validation patterns, and preventing hallucinations.", url:"https://docs.anthropic.com/en/docs/test-and-evaluate/strengthen-guardrails/validate-outputs", domain:"D4", source:"Anthropic Docs" },
  { id:"D05", type:"docs", title:"Claude Code Documentation", desc:"Complete Claude Code reference: CLAUDE.md hierarchy, permissions, hooks, MCP server integration, and CI/CD pipeline setup.", url:"https://docs.anthropic.com/en/docs/claude-code/overview", domain:"D3", source:"Anthropic Docs" },
  { id:"D06", type:"docs", title:"Batch API & Cost Optimization", desc:"Using the Batch API for high-throughput workloads, prompt caching strategies, and architectural patterns for reducing LLM costs at scale.", url:"https://docs.anthropic.com/en/docs/build-with-claude/batch-processing", domain:"D4", source:"Anthropic Docs" },
  // Blogs
  { id:"B01", type:"blog", title:"Claude Certifications — Free Study Guide & Practice Questions", desc:"Free study guides, 25 practice questions, 12-week study plan, domain breakdowns, and curated video library for CCA-F prep.", url:"https://claudecertifications.com/", domain:"All", source:"ClaudeCertifications.com" },
  { id:"B02", type:"blog", title:"CCA-F Practice Questions — CertSafari (360 Qs)", desc:"360 exam-style practice questions with explanations, randomly mixed across all domains. Closest to official exam format available.", url:"https://www.certsafari.com/anthropic/claude-certified-architect", domain:"All", source:"CertSafari" },
  { id:"B03", type:"blog", title:"How to Become a Claude Certified Architect — Data Studios", desc:"In-depth breakdown of official materials, exam scope, partner framework, and preparation strategy for CCA-F.", url:"https://www.datastudios.org/post/how-to-become-a-claude-certified-architect-current-access-path-partner-requirements-preparation", domain:"All", source:"Data Studios" }
];

const FLASHCARDS = [
  // D1 — Agentic Architecture
  { domain:"D1", q:"What is the correct way to determine when to terminate an agentic loop?", a:"Check stop_reason: continue if 'tool_use', terminate if 'end_turn'. Never parse natural language signals or set arbitrary iteration caps as the primary stopping mechanism." },
  { domain:"D1", q:"What is the hub-and-spoke multi-agent architecture pattern?", a:"A coordinator agent (hub) that orchestrates specialized subagents (spokes). Each subagent is purpose-built for a specific task domain, and all communication flows through the coordinator." },
  { domain:"D1", q:"In a multi-agent system, how is information passed between agents?", a:"There is no shared memory or automatic history propagation. Every piece of information a subagent needs must be explicitly passed in its prompt. Pass findings directly in the context." },
  { domain:"D1", q:"What is the 'lost in the middle' effect and how do you design around it?", a:"Models reliably process content at the start and end of context but miss content in the middle. Fix: place key summaries at the top, use explicit section headers, trim verbose tool outputs before accumulation." },
  { domain:"D1", q:"What distinguishes model-driven decision making from pre-configured decision trees?", a:"Model-driven: Claude reasons about which tool to call next based on context. Pre-configured: a fixed sequence or rule-based flow determines tool calls. The exam tests when each is appropriate." },
  { domain:"D1", q:"What is task decomposition in a coordinator-subagent pattern?", a:"Breaking a complex task into discrete, independently executable subtasks, each handled by a specialized subagent. The coordinator synthesizes results and manages workflow state." },
  { domain:"D1", q:"What is the 'Best of N' pattern in agentic systems?", a:"Generating N independent responses/solutions in parallel and selecting the optimal one. Used when quality variance is high and cost of retrying is lower than cost of a bad output." },
  { domain:"D1", q:"How should you handle agentic loop control flow when tool execution fails?", a:"Append the error message as a tool result to conversation history, allowing Claude to reason about the failure and decide the next action — retry, fallback, or escalate to user." },
  // D2 — MCP
  { domain:"D2", q:"What are the three core primitives of the Model Context Protocol?", a:"Tools (executable functions Claude can call), Resources (data Claude can read), and Prompts (reusable templates). All three connect Claude to external systems and data." },
  { domain:"D2", q:"What is the most critical part of a tool definition in MCP?", a:"The description field. Not the function name. Descriptions must include input formats, example queries, edge cases, and explicit boundaries between similar tools — Claude uses descriptions to decide which tool to call." },
  { domain:"D2", q:"What happens when two MCP tools have minimal, overlapping descriptions?", a:"Claude guesses which tool to use, leading to incorrect tool selection. Fix by writing rich descriptions with input formats, examples, edge cases, and explicit boundaries between similar tools." },
  { domain:"D2", q:"What are the two main transport mechanisms for MCP servers?", a:"stdio (standard input/output — for local processes) and SSE/HTTP (Server-Sent Events — for remote servers over the network). The choice affects deployment architecture." },
  { domain:"D2", q:"What is MCP 'sampling' and when is it used?", a:"Sampling allows an MCP server to request LLM completions from the host (Claude). Used for server-side intelligence without requiring the server to have direct API access." },
  { domain:"D2", q:"What is proper MCP tool boundary design?", a:"Tools should have single, clearly defined responsibilities. Overlapping tools confuse the model. Each tool's description should make it unambiguous when to use that tool vs. any other tool." },
  { domain:"D2", q:"How do MCP Resources differ from MCP Tools?", a:"Resources expose data (read access — files, database records, API responses) that Claude can read. Tools expose functions (write/execute access) that Claude can invoke. Resources are read-only." },
  // D3 — Claude Code
  { domain:"D3", q:"What is CLAUDE.md and what role does it play?", a:"A persistent markdown file that acts as the project's 'tech lead'. It defines architectural rules, naming conventions, coding standards, and workflow instructions that Claude follows throughout development." },
  { domain:"D3", q:"What is the CLAUDE.md hierarchy?", a:"Global (~/.claude/CLAUDE.md) applies across all projects. Project-level (./CLAUDE.md) applies to the current repo. Subdirectory-level overrides parent scope. More specific always wins." },
  { domain:"D3", q:"What are Claude Code hooks and when do you use them?", a:"Hooks are scripts triggered at specific points in Claude Code's lifecycle (pre-tool, post-tool, etc.). Used for enforcing policies, logging, validation, and automating repetitive actions around tool calls." },
  { domain:"D3", q:"How does Claude Code integrate with CI/CD pipelines?", a:"Via the Claude Code SDK or CLI in non-interactive mode. Common patterns: automated code review, PR description generation, test writing, security scanning, and documentation updates triggered by pipeline events." },
  { domain:"D3", q:"What is the purpose of subagents in Claude Code?", a:"Managing context by delegating subtasks to specialized agents that operate with fresh context. Prevents main conversation context from bloating, and enables parallel specialized workflows." },
  { domain:"D3", q:"How does Agent Skills differ from CLAUDE.md instructions?", a:"Agent Skills are discrete, reusable markdown files for specific task types (e.g., 'deploy-skill.md'). CLAUDE.md defines global project context. Skills are modular and shareable across teams; CLAUDE.md is project-wide config." },
  // D4 — Production Reliability
  { domain:"D4", q:"What is the self-evaluation (self-correction) pattern for reliable structured output?", a:"JSON schemas define expected output format. Claude generates output, a validation step checks it, and on failure the error log is fed back to Claude for regeneration — a retry loop without human intervention." },
  { domain:"D4", q:"What is multi-instance review architecture and why is it more effective?", a:"Using a second independent Claude instance (without the generator's reasoning context) to review generated output. Independent instances catch subtle issues that self-review misses because self-review retains generation bias." },
  { domain:"D4", q:"How does prompt caching reduce cost in production systems?", a:"Prompt caching stores the KV cache for repeated prompt prefixes. Cached tokens are billed at ~10% of standard input token rate. Useful for large system prompts, reference docs, or conversation history reused across calls." },
  { domain:"D4", q:"When should you use the Batch API vs. the standard Messages API?", a:"Batch API: high-throughput, non-real-time workloads (processing 1000s of documents). 50% cost reduction, 24hr processing window. Standard: real-time, interactive use cases requiring immediate responses." },
  { domain:"D4", q:"What is the fallback loop design pattern?", a:"A primary model call → validation → if failure: retry with clarification → if repeated failure: fallback to a simpler model or safe default response. Prevents cascading failures in production." },
  { domain:"D4", q:"What is the multi-pass review architecture for code review?", a:"Split large reviews into per-file local analysis passes (catching local issues) plus separate cross-file integration passes (catching data flow issues across files). Prevents attention dilution from large contexts." },
  { domain:"D4", q:"What does stop_reason 'max_tokens' indicate and how should you handle it?", a:"The model hit the max_tokens limit before completing. Handle by: detecting this stop_reason, continuing with a new request appending the truncated response, or increasing max_tokens if budget allows." },
  // D5 — Prompt Engineering & API
  { domain:"D5", q:"What are the four main stop_reason values in the Claude API?", a:"'end_turn' (natural completion), 'tool_use' (model wants to call a tool), 'max_tokens' (token limit hit), 'stop_sequence' (custom stop sequence matched). Each requires different handling logic." },
  { domain:"D5", q:"What is the correct structure for a system prompt in production?", a:"Role/persona definition → Task context and constraints → Output format requirements → Examples (few-shot) → Edge case handling instructions. System prompts are billed as input tokens on every call." },
  { domain:"D5", q:"How do XML tags improve prompt structure?", a:"XML tags (e.g., <document>, <example>, <instructions>) create unambiguous structure Claude can reference. They prevent content-prompt boundary confusion and are explicitly recommended in Anthropic's prompt engineering guide." },
  { domain:"D5", q:"What is the difference between programmatic enforcement and prompt-based enforcement?", a:"Programmatic: output validation via JSON schema, regex, or code checks — reliable and consistent. Prompt-based: instructing Claude to follow constraints in natural language — unreliable for critical constraints. Critical safety/format constraints must be programmatic." },
  { domain:"D5", q:"What is few-shot prompting and when should you use it?", a:"Providing examples of input-output pairs in the prompt to demonstrate the desired behavior. Use when: output format is complex, task is ambiguous, zero-shot is inconsistent, or you need specific style/tone." },
  { domain:"D5", q:"What is extended thinking mode in Claude and when is it valuable?", a:"Extended thinking gives Claude additional compute for complex reasoning before responding. Valuable for: complex math, multi-step logic, difficult coding problems. Increases cost and latency — use selectively." },
  { domain:"D5", q:"How does the Messages API conversation history work?", a:"Alternating user/assistant message array. Each call requires full history to be passed — there's no server-side memory. Tool use adds tool_result blocks to history. Context window limits require history truncation strategies." },
  { domain:"D5", q:"What is the recommended approach for handling hallucinations in structured extraction?", a:"Use JSON schema enforcement + retry loops. Include a confidence field in schema. Cross-validate extracted fields. For high-stakes data: use independent second-pass verification with a fresh Claude instance." }
];

const QUESTIONS = [
  // ── DOMAIN 1: AGENTIC ARCHITECTURE ──
  {
    id: "Q001", domain: "D1",
    scenario: "You are building a customer support automation agent that handles returns, billing disputes, and account issues. The agent interacts with backend services through tools (order lookup, refund processing, account management).",
    question: "Which stop_reason value should your agentic loop check to determine if it should continue executing and call another tool?",
    options: [
      { letter:"A", text:"Check if the response content contains the phrase 'I need to look up'" },
      { letter:"B", text:"Check stop_reason === 'tool_use' to continue, stop_reason === 'end_turn' to terminate" },
      { letter:"C", text:"Set a maximum iteration counter (e.g., 10 steps) as the primary stopping mechanism" },
      { letter:"D", text:"Check if the assistant message array has more than zero items" }
    ],
    correct: "B",
    explanation: "The correct pattern is checking stop_reason. 'tool_use' means Claude wants to call a tool — continue the loop. 'end_turn' means Claude is done — terminate. Parsing natural language ('I need to look up') is fragile. Arbitrary iteration caps as primary mechanism is an anti-pattern. Never use message count as termination signal."
  },
  {
    id: "Q002", domain: "D1",
    scenario: "You are designing a multi-agent research system with a coordinator agent that delegates to specialized agents: a web search agent, a document analysis agent, and a synthesis agent.",
    question: "The synthesis agent needs the web search agent's findings. How should the coordinator pass this information?",
    options: [
      { letter:"A", text:"Configure a shared memory store that all agents read from and write to automatically" },
      { letter:"B", text:"Set up a message queue between agents so each subscribes to the other's output" },
      { letter:"C", text:"Explicitly include the web search agent's findings in the synthesis agent's prompt context" },
      { letter:"D", text:"Use the same Claude session for all agents so history is automatically available" }
    ],
    correct: "C",
    explanation: "In multi-agent systems, there is no shared memory or automatic history propagation. Every piece of information a subagent needs must be explicitly passed in its prompt. Shared memory stores introduce coupling and race conditions. Same session sharing violates subagent isolation and causes context pollution. Message queues require the agents to poll, not receive."
  },
  {
    id: "Q003", domain: "D1",
    scenario: "Your agentic document analysis pipeline processes 200-page reports. Users report that key findings in the middle of documents are being missed despite appearing in the context window.",
    question: "What architectural change best addresses the 'lost in the middle' effect?",
    options: [
      { letter:"A", text:"Increase max_tokens to ensure the model processes more content" },
      { letter:"B", text:"Place key summaries at the top of aggregated inputs and use explicit section headers; trim verbose tool outputs" },
      { letter:"C", text:"Reduce document size by summarizing every paragraph before passing to the model" },
      { letter:"D", text:"Use extended thinking mode to improve middle-of-context retrieval" }
    ],
    correct: "B",
    explanation: "The 'lost in the middle' effect is a known architectural constraint: models reliably process content at the beginning and end of long contexts, but miss findings in the middle. The fix is placement strategy — key summaries at top, explicit section headers, and trimming verbose tool outputs before they accumulate. Extended thinking doesn't overcome this structural effect. Increasing max_tokens doesn't help if the content is already in context."
  },
  {
    id: "Q004", domain: "D1",
    scenario: "You are architecting an enterprise automation system where Claude must decide between 5 different backend tools based on complex business rules and ambiguous user intent.",
    question: "Which architecture best supports reliable tool selection when multiple tools have overlapping use cases?",
    options: [
      { letter:"A", text:"Use pre-configured decision trees that map keywords to tools before Claude sees the request" },
      { letter:"B", text:"Give Claude all 5 tools with minimal descriptions and let it reason freely" },
      { letter:"C", text:"Write rich tool descriptions with input formats, example queries, edge cases, and explicit boundaries between similar tools" },
      { letter:"D", text:"Reduce to 2 tools maximum — Claude cannot reliably choose among more than 2 options" }
    ],
    correct: "C",
    explanation: "The most critical element for reliable tool selection is the description field. Descriptions must include input formats, example queries, edge cases, and explicit boundaries between similar tools. With minimal/overlapping descriptions, Claude guesses — leading to tool misselection. Pre-configured keyword decision trees work for simple cases but fail with ambiguous intent. Claude can handle 5+ tools with well-written descriptions."
  },
  // ── DOMAIN 2: MCP ──
  {
    id: "Q005", domain: "D2",
    scenario: "You are building an MCP server that exposes your company's internal knowledge base to Claude. The server has 3 tools: search_kb, get_document, and get_related_articles — all returning text content.",
    question: "A user reports that Claude keeps calling get_document when it should use search_kb. What is the most likely root cause?",
    options: [
      { letter:"A", text:"The MCP server transport mechanism (stdio vs SSE) is causing tool confusion" },
      { letter:"B", text:"The tool descriptions are minimal and don't clearly differentiate when to use each tool" },
      { letter:"C", text:"Claude cannot distinguish between tools that return the same data type" },
      { letter:"D", text:"The tools need to be renamed to follow a strict MCP naming convention" }
    ],
    correct: "B",
    explanation: "When two tools have minimal, overlapping descriptions, Claude guesses. The fix is writing descriptions that include input formats, example queries, edge cases, and explicit boundaries between similar tools. 'search_kb' and 'get_document' serve different intents (search by query vs. fetch by ID) but Claude won't know that unless the description makes it explicit. Transport mechanism and naming conventions don't affect tool selection logic."
  },
  {
    id: "Q006", domain: "D2",
    scenario: "Your team is building an MCP server that needs to allow Claude to read files from a local directory, execute shell commands, and store results to a database.",
    question: "Based on MCP's core primitives, how should you structure these capabilities?",
    options: [
      { letter:"A", text:"Implement everything as Tools — file reading, command execution, and database writes are all actions" },
      { letter:"B", text:"File reading → Resources, command execution → Tools, database writes → Tools" },
      { letter:"C", text:"File reading → Prompts, command execution → Resources, database writes → Tools" },
      { letter:"D", text:"Use a single unified Tool with a 'type' parameter to differentiate between file, command, and database operations" }
    ],
    correct: "B",
    explanation: "MCP's three primitives have distinct roles: Resources expose data Claude can read (read-only access — like files). Tools expose functions Claude can invoke (execute/write operations — like shell commands and database writes). Prompts are reusable templates. File reading maps to Resources (read-only data access). Command execution and database writes map to Tools (executable operations with side effects)."
  },
  {
    id: "Q007", domain: "D2",
    scenario: "You're deploying an MCP server that connects Claude to a remote data warehouse. The server must be accessible to multiple Claude instances across different machines in your organization.",
    question: "Which transport mechanism is most appropriate for this deployment?",
    options: [
      { letter:"A", text:"stdio — standard input/output, best for all production deployments" },
      { letter:"B", text:"SSE/HTTP — Server-Sent Events over HTTP, designed for remote network-accessible servers" },
      { letter:"C", text:"WebSocket — provides bidirectional communication required for remote MCP servers" },
      { letter:"D", text:"gRPC — the MCP specification recommends gRPC for enterprise deployments" }
    ],
    correct: "B",
    explanation: "stdio is designed for local processes (same machine, same process group). SSE/HTTP is designed for remote servers accessible over the network — exactly the requirement for a shared data warehouse accessible to multiple machines. WebSocket and gRPC are not standard MCP transport mechanisms. The two standard transports are stdio (local) and SSE/HTTP (remote)."
  },
  // ── DOMAIN 3: CLAUDE CODE ──
  {
    id: "Q008", domain: "D3",
    scenario: "Your engineering team of 20 is onboarding Claude Code. You want to enforce consistent code style, testing requirements, and deployment procedures across all developers' Claude Code sessions.",
    question: "What is the most effective architectural approach to ensure all developers' Claude Code sessions respect the same standards?",
    options: [
      { letter:"A", text:"Have each developer add their preferences to their global ~/.claude/CLAUDE.md file" },
      { letter:"B", text:"Create a project-level CLAUDE.md in the repo root with architectural rules and conventions that all developers pull via git" },
      { letter:"C", text:"Send a system prompt before each Claude Code session with the team's standards" },
      { letter:"D", text:"Use Claude Code hooks to inject standards at runtime for each developer" }
    ],
    correct: "B",
    explanation: "A project-level CLAUDE.md in the repository root is the definitive way to share architectural rules across a team. It acts as the project's 'tech lead' — defining rules, naming conventions, testing requirements, and deployment procedures. Because it's in git, all developers automatically get the same standards when they pull. Global CLAUDE.md is personal/machine-specific. Ad-hoc system prompts are fragile. Hooks are for workflow automation, not persistent rules."
  },
  {
    id: "Q009", domain: "D3",
    scenario: "You want to integrate Claude Code into your CI/CD pipeline to automatically generate PR descriptions, run code review, and update documentation when a PR is merged.",
    question: "Which approach correctly enables non-interactive Claude Code usage in a CI/CD pipeline?",
    options: [
      { letter:"A", text:"Claude Code requires an interactive terminal session and cannot run in CI/CD pipelines" },
      { letter:"B", text:"Use the Claude Code CLI with -p flag for non-interactive (print) mode, or the Claude Code SDK for programmatic integration" },
      { letter:"C", text:"Call the Claude API directly — Claude Code CLI is only for local development, not CI/CD" },
      { letter:"D", text:"Use Claude Code's 'batch mode' flag which is specifically designed for CI/CD environments" }
    ],
    correct: "B",
    explanation: "Claude Code supports non-interactive operation via the -p (print/pipe) flag for CLI use and via the Claude Code SDK for programmatic integration. Both are designed for automation scenarios like CI/CD. Claude Code is not limited to interactive terminal sessions. Calling the API directly bypasses Claude Code's context management and CLAUDE.md integration. There is no dedicated 'batch mode' flag."
  },
  {
    id: "Q010", domain: "D3",
    scenario: "A developer reports that when Claude Code works on large multi-file refactoring tasks, it loses track of the original requirements by the end of the session due to context accumulation.",
    question: "What is the correct architectural solution to this context management problem?",
    options: [
      { letter:"A", text:"Increase the context window by upgrading to Claude Opus which has a larger context" },
      { letter:"B", text:"Use subagents — delegate discrete subtasks to specialized agents that operate with fresh context, preventing the main session from accumulating irrelevant history" },
      { letter:"C", text:"Use CLAUDE.md to store all intermediate results so the model can re-read them as needed" },
      { letter:"D", text:"Split the task across multiple independent git branches and merge manually" }
    ],
    correct: "B",
    explanation: "Subagents in Claude Code are specifically designed for context management. By delegating subtasks to specialized subagents that start with fresh context, you prevent the main conversation from accumulating irrelevant history and losing focus. Each subagent handles its domain cleanly. Larger context windows just delay the problem. CLAUDE.md is for persistent configuration, not intermediate results. Manual branch splitting doesn't solve the AI context problem."
  },
  // ── DOMAIN 4: PRODUCTION RELIABILITY ──
  {
    id: "Q011", domain: "D4",
    scenario: "Your production data extraction pipeline occasionally produces malformed JSON that breaks downstream systems. The system must self-recover without human intervention.",
    question: "Which architectural pattern best provides reliable structured output with self-recovery?",
    options: [
      { letter:"A", text:"Add 'always return valid JSON' to the system prompt — prompt-based enforcement is sufficient for critical constraints" },
      { letter:"B", text:"Validate output against a JSON schema; on failure, append the error message as context and retry — implement programmatic enforcement with a retry loop" },
      { letter:"C", text:"Use Claude's 'structured output mode' API parameter which guarantees valid JSON" },
      { letter:"D", text:"Pre-process all model output with a JSON repair library before using it downstream" }
    ],
    correct: "B",
    explanation: "The correct self-evaluation pattern: define JSON schema → validate output → on failure, feed error log back to Claude for regeneration. This is programmatic enforcement (reliable) not prompt-based enforcement (unreliable for critical constraints). There is no 'structured output mode' API parameter in Claude. JSON repair libraries are a band-aid that doesn't address the root cause and can corrupt data. Prompt-only enforcement fails unpredictably in production."
  },
  {
    id: "Q012", domain: "D4",
    scenario: "Your team processes 50,000 product descriptions nightly for a catalog enrichment pipeline. Each description takes ~500ms with the standard API. Cost and throughput are concerns.",
    question: "What is the most cost-effective architectural approach for this workload?",
    options: [
      { letter:"A", text:"Use the standard Messages API with maximum parallelism (100 concurrent requests)" },
      { letter:"B", text:"Use the Batch API — designed for high-throughput non-real-time workloads, 50% cost reduction with 24-hour processing window" },
      { letter:"C", text:"Use prompt caching for all 50,000 descriptions to reduce input token costs" },
      { letter:"D", text:"Compress each description before sending to reduce input token count and cost" }
    ],
    correct: "B",
    explanation: "The Batch API is specifically designed for high-throughput, non-real-time workloads. It provides 50% cost reduction with a 24-hour processing window. Nightly catalog processing is exactly this use case — it's not real-time, involves large volumes, and is cost-sensitive. Prompt caching is for repeated prompt prefixes (like shared system prompts), not unique per-item descriptions. Maximum parallelism with standard API doesn't reduce per-token cost and risks rate limiting."
  },
  {
    id: "Q013", domain: "D4",
    scenario: "You are building a code review system where Claude reviews pull requests. You notice that when Claude reviews its own generated code in the same session, it misses subtle logical errors that humans later catch.",
    question: "What architectural pattern best addresses this self-review limitation?",
    options: [
      { letter:"A", text:"Add more detailed review instructions to the system prompt to force Claude to be more critical" },
      { letter:"B", text:"Use extended thinking mode to give Claude more compute for the review step" },
      { letter:"C", text:"Use a second independent Claude instance (without the generator's reasoning context) to perform the review" },
      { letter:"D", text:"Implement a multi-pass review where the same Claude session reviews the code 3 times" }
    ],
    correct: "C",
    explanation: "Self-review limitation: a model retains reasoning context from generation, making it less likely to question its own decisions in the same session. The solution is independent review instances — a second Claude instance without the generator's reasoning context is more effective at catching subtle issues. Multiple passes in the same session still retain generation bias. Extended thinking doesn't overcome session-level reasoning retention. More detailed instructions don't address the fundamental context problem."
  },
  {
    id: "Q014", domain: "D4",
    scenario: "Your production agent uses prompt caching for a large 10,000-token system prompt. You're seeing higher-than-expected costs and cache misses on what should be cached content.",
    question: "What is the most likely cause of unexpected cache misses for a stable system prompt?",
    options: [
      { letter:"A", text:"The system prompt exceeds the maximum cacheable token limit of 8,192 tokens" },
      { letter:"B", text:"Dynamic content (timestamps, session IDs, or user-specific data) is being injected into the cacheable prefix, breaking cache consistency" },
      { letter:"C", text:"Prompt caching only works for assistant-turn content, not system prompts" },
      { letter:"D", text:"Cache TTL has expired — cached prompts expire after 5 minutes of inactivity" }
    ],
    correct: "B",
    explanation: "Prompt cache hits require identical token sequences. If dynamic content (timestamps, session IDs, user names) is injected anywhere in the cacheable prefix, the cache key changes and every request is a cache miss. The fix: keep the stable portion of the system prompt first and any dynamic content after the cache breakpoint. Prompt caching works for system prompts. Cache TTL is 5 minutes of inactivity (this is correct) but the question asks about 'stable system prompts' suggesting activity is happening."
  },
  // ── DOMAIN 5: PROMPT ENGINEERING ──
  {
    id: "Q015", domain: "D5",
    scenario: "You are building a customer-facing AI assistant that must always respond in structured JSON format with fields: intent, confidence, response, and follow_up_actions.",
    question: "What is the most reliable production architecture for enforcing this output format?",
    options: [
      { letter:"A", text:"Include 'You must always respond in JSON with these exact fields' in the system prompt" },
      { letter:"B", text:"Use few-shot examples in the prompt showing 3 example JSON responses" },
      { letter:"C", text:"Combine: system prompt with format specification + few-shot examples + programmatic JSON schema validation with retry loop on failure" },
      { letter:"D", text:"Post-process all responses with a JSON extraction regex to pull structured data from natural language" }
    ],
    correct: "C",
    explanation: "For critical production format requirements, layered enforcement is the architecture: (1) System prompt specifies the format, (2) Few-shot examples demonstrate the format, (3) Programmatic schema validation catches any deviations, (4) Retry loop with error feedback handles failures. Prompt-only enforcement (A, B) is unreliable for production. Regex extraction (D) fails on complex JSON and corrupts data. The exam consistently tests that critical constraints must be programmatic, not prompt-only."
  },
  {
    id: "Q016", domain: "D5",
    scenario: "You are optimizing a legal document analysis system. The system prompt is 8,000 tokens (legal framework, examples, instructions). Each user message averages 2,000 tokens.",
    question: "What is the optimal cost-optimization strategy for this high-volume production deployment?",
    options: [
      { letter:"A", text:"Reduce system prompt to under 1,000 tokens to minimize input costs" },
      { letter:"B", text:"Use prompt caching for the stable system prompt prefix — cached tokens are billed at ~10% of standard input token rate" },
      { letter:"C", text:"Switch to the Batch API so system prompt tokens are amortized across batch items" },
      { letter:"D", text:"Move all system prompt content into the first user message to reduce per-call overhead" }
    ],
    correct: "B",
    explanation: "Prompt caching is ideal here: an 8,000-token stable system prompt repeated across thousands of calls is exactly the use case. Cached input tokens are billed at approximately 10% of the standard rate. At scale, this produces ~90% cost reduction on the system prompt portion. Reducing the system prompt quality to save tokens degrades performance. Batch API is for non-real-time workloads — doesn't help if the system is real-time. Moving to user message changes the system prompt semantics."
  },
  {
    id: "Q017", domain: "D5",
    scenario: "A developer notices that their Claude-powered application returns inconsistent formats for the same query type. Sometimes Claude adds preamble ('Certainly! Here is...'), sometimes not. The downstream parser breaks on preamble.",
    question: "What is the correct architectural fix for this consistency issue?",
    options: [
      { letter:"A", text:"Add 'Never say Certainly or Here is' to the system prompt" },
      { letter:"B", text:"Use a regex post-processor to strip common preamble patterns" },
      { letter:"C", text:"Use prefill — begin the assistant turn in the API request with the opening character of the expected format (e.g., '{' for JSON) to force format compliance" },
      { letter:"D", text:"Use extended thinking mode to make Claude more deliberate about format" }
    ],
    correct: "C",
    explanation: "Prefill (pre-populating the assistant turn in the API messages array) is the architectural solution for format consistency. Starting with '{' forces Claude to continue a JSON response, eliminating preamble entirely. It's deterministic, not probabilistic. Blacklisting phrases in system prompts creates an arms race with natural language variation. Regex post-processors are fragile and miss edge cases. Extended thinking doesn't address output format consistency."
  },
  {
    id: "Q018", domain: "D5",
    scenario: "You are designing a complex multi-step reasoning system. Your initial tests show Claude occasionally skips reasoning steps and jumps to conclusions, producing incorrect results.",
    question: "Which prompt engineering technique most reliably improves step-by-step reasoning?",
    options: [
      { letter:"A", text:"Include 'think carefully before answering' in the system prompt" },
      { letter:"B", text:"Use chain-of-thought prompting: instruct Claude to reason through steps using <thinking> XML tags before providing the final answer in <answer> tags" },
      { letter:"C", text:"Break the single prompt into multiple sequential API calls, each handling one reasoning step" },
      { letter:"D", text:"Increase temperature to 0.9 to encourage more exploratory reasoning paths" }
    ],
    correct: "B",
    explanation: "Chain-of-thought with XML tags is the most reliable technique: instructing Claude to place its reasoning in <thinking> tags before the <answer> forces sequential step-by-step processing. The XML structure creates clear boundaries the model respects. 'Think carefully' is vague and inconsistently effective. Multiple API calls work but add latency and cost for simple reasoning chains. Higher temperature increases randomness, not reasoning quality — it would make results less reliable."
  },
  // More questions...
  {
    id: "Q019", domain: "D1",
    scenario: "You are building an enterprise automation agent that processes insurance claims. The agent must handle high-ambiguity requests and interact with 12 different backend services.",
    question: "What is the primary advantage of the coordinator-subagent pattern over a single monolithic agent for this use case?",
    options: [
      { letter:"A", text:"Single agents can't use more than 8 tools — the 12-service requirement forces multi-agent architecture" },
      { letter:"B", text:"Subagents enable task decomposition, specialized expertise, and independent context management — each subagent handles its domain without polluting shared context" },
      { letter:"C", text:"Multi-agent systems are always faster because subagents run in parallel by default" },
      { letter:"D", text:"The coordinator pattern is required by Anthropic's enterprise deployment guidelines for production systems" }
    ],
    correct: "B",
    explanation: "The coordinator-subagent advantage is task decomposition and clean context: each specialized subagent handles its domain (claims verification, fraud detection, payment processing) without cross-contaminating shared context. This improves accuracy, maintainability, and scaling. There's no hard limit of 8 tools for single agents. Parallelism is an architectural choice, not a default. There's no mandatory deployment guideline requiring multi-agent patterns."
  },
  {
    id: "Q020", domain: "D2",
    scenario: "Your MCP server needs to allow Claude to request LLM completions from within a tool response (server-side intelligence) without the server having direct Anthropic API access.",
    question: "Which MCP feature enables this capability?",
    options: [
      { letter:"A", text:"MCP Resources with 'generative' type allow server-side model calls" },
      { letter:"B", text:"MCP Sampling — allows the server to request LLM completions back through the client/host" },
      { letter:"C", text:"MCP Prompts can embed model calls within prompt templates" },
      { letter:"D", text:"MCP does not support server-initiated model calls — the client always initiates" }
    ],
    correct: "B",
    explanation: "MCP Sampling is specifically designed for this: it allows an MCP server to request LLM completions from the host (the Claude client) without needing its own API key or model access. The flow is: Server → sampling request → Host → model call → result → Server. This enables server-side intelligence while keeping API access centralized in the host. There is no 'generative' Resource type. Prompts are templates, not model call mechanisms."
  },
  {
    id: "Q021", domain: "D4",
    scenario: "Your production API receives 10,000 requests per day. You notice that 60% of requests share the same 6,000-token system prompt. Prompt caching is enabled. However, you receive an alert that cached token usage is unexpectedly low.",
    question: "Prompt caching requires the first N tokens to be identical across requests. What is the minimum cache TTL (time-to-live) for inactive prompts in the Claude API?",
    options: [
      { letter:"A", text:"1 minute" },
      { letter:"B", text:"5 minutes" },
      { letter:"C", text:"30 minutes" },
      { letter:"D", text:"24 hours" }
    ],
    correct: "B",
    explanation: "Prompt cache TTL is 5 minutes of inactivity. If more than 5 minutes pass without a request using the same cached prefix, the cache is invalidated and the next request must re-cache (charged at full write rate). For sustained production workloads with high traffic, this is usually sufficient. But for bursty or low-traffic systems, cache misses can be frequent. The solution is ensuring request volume keeps the cache warm."
  },
  {
    id: "Q022", domain: "D3",
    scenario: "A team member's Claude Code session is not following the coding standards defined in the project's CLAUDE.md. Investigation shows the developer has contradictory instructions in their global ~/.claude/CLAUDE.md.",
    question: "According to CLAUDE.md hierarchy rules, which instructions take precedence?",
    options: [
      { letter:"A", text:"Global ~/.claude/CLAUDE.md always takes precedence — personal settings override project settings" },
      { letter:"B", text:"Project-level ./CLAUDE.md takes precedence over global — more specific scope wins" },
      { letter:"C", text:"Both are applied equally — CLAUDE.md files are additive, not hierarchical" },
      { letter:"D", text:"The most recently modified CLAUDE.md file takes precedence" }
    ],
    correct: "B",
    explanation: "CLAUDE.md hierarchy: more specific scope always wins. Project-level (./CLAUDE.md) overrides global (~/.claude/CLAUDE.md). Subdirectory-level overrides project-level. This allows teams to enforce project standards that supersede individual developer preferences. The fix: ensure project CLAUDE.md explicitly states the required standards — they will override the developer's global settings for that project."
  },
  {
    id: "Q023", domain: "D5",
    scenario: "You are evaluating whether to use extended thinking mode for a financial calculation application. The calculations require multi-step reasoning with intermediate results.",
    question: "What is the primary trade-off of using extended thinking mode in production?",
    options: [
      { letter:"A", text:"Extended thinking reduces accuracy — the model is more likely to hallucinate with more compute time" },
      { letter:"B", text:"Extended thinking increases cost and latency significantly — use selectively for genuinely complex reasoning; it doesn't help simple tasks" },
      { letter:"C", text:"Extended thinking is limited to 32,000 thinking tokens maximum, which may be insufficient for complex calculations" },
      { letter:"D", text:"Extended thinking cannot be used with tool calls, limiting its utility in agentic systems" }
    ],
    correct: "B",
    explanation: "Extended thinking's primary production trade-off is cost and latency. It provides additional compute for genuine complex reasoning (multi-step math, intricate logic), but the cost is significant. For simple tasks, it provides no benefit while increasing both cost and response time. The production architecture principle: use extended thinking selectively, only where the reasoning complexity justifies the cost/latency trade-off — complex financial calculations qualify, routine queries do not."
  },
  {
    id: "Q024", domain: "D1",
    scenario: "Your multi-agent research pipeline occasionally enters infinite loops where agents keep calling each other without converging on a result. You need to add loop prevention without breaking legitimate multi-step workflows.",
    question: "What is the architecturally correct approach to prevent infinite loops in an agentic system?",
    options: [
      { letter:"A", text:"Set stop_reason to 'max_tokens' to force termination — the model will stop when it reaches the limit" },
      { letter:"B", text:"Implement a supervisor layer that tracks agent call graphs, detects cycles, and enforces maximum depth limits with graceful degradation" },
      { letter:"C", text:"Use arbitrary iteration caps (max 5 steps) as the primary loop prevention mechanism" },
      { letter:"D", text:"Configure each agent to check stop_reason === 'loop_detected' before making additional calls" }
    ],
    correct: "B",
    explanation: "Production loop prevention requires a supervisor architecture: track call graphs to detect cycles, enforce maximum depth limits (not arbitrary step caps), and degrade gracefully (return partial results rather than failing). Arbitrary iteration caps break legitimate long workflows. stop_reason 'loop_detected' doesn't exist as an API value. Relying on max_tokens as a termination mechanism is an anti-pattern — it produces truncated responses, not clean termination."
  },
  {
    id: "Q025", domain: "D2",
    scenario: "You are auditing an MCP implementation where Claude frequently selects the wrong tool despite there being clear semantic differences between the available tools. You review the server code and find all tool descriptions are 2-3 words long.",
    question: "You rewrite the tool descriptions. What elements are most critical to include?",
    options: [
      { letter:"A", text:"Technical implementation details: function signatures, return types, error codes" },
      { letter:"B", text:"Input formats, example queries that should trigger this tool, edge cases, and explicit statements of when NOT to use this tool (boundaries with similar tools)" },
      { letter:"C", text:"Security and access control requirements for each tool" },
      { letter:"D", text:"Performance characteristics: average response time and rate limits" }
    ],
    correct: "B",
    explanation: "For tool selection, the description is the only information Claude uses to choose. Critical elements: (1) What inputs the tool accepts and in what format, (2) Example queries that should trigger this tool, (3) Edge cases the tool handles, (4) Explicit statements of when NOT to use it vs. similar tools. Technical implementation details (return types, performance) don't help Claude decide when to call a tool. Security requirements don't affect selection logic."
  },
  {
    id: "Q026", domain: "D4",
    scenario: "A financial services client requires that their Claude-powered document extraction system achieve 99.5% format compliance in production. Current compliance is 94% using prompt-only enforcement.",
    question: "Which architectural change will most reliably achieve the 99.5% target?",
    options: [
      { letter:"A", text:"Improve the system prompt with more detailed format instructions and additional examples" },
      { letter:"B", text:"Implement a JSON schema validator with retry loop: validate output → on failure inject error into context → retry up to 3 times → escalate if still failing" },
      { letter:"C", text:"Switch from Claude Sonnet to Claude Opus for higher instruction-following accuracy" },
      { letter:"D", text:"Use a stricter temperature setting (0.0) to eliminate format variations" }
    ],
    correct: "B",
    explanation: "Going from 94% to 99.5% requires moving from probabilistic (prompt-based) to deterministic (programmatic) enforcement. The retry loop architecture: validate schema → on failure, append error to context → Claude self-corrects → retry. This transforms the 6% failure rate into a recovery opportunity. Each retry addresses the specific validation failure. 3 retries on a 6% failure rate achieves ~99.98% compliance mathematically. Better prompts improve the base rate marginally but cannot reach 99.5% reliably. Model switching and temperature changes have minimal impact on format compliance."
  },
  {
    id: "Q027", domain: "D5",
    scenario: "You are designing an API integration where Claude must call one of 3 different external services based on the user's request type. The selection logic is complex and context-dependent.",
    question: "What is the key difference between programmatic tool routing (pre-selected by your code) and model-driven tool selection (Claude decides)?",
    options: [
      { letter:"A", text:"Programmatic routing is always faster; model-driven selection is always more accurate" },
      { letter:"B", text:"Programmatic routing is deterministic for known patterns; model-driven selection handles ambiguous intent and novel scenarios Claude reasons through" },
      { letter:"C", text:"Programmatic routing requires the Batch API; model-driven selection uses the Messages API" },
      { letter:"D", text:"Model-driven selection is deprecated in favor of programmatic routing in production systems" }
    ],
    correct: "B",
    explanation: "The key architectural distinction: programmatic routing is deterministic for well-defined, pattern-matched cases (fast, predictable, auditable). Model-driven selection uses Claude's reasoning for ambiguous intent, novel inputs, and complex context-dependent decisions. Production architecture typically combines both: programmatic routing for high-confidence known patterns, model-driven for the ambiguous long tail. Neither is always superior — the choice depends on the predictability of the input space."
  },
  {
    id: "Q028", domain: "D3",
    scenario: "Your Claude Code implementation needs to automatically run linting and tests on every file Claude modifies, and block deployment if tests fail.",
    question: "What is the correct Claude Code mechanism for implementing this automatic pre/post-action enforcement?",
    options: [
      { letter:"A", text:"Add lint and test instructions to CLAUDE.md — Claude will automatically run them when modifying files" },
      { letter:"B", text:"Use Claude Code Hooks — scripts triggered at specific lifecycle points (pre-tool, post-tool) that can enforce policies and block actions on failure" },
      { letter:"C", text:"Implement a Claude subagent specifically for testing that runs after every file modification" },
      { letter:"D", text:"Use MCP tools to wrap lint and test commands so Claude calls them explicitly" }
    ],
    correct: "B",
    explanation: "Claude Code Hooks are the correct mechanism for automated lifecycle enforcement. Hooks are scripts that trigger at defined points (pre-tool: before Claude executes a tool, post-tool: after execution). A post-tool hook can run linting/tests automatically and return an error that blocks the next action. CLAUDE.md instructions ask Claude to run tests — not guaranteed. A testing subagent adds overhead and requires Claude to actively invoke it. MCP tools require Claude to choose to call them, which is not automatic enforcement."
  },
  {
    id: "Q029", domain: "D4",
    scenario: "Your system uses Claude to generate legal contract summaries. A compliance audit reveals that 2% of summaries contain factual errors where details from one section contaminate another section's summary.",
    question: "What architectural pattern best addresses cross-section contamination in long-document analysis?",
    options: [
      { letter:"A", text:"Increase max_tokens to give Claude more space for each section" },
      { letter:"B", text:"Implement multi-pass review: per-section local analysis passes + cross-section integration pass, to prevent attention dilution" },
      { letter:"C", text:"Use a stricter system prompt warning Claude not to mix sections" },
      { letter:"D", text:"Process each section in a completely isolated API call with no document context" }
    ],
    correct: "B",
    explanation: "Cross-section contamination is an attention/context management problem. Multi-pass review architecture: (1) Per-section local analysis passes — each section analyzed in focused isolation for local issues. (2) Cross-section integration pass — separate pass examining relationships between sections. This prevents attention dilution that occurs when large documents are processed in a single context. Isolated API calls (D) would miss cross-section relationships entirely, which are needed for accurate summaries. Prompt warnings don't address attention mechanics."
  },
  {
    id: "Q030", domain: "D1",
    scenario: "You are building a Claude-powered software engineering agent. The agent generates code and you want to verify it before applying changes. You decide to use a separate Claude instance for code review.",
    question: "What is the primary architectural reason for using an independent review instance rather than asking the same instance to review its own output?",
    options: [
      { letter:"A", text:"Two Claude instances have twice the compute power for more thorough review" },
      { letter:"B", text:"A model retains reasoning context from generation, making it less likely to catch issues it already considered and dismissed during generation" },
      { letter:"C", text:"Anthropic's usage policy requires independent review for code generation in enterprise systems" },
      { letter:"D", text:"Independent instances can run review in parallel, reducing total latency" }
    ],
    correct: "B",
    explanation: "Self-review limitation is architectural: when Claude reviews code it generated in the same session, it retains the reasoning context from generation — the same considerations, the same assumptions, the same blind spots. An independent instance starts fresh without that context, making it more likely to question assumptions and catch subtle logical errors. This isn't about compute power or latency — it's about cognitive independence. The independent reviewer literally doesn't know what the generator was 'thinking.'"
  }
];

// Expose globally
window.CURRICULUM = CURRICULUM;
window.RESOURCES = RESOURCES;
window.FLASHCARDS = FLASHCARDS;
window.QUESTIONS = QUESTIONS;

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  tags: string[];
  content: string;
  /**
   * Optional search-result title, used only in <title> and never on the page.
   * Set it when the authored headline is the right thing for a reader who is
   * already here but the wrong thing for someone scanning a search result.
   * Falls back to `title`.
   */
  seoTitle?: string;
  /** Optional search-result description. Falls back to `description`. */
  seoDescription?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "why-most-people-use-claude-code-wrong",
    title: "Why Most People Use Claude Code Wrong",
    description: "You installed Claude Code, typed a prompt, got a mid answer, and walked away. Here's what you missed.",
    date: "2026-03-01",
    author: "Shadman Rahman",
    tags: ["claude-code", "tutorial", "productivity"],
    content: `<img src="/blog-hero-why-most-people-use-claude-code-wrong.png" alt="Watercolor illustration for: why most people use claude code wrong" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Most people install Claude Code, type a question, get a mediocre answer, and walk away thinking "AI isn't that useful yet."</p>
<p>But the problem isn't Claude Code. It's that they skipped the one file that makes it actually work.</p>

<h2>The CLAUDE.md Gap</h2>
<p>Without a <code>CLAUDE.md</code> file, every session starts blind. Claude Code doesn't know your stack, your coding style, or your preferences. It's guessing. And guessing produces mid results.</p>
<p>With CLAUDE.md, the same prompt produces dramatically different output. Your stack, your conventions, your communication preferences, all loaded before you even type.</p>

<h2>The 5-Minute Fix</h2>
<ol>
<li>Run <code>claude /init</code> in your project root</li>
<li>It generates a basic CLAUDE.md from your codebase</li>
<li>Add your communication preferences ("be direct, no fluff")</li>
<li>Add your session lifecycle ("read memory at start, write handoff at end")</li>
</ol>
<p>That's it. Four steps. Under 5 minutes. The improvement is immediate and honestly kind of wild.</p>

<h2>What Changes</h2>
<table>
<thead><tr><th>Before</th><th>After</th></tr></thead>
<tbody>
<tr><td><code>.jsx</code> files in a TypeScript project</td><td><code>.tsx</code> every time</td></tr>
<tr><td>Inline styles when you use Tailwind</td><td>Tailwind classes automatically</td></tr>
<tr><td>Verbose explanations</td><td>Direct answers matching your style</td></tr>
<tr><td>Every session starts cold</td><td>Memory + handoffs = zero re-explanation</td></tr>
</tbody>
</table>

<h2>The Compound Effect</h2>
<p>The real magic isn't day one. It's week three.</p>
<p>By then, Claude Code has accumulated your corrections, your preferences, and your project context. It stops making the mistakes you've already fixed. Sessions start faster. The gap between "using Claude Code" and "having Claude Code as an operating system" gets wider every day.</p>

<h2>Start Here</h2>
<p>Read the full <a href="/docs/foundations/claude-md">CLAUDE.md Guide</a> for the five-layer architecture. Or jump straight to the <a href="/guide">Interactive Setup Guide</a> and follow the 9 steps.</p>
<p>Either way, don't use Claude Code without a CLAUDE.md. The difference is night and day.</p>`,
  },
  {
    slug: "claude-md-is-not-optional",
    title: "CLAUDE.md Is Not Optional",
    description: "Skipping CLAUDE.md is like hiring a developer and never telling them about the project. Stop doing it.",
    date: "2026-03-02",
    author: "Shadman Rahman",
    tags: ["claude-code", "claude-md", "tutorial"],
    content: `<img src="/blog-hero-claude-md-is-not-optional.png" alt="Watercolor illustration for: claude md is not optional" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Here's a hot take: if you're using Claude Code without a CLAUDE.md file, you're not really using Claude Code. You're using a fancy autocomplete with a terminal UI.</p>

<h2>What CLAUDE.md Actually Does</h2>
<p>Think of it as the onboarding doc for your AI pair programmer. It tells Claude Code:</p>
<ul>
<li>What stack you're using (so it stops suggesting Express when you use Hono)</li>
<li>Your coding conventions (tabs vs spaces, naming patterns, file structure)</li>
<li>How you want responses formatted (direct, no fluff, code-first)</li>
<li>What to read at session start and what to write at session end</li>
</ul>
<p>Without this file, Claude Code starts every single session from zero. No memory. No preferences. No context. Every. Single. Time.</p>

<h2>The Five Layers</h2>
<p>CLAUDE.md isn't just one file. It's a <a href="/docs/foundations/claude-md">five-layer architecture</a>:</p>
<ol>
<li><strong>Enterprise</strong> : org-wide rules everyone follows</li>
<li><strong>Project root</strong> : your repo's CLAUDE.md</li>
<li><strong>Feature-scoped</strong> : nested CLAUDE.md in subdirectories</li>
<li><strong>User-level</strong> : your personal ~/.claude/CLAUDE.md</li>
<li><strong>Session-level</strong> : memory and handoffs that persist</li>
</ol>

<h2>The One-Minute Version</h2>
<p>If you do nothing else today, run <code>claude /init</code> in your project. It auto-generates a starter CLAUDE.md by scanning your codebase. Then spend 60 seconds adding your preferences.</p>
<p>That single file is the difference between "Claude Code is meh" and "Claude Code is my operating system."</p>
<p>Not optional. Foundational.</p>`,
  },
  {
    slug: "the-cold-start-problem",
    title: "The Cold Start Problem and How to Fix It",
    description: "Every Claude Code session starts from zero unless you set up the session lifecycle. Here's the 3-step fix.",
    date: "2026-03-03",
    author: "Shadman Rahman",
    tags: ["claude-code", "tutorial", "productivity", "session-lifecycle"],
    content: `<img src="/blog-hero-the-cold-start-problem.png" alt="Watercolor illustration for: the cold start problem" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>You open Claude Code. You explain your project. You remind it about the bug you were fixing yesterday. You re-paste the error message. You describe the file structure. Again.</p>
<p>Sound familiar? That's the cold start problem. And it's eating 10-15 minutes of every session.</p>

<h2>Why It Happens</h2>
<p>Claude Code doesn't have persistent memory by default. Each session is a blank slate. The model doesn't remember yesterday's conversation, your preferences, or where you left off.</p>
<p>But here's the thing, it <em>can</em> remember. You just have to set it up.</p>

<h2>The 3-Step Fix</h2>
<p><strong>Step 1: Memory files.</strong> Create a <code>memory/</code> directory. At the end of each session, Claude writes what it learned. At the start of the next session, it reads those files. Zero re-explanation needed.</p>
<p><strong>Step 2: Handoffs.</strong> When you finish a work block, write a <a href="/docs/foundations/memory-system">handoff document</a> : what was done, what's next, what's blocked. Next session picks up exactly where you left off.</p>
<p><strong>Step 3: Session lifecycle in CLAUDE.md.</strong> Add instructions to your <a href="/docs/foundations/claude-md">CLAUDE.md</a>: "At session start, read memory/. At session end, write a handoff." Now it happens automatically.</p>

<h2>The Result</h2>
<p>Sessions that used to start with 10 minutes of context-setting now start with "continue from the handoff." That's it. One line. Full context restored.</p>
<p>The <a href="/docs/foundations/session-lifecycle">session lifecycle</a> isn't a nice-to-have. It's the difference between using Claude Code as a stateless tool and using it as a continuous collaborator.</p>
<p>Fix the cold start. Everything else gets easier.</p>`,
  },
  {
    slug: "claude-code-vs-chatgpt",
    title: "Claude Code vs ChatGPT: They're Not the Same Thing",
    description: "Stop treating Claude Code like a chatbot. It's a CLI-native development environment. Here's why that matters.",
    date: "2026-03-04",
    author: "Shadman Rahman",
    tags: ["claude-code", "comparison", "chatgpt"],
    content: `<img src="/blog-hero-claude-code-vs-chatgpt.png" alt="Watercolor illustration for: claude code vs chatgpt" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Every week someone asks me: "Is Claude Code just ChatGPT in a terminal?" No. And treating it that way is exactly why you're not getting results.</p>

<h2>The Core Difference</h2>
<p>ChatGPT is a conversation. Claude Code is a <strong>development environment</strong>.</p>
<p>ChatGPT lives in a chat window, in the browser or its app. It can't read your files, run your tests, or edit your code. You copy-paste snippets back and forth like it's 2019.</p>
<p>Claude Code lives in your terminal. It reads your entire codebase. It edits files directly. It runs commands. It sees your git history. It's not chatting with you, it's working alongside you.</p>

<h2>What This Means in Practice</h2>
<ul>
<li><strong>Context:</strong> ChatGPT knows what you paste. Claude Code knows your whole project.</li>
<li><strong>Actions:</strong> ChatGPT suggests code. Claude Code writes, tests, and commits it.</li>
<li><strong>Memory:</strong> ChatGPT remembers within a chat. Claude Code has <a href="/docs/foundations/memory-system">structured memory</a> across sessions.</li>
<li><strong>Workflow:</strong> ChatGPT is ask-and-receive. Claude Code is plan-execute-verify.</li>
</ul>

<h2>When to Use What</h2>
<p>Use ChatGPT for brainstorming, explaining concepts, and quick questions. Use Claude Code for building features, debugging, refactoring, and anything that touches your actual codebase.</p>
<p>They're complementary, not competitors. But if you're using Claude Code like a chatbot, you're using maybe 10% of what it can do.</p>
<p>Check out the full <a href="/docs/comparisons/vs-cursor">comparison guides</a> if you want the detailed breakdown. But the TL;DR is simple: Claude Code is a tool that <em>does</em> things. Treat it that way.</p>`,
  },
  {
    slug: "your-first-hour-with-claude-code",
    title: "Your First Hour with Claude Code: A Realistic Timeline",
    description: "What actually happens in your first 60 minutes. No hype, no fluff. Just a realistic walkthrough.",
    date: "2026-03-05",
    author: "Shadman Rahman",
    tags: ["claude-code", "tutorial", "getting-started"],
    content: `<img src="/blog-hero-your-first-hour-with-claude-code.png" alt="Watercolor illustration for: your first hour with claude code" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Most tutorials show you the highlight reel. Here's what your first hour with Claude Code actually looks like.</p>

<h2>Minutes 0-5: Installation</h2>
<p>Run the one-line installer (<code>curl -fsSL https://claude.ai/install.sh | bash</code> on Mac or Linux). Sign in. Type <code>claude</code> in your terminal. You're in. This part is genuinely fast.</p>
<p>Full <a href="/docs/foundations/installation">installation guide here</a> if you hit snags.</p>

<h2>Minutes 5-15: The "Whoa" Phase</h2>
<p>You ask it to explain a file. It reads the whole thing and gives you a breakdown. You ask it to fix a bug. It reads the file, finds the issue, and edits it in place. You feel powerful.</p>

<h2>Minutes 15-25: The "Wait" Phase</h2>
<p>You ask something more complex. The answer is... okay. Not great. It suggests a pattern you don't use. It creates a file in the wrong directory. The magic fades slightly.</p>

<h2>Minutes 25-35: The Setup Phase</h2>
<p>This is where most people quit. Don't. Instead, run <code>claude /init</code> and set up your <a href="/docs/foundations/claude-md">CLAUDE.md</a>. Add your stack, conventions, and preferences. This is the investment that pays off.</p>

<h2>Minutes 35-50: The "Oh, NOW I Get It" Phase</h2>
<p>You ask the same complex question again. This time, with CLAUDE.md loaded, the answer matches your stack, your style, your conventions. The difference is jarring.</p>

<h2>Minutes 50-60: Building Momentum</h2>
<p>You start using <a href="/docs/foundations/plan-mode">Plan Mode</a> for bigger tasks. You set up a memory file. You write your first handoff. You realize this isn't a chatbot. It's a workflow.</p>
<p>The first hour is a rollercoaster. Push through the "wait" phase. Everything after minute 35 is where it clicks.</p>`,
  },
  {
    slug: "3-prompts-that-changed-everything",
    title: "The 3 Prompts That Changed How I Use Claude Code",
    description: "Specific, copy-paste-ready prompts that immediately level up your Claude Code workflow.",
    date: "2026-03-06",
    author: "Shadman Rahman",
    tags: ["claude-code", "prompting", "tips", "productivity"],
    content: `<img src="/blog-hero-3-prompts-that-changed-everything.png" alt="Watercolor illustration for: 3 prompts that changed everything" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>I've sent thousands of prompts to Claude Code. These three changed my entire workflow.</p>

<h2>Prompt 1: The Context Dump</h2>
<p><code>"Read the CLAUDE.md, then read the last 3 files I modified (check git status). Summarize what I was working on and suggest what to do next."</code></p>
<p>This replaces 10 minutes of "where was I?" with 30 seconds of automatic context recovery. Use it at the start of every session.</p>

<h2>Prompt 2: The Plan-First Pattern</h2>
<p><code>"Before writing any code, create a plan. List the files you'll modify, what changes you'll make to each, and what could go wrong. Wait for my approval."</code></p>
<p>This is <a href="/docs/foundations/plan-mode">Plan Mode</a> in spirit, even if you don't use the formal toggle. It prevents Claude from charging ahead and making changes you'll spend 20 minutes undoing.</p>

<h2>Prompt 3: The Handoff Writer</h2>
<p><code>"Write a handoff document. Include: what was accomplished, what's in progress, what's blocked, and the exact next step for the next session."</code></p>
<p>This prompt, used at session end, is worth its weight in gold. It creates the <a href="/docs/foundations/memory-system">memory artifact</a> that makes tomorrow's session start instantly.</p>

<h2>Why These Work</h2>
<p>Notice the pattern? None of these prompts ask Claude to be clever. They ask it to be <strong>structured</strong>. Context in, plan first, handoff out. That's the entire <a href="/docs/foundations/session-lifecycle">session lifecycle</a> in three prompts.</p>
<p>Good <a href="/docs/foundations/prompting">prompting</a> isn't about magic words. It's about giving Claude Code the right structure to work within.</p>`,
  },
  {
    slug: "context-beats-cleverness",
    title: "Why Context Beats Cleverness Every Time",
    description: "Stop trying to write the perfect prompt. Start giving Claude Code the right context instead.",
    date: "2026-03-07",
    author: "Shadman Rahman",
    tags: ["claude-code", "claude-md", "prompting", "productivity"],
    content: `<img src="/blog-hero-context-beats-cleverness.png" alt="Watercolor illustration for: context beats cleverness" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>There's a whole cottage industry around "prompt engineering." People sharing 200-word prompts with precise instructions, chain-of-thought triggers, and role-playing setups.</p>
<p>Here's the truth: a mediocre prompt with great context beats a perfect prompt with no context. Every single time.</p>

<h2>The Experiment</h2>
<p>I tested this. Same task, "add a dark mode toggle to the settings page." Two approaches:</p>
<p><strong>Approach A:</strong> Elaborate prompt. "You are a senior React developer. Think step by step. Consider accessibility. Use best practices..." No CLAUDE.md.</p>
<p><strong>Approach B:</strong> Simple prompt. "Add a dark mode toggle to the settings page." Full <a href="/docs/foundations/claude-md">CLAUDE.md</a> with stack info, conventions, and file structure.</p>
<p>Approach B won. By a lot. It used the right components, the right styling system, and put the file in the right place. Approach A produced technically correct code that didn't match the project at all.</p>

<h2>Why Context Wins</h2>
<p>Clever prompts tell Claude <em>how to think</em>. Context tells Claude <em>what to work with</em>. The model is already good at thinking. What it lacks is information about YOUR project.</p>
<ul>
<li>Your file structure (so it puts things in the right place)</li>
<li>Your component library (so it uses your existing components)</li>
<li>Your conventions (so the code looks like your code)</li>
<li>Your recent changes (so it understands current state)</li>
</ul>

<h2>The Takeaway</h2>
<p>Spend your time on <a href="/docs/foundations/claude-md">CLAUDE.md</a> and <a href="/docs/foundations/memory-system">memory</a>, not on crafting the perfect prompt. Context is the multiplier. Cleverness is the rounding error.</p>`,
  },
  {
    slug: "sub-agents-the-feature-nobody-uses",
    title: "Sub-Agents: The Feature Nobody Uses (But Should)",
    description: "Claude Code can delegate tasks to specialized sub-agents. Most people don't know this exists.",
    date: "2026-03-08",
    author: "Shadman Rahman",
    tags: ["claude-code", "agents", "advanced", "productivity"],
    content: `<img src="/blog-hero-sub-agents-the-feature-nobody-uses.png" alt="Watercolor illustration for: sub agents the feature nobody uses" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Quick poll: do you know Claude Code can spawn sub-agents? Agents that run in parallel, each focused on a specific task, reporting back to a main orchestrator?</p>
<p>If not, you're in the majority. And you're leaving serious productivity on the table.</p>

<h2>What Are Sub-Agents?</h2>
<p>A <a href="/docs/patterns/agents">sub-agent</a> is a focused Claude Code instance that handles one specific job. Think of them as specialists you delegate to:</p>
<ul>
<li>A code reviewer that checks your changes</li>
<li>A test writer that generates test cases</li>
<li>A security scanner that audits for vulnerabilities</li>
<li>A documentation writer that updates docs</li>
</ul>
<p>You define them in agent files, give them specific instructions, and let them run.</p>

<h2>The Delegation Pattern</h2>
<p>Here's the workflow that changed my game:</p>
<ol>
<li>Write the feature code yourself (or with Claude's help)</li>
<li>Kick off 3 sub-agents in parallel: code review, test generation, docs update</li>
<li>Each agent focuses on its specialty and writes output</li>
<li>You review the combined results</li>
</ol>
<p>What used to take 45 minutes of switching between tasks now takes 10 minutes of parallel execution.</p>

<h2>Getting Started</h2>
<p>Start simple. Create one agent file for code review. Put it in <code>.claude/agents/code-reviewer.md</code>. Give it clear instructions about what to check. Use it after every feature.</p>
<p>Then expand. Add a test writer. A security checker. A refactoring assistant. Each agent compounds the value of the others.</p>
<p>Read the full <a href="/docs/patterns/agents">agents guide</a> to set up your first sub-agent in under 5 minutes.</p>`,
  },
  {
    slug: "pm-shipped-feature-without-code",
    title: "How a PM Shipped a Feature Without Writing Code",
    description: "A product manager used Claude Code to go from requirements to deployed feature. No engineering handoff needed.",
    date: "2026-03-10",
    author: "Shadman Rahman",
    tags: ["claude-code", "pm", "productivity", "story"],
    content: `<img src="/blog-hero-pm-shipped-feature-without-code.png" alt="Watercolor illustration for: pm shipped feature without code" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>I'm a product manager. I don't write production code. But last week, I shipped a feature to production using Claude Code. No engineering handoff. No ticket. No sprint planning.</p>

<h2>The Context</h2>
<p>Our docs site needed a cost calculator. Engineers were busy with the main product. The feature sat in the backlog for three weeks. I got impatient.</p>

<h2>What I Did</h2>
<p>I opened Claude Code, loaded the project, and described what I wanted: "Build an interactive cost calculator that compares Pro, Max, and API plans. Use the existing component library. Put it on the /pricing page."</p>
<p>Then I let Claude Code work. It read the codebase, understood the component system, built the calculator, styled it to match, and created the page.</p>

<h2>The PM Workflow</h2>
<p>Here's the thing. I wasn't "coding." I was doing what PMs do:</p>
<ul>
<li><strong>Defining requirements</strong> : telling Claude Code what the feature should do</li>
<li><strong>Reviewing output</strong> : checking if the result matched my vision</li>
<li><strong>Iterating</strong> : "make the comparison table wider" / "add a monthly toggle"</li>
<li><strong>Testing</strong> : clicking through the feature to verify it works</li>
</ul>
<p>The full <a href="/docs/workflows/pm-workflow">PM workflow guide</a> breaks this down in detail.</p>

<h2>The Point</h2>
<p>Claude Code isn't just for engineers. It's for anyone who can clearly describe what they want built. Requirements are the input. Working features are the output.</p>
<p>If you're a PM sitting on a backlog of "nice to haves" that never get prioritized, you now have a new option. Build it yourself. Claude Code makes that possible.</p>`,
  },
  {
    slug: "memory-system-that-compounds",
    title: "The Memory System That Makes Sessions Compound",
    description: "How to set up structured memory so every Claude Code session builds on the last one.",
    date: "2026-03-11",
    author: "Shadman Rahman",
    tags: ["claude-code", "memory", "tutorial", "productivity"],
    content: `<img src="/blog-hero-memory-system-that-compounds.png" alt="Watercolor illustration for: memory system that compounds" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Session 1: you explain everything. Session 2: you explain everything again. Session 3: you explain everything again. See the pattern?</p>
<p>Without memory, Claude Code has amnesia. With memory, sessions compound. Each one starts where the last one ended.</p>

<h2>The Memory Architecture</h2>
<p>The <a href="/docs/foundations/memory-system">memory system</a> has three layers:</p>
<p><strong>Layer 1: CLAUDE.md</strong> : Static context. Your stack, conventions, preferences. Doesn't change session to session.</p>
<p><strong>Layer 2: Memory files</strong> : Accumulated knowledge. What Claude learned about your project, your corrections, your patterns. Grows over time.</p>
<p><strong>Layer 3: Handoffs</strong> : Session-specific state. What was done, what's next, what's blocked. Written at session end, read at session start.</p>

<h2>Setting It Up</h2>
<ol>
<li>Add to your CLAUDE.md: "At session start, read memory/ directory. At session end, write to memory/ with today's date."</li>
<li>Create a <code>memory/</code> directory in your project</li>
<li>At the end of your first session, ask Claude to write a memory file</li>
<li>At the start of your next session, it reads that file automatically</li>
</ol>

<h2>What Compounds</h2>
<p>After a week, Claude knows your naming conventions without being told. After two weeks, it knows which files relate to which features. After a month, it anticipates what you need.</p>
<p>This is the unlock. Not smarter prompts. Not better models. Just <strong>persistent context</strong> that accumulates.</p>
<p>The <a href="/docs/foundations/session-lifecycle">session lifecycle</a> makes this automatic. Set it up once, benefit forever.</p>`,
  },
  {
    slug: "hooks-set-it-up-once",
    title: "Hooks: Set It Up Once, Never Think About It Again",
    description: "Hooks run automatically before or after Claude Code actions. Automate formatting, linting, and validation.",
    date: "2026-03-12",
    author: "Shadman Rahman",
    tags: ["claude-code", "hooks", "automation", "tutorial"],
    content: `<img src="/blog-hero-hooks-set-it-up-once.png" alt="Watercolor illustration for: hooks set it up once" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>What if every file Claude Code creates was automatically formatted? What if every commit message was automatically validated? What if dangerous commands were automatically blocked?</p>
<p>That's hooks. And once you set them up, you never think about them again.</p>
<p>This post is the quick tour. For every event, matcher and config option, read the <a href="/docs/patterns/hooks">Claude Code hooks guide</a>.</p>

<h2>What Are Hooks?</h2>
<p><a href="/docs/patterns/hooks">Hooks</a> are scripts that run automatically at specific points in Claude Code's execution:</p>
<ul>
<li><strong>PreToolUse</strong> : runs before Claude uses a tool (write file, run command)</li>
<li><strong>PostToolUse</strong> : runs after a tool completes (auto-format, validate)</li>
<li><strong>Stop</strong> : runs when a session ends (final checks, cleanup)</li>
</ul>

<h2>Three Hooks Everyone Should Have</h2>
<p><strong>1. Auto-format on write.</strong> Every time Claude writes a file, run your formatter (Prettier, Black, gofmt). No more "can you format that?" messages.</p>
<p><strong>2. Lint on write.</strong> Every file gets linted automatically. Catch issues before you even review the output.</p>
<p><strong>3. Dangerous command blocker.</strong> Prevent <code>rm -rf</code>, <code>git push --force</code>, and other commands you never want Claude to run unsupervised.</p>

<h2>How to Set Them Up</h2>
<p>Hooks go in your <code>.claude/settings.json</code>. Each hook specifies when it runs and what command to execute. The setup takes 5 minutes.</p>
<p>Once configured, hooks are invisible. They just work. You stop worrying about formatting, linting, and safety because the system handles it.</p>
<p>That's the philosophy: automate the repetitive, focus on the creative. Read the full <a href="/docs/patterns/hooks">hooks guide</a> to get started.</p>`,
  },
  {
    slug: "claude-code-cost-calculator",
    title: "Claude Code Cost Calculator: Pro vs Max vs API",
    description: "A real breakdown of what Claude Code costs depending on how you use it. Numbers, not vibes.",
    date: "2026-03-13",
    author: "Shadman Rahman",
    tags: ["claude-code", "cost", "comparison", "tips"],
    content: `<img src="/blog-hero-claude-code-cost-calculator.png" alt="Watercolor illustration for: claude code cost calculator" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>The number one question I get: "How much does Claude Code actually cost?" The answer depends entirely on how you use it. Let's break it down.</p>

<h2>The Three Tiers</h2>
<p><strong>Claude Pro ($20/mo):</strong> You get Claude Code included but with usage limits. Good for casual users (maybe 2-3 sessions a day). You'll hit the cap if you're doing heavy development.</p>
<p><strong>Claude Max ($100/mo) or Ultra ($200/mo):</strong> Higher limits, priority access. For daily drivers who use Claude Code as their primary dev tool. The sweet spot for most professionals.</p>
<p><strong>API Direct:</strong> Pay per token. No monthly cap. Best for teams, CI/CD, and heavy automation. Can be cheaper OR more expensive depending on volume.</p>

<h2>Real-World Cost Examples</h2>
<table>
<thead><tr><th>Usage Pattern</th><th>Pro</th><th>Max</th><th>API</th></tr></thead>
<tbody>
<tr><td>Light (30 min/day)</td><td>$20</td><td>Overkill</td><td>~$15-30</td></tr>
<tr><td>Medium (2-3 hrs/day)</td><td>Hits limits</td><td>$100</td><td>~$60-120</td></tr>
<tr><td>Heavy (6+ hrs/day)</td><td>Unusable</td><td>$200</td><td>~$150-400</td></tr>
</tbody>
</table>

<h2>The Hidden Cost: Context Window</h2>
<p>The real cost driver isn't time, it's <a href="/docs/foundations/context-window">context window</a> usage. Every file Claude reads, every command output it processes, every conversation turn, it all consumes tokens.</p>
<p>The <a href="/docs/foundations/cost-optimization">cost optimization guide</a> covers how to reduce token usage by 30-50% through smart context management, Plan Mode, and efficient prompting.</p>

<h2>My Recommendation</h2>
<p>Start with Pro. If you hit limits within the first week, upgrade to Max. If you're running automation or team workflows, go API.</p>
<p>The ROI math is simple: if Claude Code saves you 1 hour per day, that's worth $50-100/day in developer time. Even Max pays for itself in the first morning.</p>`,
  },
  {
    slug: "plan-mode-saves-tokens",
    title: "The Plan Mode Trick That Saves 40% of Your Tokens",
    description: "Plan Mode forces Claude Code to think before it acts. That single constraint saves massive token spend.",
    date: "2026-03-14",
    author: "Shadman Rahman",
    tags: ["claude-code", "plan-mode", "cost", "tips"],
    content: `<img src="/blog-hero-plan-mode-saves-tokens.png" alt="Watercolor illustration for: plan mode saves tokens" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Here's something counterintuitive: making Claude Code do MORE work upfront actually costs LESS overall. Way less.</p>

<h2>The Problem</h2>
<p>Without <a href="/docs/foundations/plan-mode">Plan Mode</a>, Claude Code jumps straight into execution. It reads a file, makes an edit, realizes it needs a different approach, undoes the edit, reads three more files, tries again. Every one of those actions costs tokens.</p>
<p>Trial and error is expensive when you're paying per token.</p>

<h2>What Plan Mode Does</h2>
<p>Plan Mode (toggle with Shift+Tab or Option+T) forces Claude to create a plan before taking any action. It lists:</p>
<ul>
<li>Which files it will modify</li>
<li>What changes it will make</li>
<li>What order it will work in</li>
<li>What could go wrong</li>
</ul>
<p>You review the plan, approve it, and THEN it executes. One pass. No backtracking.</p>

<h2>The Numbers</h2>
<p>I tracked my token usage for two weeks. Week one: normal mode. Week two: Plan Mode for everything.</p>
<p>Week two used 40% fewer tokens for the same output. The plans themselves cost tokens, sure, but the elimination of retries, wrong paths, and undo-redo cycles more than compensated.</p>

<h2>When to Use It</h2>
<p>Always use Plan Mode for:</p>
<ul>
<li>Multi-file changes</li>
<li>Refactoring</li>
<li>New features</li>
<li>Anything you'd regret if it went wrong</li>
</ul>
<p>Skip Plan Mode for quick, single-file edits where the overhead isn't worth it.</p>
<p>Combine Plan Mode with <a href="/docs/foundations/cost-optimization">cost optimization</a> practices and your monthly bill drops dramatically. More signal, less waste.</p>`,
  },
  {
    slug: "mcp-servers-explained",
    title: "MCP Servers Explained in 2 Minutes",
    description: "MCP gives Claude Code superpowers by connecting it to external tools. Here's the no-jargon explanation.",
    date: "2026-03-15",
    author: "Shadman Rahman",
    tags: ["claude-code", "mcp", "tutorial"],
    content: `<img src="/blog-hero-mcp-servers-explained.png" alt="Watercolor illustration for: mcp servers explained" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>MCP stands for Model Context Protocol. If that means nothing to you, don't worry. Here's the plain English version.</p>

<h2>The Simple Explanation</h2>
<p>Claude Code can read files and run terminal commands. That's great, but limited. What if it could also:</p>
<ul>
<li>Query your database directly?</li>
<li>Read your Slack messages for context?</li>
<li>Check your GitHub issues?</li>
<li>Search the web for documentation?</li>
</ul>
<p>That's what <a href="/docs/patterns/mcp-servers">MCP servers</a> do. They're plugins that give Claude Code access to external tools and data sources.</p>

<h2>How It Works</h2>
<p>An MCP server is a small program that runs locally and exposes a specific capability. Claude Code connects to it and can use it like any other tool.</p>
<ol>
<li>You install an MCP server (one command)</li>
<li>You configure it in <code>.mcp.json</code></li>
<li>Claude Code automatically discovers and uses it</li>
</ol>
<p>That's it. No complex setup. No API keys to manage (usually). No infrastructure.</p>

<h2>Top 5 MCP Servers to Start With</h2>
<ol>
<li><strong>GitHub</strong> : read issues, PRs, and code search</li>
<li><strong>Postgres/SQLite</strong> : query your database</li>
<li><strong>Slack</strong> : read channel context</li>
<li><strong>Browser</strong> : fetch web pages and documentation</li>
<li><strong>Filesystem</strong> : extended file operations</li>
</ol>

<h2>The Mental Model</h2>
<p>Think of Claude Code as a developer and MCP servers as the apps on their computer. The more apps available, the more the developer can do without leaving their desk.</p>
<p>Start with one. Add more as you need them. The <a href="/docs/patterns/mcp-servers">full MCP guide</a> has the complete list and setup instructions.</p>`,
  },
  {
    slug: "claude-code-overnight",
    title: "I Let Claude Code Run Overnight. Here's What Happened.",
    description: "Autonomous loops let Claude Code work while you sleep. The results were better than I expected.",
    date: "2026-03-16",
    author: "Shadman Rahman",
    tags: ["claude-code", "automation", "autonomous", "story"],
    content: `<img src="/blog-hero-claude-code-overnight.png" alt="Watercolor illustration for: claude code overnight" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>At 11pm on a Tuesday, I gave Claude Code a task: "Refactor the authentication module. Split the monolithic auth.ts into separate files by concern. Write tests for each new module. Update all imports."</p>
<p>Then I went to sleep.</p>

<h2>The Setup</h2>
<p><a href="/docs/patterns/autonomous-loops">Autonomous loops</a> let Claude Code work without human approval for each step. You set guardrails (what it can and can't do) and let it run.</p>
<p>My guardrails:</p>
<ul>
<li>Can read and write files in the <code>src/auth/</code> directory</li>
<li>Can run tests</li>
<li>Cannot modify files outside the auth module</li>
<li>Cannot run deployment commands</li>
<li>Cannot delete files without creating replacements first</li>
</ul>

<h2>What I Found at 7am</h2>
<p>The monolithic 800-line <code>auth.ts</code> was split into 6 focused modules. Each had a clear responsibility. 47 new tests, all passing. All imports updated. Git log showed 12 clean commits with descriptive messages.</p>
<p>Was it perfect? No. I'd have named two files differently. One test was redundant. Minor stuff.</p>

<h2>The Risk/Reward</h2>
<p>Autonomous mode is powerful but requires trust. Start small, with a well-scoped refactoring task and clear boundaries. Don't let it loose on your entire codebase on day one.</p>
<p>Set up a stop mechanism (I use a STOP file that halts execution). Limit the scope. Review everything in the morning.</p>
<p>The math is hard to argue with: 8 hours of compute time while I slept. That refactoring would have taken me two full days of focused work.</p>
<p>Read the <a href="/docs/patterns/autonomous-loops">autonomous loops guide</a> before trying this. Guardrails are not optional.</p>`,
  },
  {
    slug: "5-claude-md-mistakes",
    title: "5 CLAUDE.md Mistakes Everyone Makes",
    description: "Your CLAUDE.md is probably too long, too vague, or missing the parts that matter most. Here's how to fix it.",
    date: "2026-03-17",
    author: "Shadman Rahman",
    tags: ["claude-code", "claude-md", "tips"],
    content: `<img src="/blog-hero-5-claude-md-mistakes.png" alt="Watercolor illustration for: 5 claude md mistakes" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>You set up a CLAUDE.md. Good. But is it actually helping? Here are the five mistakes I see constantly.</p>

<h2>Mistake 1: Too Long</h2>
<p>If your CLAUDE.md is 500+ lines, Claude Code is spending tokens reading your novel instead of doing work. Keep it under 200 lines. Be ruthless about what's essential.</p>

<h2>Mistake 2: Too Vague</h2>
<p>"Use good coding practices" tells Claude nothing. "Use TypeScript strict mode, Tailwind for styling, and put components in src/components/" tells it everything. Be specific. Be opinionated.</p>

<h2>Mistake 3: No Session Lifecycle</h2>
<p>The most valuable section of <a href="/docs/foundations/claude-md">CLAUDE.md</a> is the session lifecycle : what to read at start, what to write at end. Without it, you lose the <a href="/docs/foundations/memory-system">memory system</a> entirely.</p>

<h2>Mistake 4: No Communication Preferences</h2>
<p>Tell Claude Code HOW to talk to you. "Be direct. No preamble. Code first, explanation after. Don't ask if I want you to proceed, just do it." This saves hundreds of back-and-forth messages.</p>

<h2>Mistake 5: Never Updating It</h2>
<p>Your CLAUDE.md should evolve. When Claude makes a mistake you've corrected before, add it to CLAUDE.md. When you discover a pattern that works, document it. A living CLAUDE.md gets more powerful every week.</p>

<h2>The Quick Fix</h2>
<p>Open your CLAUDE.md right now. Check:</p>
<ul>
<li>Under 200 lines?</li>
<li>Specific stack and conventions listed?</li>
<li>Session lifecycle defined?</li>
<li>Communication preferences included?</li>
<li>Updated in the last week?</li>
</ul>
<p>If any answer is no, spend 10 minutes fixing it. Your next 100 sessions will thank you.</p>`,
  },
  {
    slug: "claude-code-for-non-engineers",
    title: "Claude Code for Non-Engineers: Yes, Really",
    description: "You don't need to write code to use Claude Code. Designers, PMs, and writers are shipping features with it.",
    date: "2026-03-18",
    author: "Shadman Rahman",
    tags: ["claude-code", "pm", "getting-started", "non-technical"],
    content: `<img src="/blog-hero-claude-code-for-non-engineers.png" alt="Watercolor illustration for: claude code for non engineers" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>"But I'm not a developer." I hear this every single day. And every single day, I tell people: that's not a disqualifier anymore.</p>

<h2>What Non-Engineers Actually Do</h2>
<p>Claude Code reads your codebase and writes code. YOUR job is to:</p>
<ul>
<li>Describe what you want (requirements, a PM skill)</li>
<li>Review what it built (QA, a PM skill)</li>
<li>Iterate on details (feedback, everyone's skill)</li>
<li>Test the result (clicking around, literally anyone)</li>
</ul>
<p>Does that sound like coding? No. It sounds like product management.</p>

<h2>Real Examples</h2>
<p><strong>Designer:</strong> "Update the spacing on the card component to match the Figma. The gap should be 16px between the title and description."</p>
<p><strong>PM:</strong> "Add a feature flag toggle to the admin settings. When off, hide the new recommendation engine."</p>
<p><strong>Content writer:</strong> "Update the copy on the onboarding flow. Here's the new text for each step."</p>
<p>None of these require writing code. They require describing what you want clearly.</p>

<h2>Getting Started Without Code Knowledge</h2>
<ol>
<li><a href="/docs/foundations/installation">Install Claude Code</a> (it's one command)</li>
<li>Navigate to your project directory</li>
<li>Describe what you want in plain English</li>
<li>Review and iterate</li>
</ol>
<p>The <a href="/docs/workflows/pm-workflow">PM workflow guide</a> is specifically designed for non-engineers. Start there.</p>

<h2>The Uncomfortable Truth</h2>
<p>The line between "technical" and "non-technical" is dissolving. Claude Code doesn't care about your job title. It cares about clear instructions. If you can write a good requirements doc, you can ship features.</p>`,
  },
  {
    slug: "handoff-protocol-saves-10-minutes",
    title: "The Handoff Protocol That Saves 10 Minutes Every Session",
    description: "A simple end-of-session ritual that eliminates cold starts forever. Copy this template.",
    date: "2026-03-19",
    author: "Shadman Rahman",
    tags: ["claude-code", "productivity", "session-lifecycle", "tutorial"],
    content: `<img src="/blog-hero-handoff-protocol-saves-10-minutes.png" alt="Watercolor illustration for: handoff protocol saves 10 minutes" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>The single highest-ROI habit I've built with Claude Code: the handoff.</p>

<h2>What's a Handoff?</h2>
<p>A handoff is a structured document written at the end of every session. It contains:</p>
<ol>
<li><strong>What was accomplished</strong> : specific files changed, features built, bugs fixed</li>
<li><strong>What's in progress</strong> : partially completed work, open questions</li>
<li><strong>What's blocked</strong> : dependencies, decisions needed, external factors</li>
<li><strong>Next step</strong> : the exact first action for the next session</li>
</ol>

<h2>The Template</h2>
<p>Add this to your <a href="/docs/foundations/claude-md">CLAUDE.md</a>:</p>
<p><code>"At session end, write a handoff to memory/handoff-[date].md with: accomplishments, in-progress items, blockers, and the specific next step."</code></p>
<p>That's it. One line in your CLAUDE.md. Claude writes the handoff automatically.</p>

<h2>The Math</h2>
<p>Without handoffs: 10-15 minutes of context-setting per session. With handoffs: 30 seconds ("read the latest handoff and continue").</p>
<p>If you have 2 sessions per day, that's 20-30 minutes saved daily. Over a month, that's 10+ hours recovered.</p>

<h2>Claude Reads It at the Next Session Start</h2>
<p>The handoff isn't for you to read (though you can). It's for Claude Code to read at the start of the next session. It's the bridge between sessions that makes the <a href="/docs/foundations/memory-system">memory system</a> actually work.</p>
<p>No handoff = cold start. Every time. Handoff = warm start. Every time.</p>
<p>This is the <a href="/docs/foundations/session-lifecycle">session lifecycle</a> in its simplest form. Start reading, end writing. The compound effect is real.</p>`,
  },
  {
    slug: "skills-vs-prompts",
    title: "Skills vs Prompts: Why Workflows Win",
    description: "Stop copy-pasting the same prompts. Package them into reusable skills and never repeat yourself.",
    date: "2026-03-20",
    author: "Shadman Rahman",
    tags: ["claude-code", "skills", "automation", "advanced"],
    content: `<img src="/blog-hero-skills-vs-prompts.png" alt="Watercolor illustration for: skills vs prompts" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>You have a prompt you use all the time. Maybe it's "review this code for security issues" or "write tests for the changed files." You copy-paste it every time.</p>
<p>Stop that. Turn it into a skill.</p>

<h2>What's a Skill?</h2>
<p>A <a href="/docs/patterns/skills">skill</a> is a reusable workflow that you can invoke with a slash command. Instead of typing your 50-word prompt, you type <code>/review</code> or <code>/test-changes</code> and the entire workflow runs.</p>

<h2>Prompt vs Skill</h2>
<table>
<thead><tr><th>Prompt</th><th>Skill</th></tr></thead>
<tbody>
<tr><td>Ad-hoc, typed each time</td><td>Defined once, reused forever</td></tr>
<tr><td>Varies each invocation</td><td>Consistent every time</td></tr>
<tr><td>Single action</td><td>Multi-step workflow</td></tr>
<tr><td>Your memory</td><td>Version controlled</td></tr>
<tr><td>Personal</td><td>Shareable with team</td></tr>
</tbody>
</table>

<h2>Building Your First Skill</h2>
<p>Create a markdown file in your skills directory. Define:</p>
<ol>
<li>The trigger (when should this run?)</li>
<li>The steps (what does it do, in order?)</li>
<li>The output (what should it produce?)</li>
</ol>
<p>A code review skill might: read git diff, check for security issues, verify test coverage, check for style violations, and produce a summary with action items.</p>

<h2>The Compounding Factor</h2>
<p>One skill saves you 2 minutes per use. Ten skills save you 20 minutes per session. Over a month, you've automated hours of repetitive work.</p>
<p>Skills are the bridge between "using Claude Code" and "having Claude Code as your operating system." They encode your workflow into reusable automation.</p>
<p>Start with your most-repeated prompt. Turn it into a skill. Then do another. The <a href="/docs/patterns/skills">skills guide</a> shows you exactly how.</p>`,
  },
  {
    slug: "cursor-vs-claude-code",
    title: "Cursor vs Claude Code: An Honest Take",
    description: "Both are great. They're just great at different things. Here's when to use which.",
    date: "2026-03-21",
    author: "Shadman Rahman",
    tags: ["claude-code", "comparison", "cursor"],
    content: `<img src="/blog-hero-cursor-vs-claude-code.png" alt="Watercolor illustration for: cursor vs claude code" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>I use both. That's the honest take upfront. They're not competitors, they're complements. But the internet loves a fight, so let's break it down.</p>

<h2>Cursor's Strengths</h2>
<ul>
<li><strong>Visual editor:</strong> If you like VS Code, Cursor feels natural. Inline diffs, visual code review, file tree.</li>
<li><strong>Tab completion:</strong> The autocomplete is genuinely fast and context-aware.</li>
<li><strong>Low learning curve:</strong> If you've used an IDE before, you can use Cursor.</li>
<li><strong>Multi-model:</strong> Switch between GPT-4, Claude, and others.</li>
</ul>

<h2>Claude Code's Strengths</h2>
<ul>
<li><strong>CLI-native:</strong> If you live in the terminal, Claude Code feels like home.</li>
<li><strong>Deep context:</strong> <a href="/docs/foundations/claude-md">CLAUDE.md</a>, memory, handoffs : the context system is unmatched.</li>
<li><strong>Automation:</strong> <a href="/docs/patterns/hooks">Hooks</a>, <a href="/docs/patterns/skills">skills</a>, <a href="/docs/patterns/autonomous-loops">autonomous loops</a> : build workflows, not just code.</li>
<li><strong>Agentic:</strong> <a href="/docs/patterns/agents">Sub-agents</a>, delegation, parallel execution.</li>
</ul>

<h2>When to Use Which</h2>
<p><strong>Use Cursor when:</strong> You want visual feedback. You're doing exploratory coding. You want inline suggestions while typing.</p>
<p><strong>Use Claude Code when:</strong> You want automated workflows. You need deep project context. You're doing multi-file refactoring. You want to delegate entire tasks.</p>

<h2>The Honest Answer</h2>
<p>Cursor is a better editor. Claude Code is a better agent. If your work is mostly "write code in files," Cursor might feel more natural. If your work is mostly "plan, execute, verify, and automate," Claude Code wins.</p>
<p>I use Cursor for quick edits and Claude Code for everything else. They coexist beautifully.</p>`,
  },
  {
    slug: "how-to-debug-with-claude-code",
    title: "How to Debug with Claude Code (Stop Guessing)",
    description: "A systematic approach to debugging with Claude Code. Stop guessing, start diagnosing.",
    date: "2026-03-22",
    author: "Shadman Rahman",
    tags: ["claude-code", "debugging", "tutorial", "tips"],
    content: `<img src="/blog-hero-how-to-debug-with-claude-code.png" alt="Watercolor illustration for: how to debug with claude code" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Most people debug with Claude Code by saying "it's broken, fix it." That's not debugging. That's hoping.</p>

<h2>The Systematic Approach</h2>
<p>Follow the <a href="/docs/workflows/debugging">debugging workflow</a> in three phases:</p>

<h3>Phase 1: Reproduce</h3>
<p>"Here's the error message: [paste it]. Here's how to reproduce: [exact steps]. Here's what should happen: [expected behavior]."</p>
<p>Give Claude the full picture. Error message, reproduction steps, expected behavior. Don't make it guess.</p>

<h3>Phase 2: Diagnose</h3>
<p>"Read the relevant files and explain what's causing this. Don't fix it yet, just explain."</p>
<p>This is the step most people skip. They jump straight to "fix it" and Claude makes changes based on incomplete understanding. Force the diagnosis first.</p>

<h3>Phase 3: Fix and Verify</h3>
<p>"Now fix it. After fixing, run the relevant tests to verify the fix works and nothing else broke."</p>
<p>Fix AND verify in one step. Don't assume the fix works. Prove it.</p>

<h2>Pro Tips</h2>
<ul>
<li><strong>Paste the full error.</strong> Not a summary. The full thing. Stack trace included.</li>
<li><strong>Share the command that triggered it.</strong> Claude needs to reproduce the context.</li>
<li><strong>Use git diff.</strong> "Show me what changed since the last working commit" is a powerful diagnostic.</li>
<li><strong>Check the obvious first.</strong> "Is the dev server running? Are dependencies installed?" Saves embarrassment.</li>
</ul>

<h2>When Claude Gets Stuck</h2>
<p>If the first fix doesn't work, don't say "that didn't work, try again." Say "that didn't work, here's the new error message." Give it new data, not just another attempt.</p>
<p>Debugging is a conversation. Treat it like one.</p>`,
  },
  {
    slug: "weekly-status-writes-itself",
    title: "The Weekly Status Report That Writes Itself",
    description: "Use Claude Code to auto-generate your weekly status from git history, tickets, and notes.",
    date: "2026-03-23",
    author: "Shadman Rahman",
    tags: ["claude-code", "automation", "pm", "productivity"],
    content: `<img src="/blog-hero-weekly-status-writes-itself.png" alt="Watercolor illustration for: weekly status writes itself" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Every Friday at 4pm, the same dread: "What did I even do this week?" Then 30 minutes of digging through Jira, Slack, and git logs to piece together a status update.</p>
<p>Never again.</p>

<h2>The Automation</h2>
<p>Here's what I set up (took 15 minutes):</p>
<ol>
<li>A <a href="/docs/patterns/skills">skill</a> called <code>/weekly-status</code></li>
<li>It reads: git log for the past 7 days, open tickets, completed tickets, and my notes</li>
<li>It outputs: a structured status report with accomplishments, in-progress, and next week priorities</li>
</ol>
<p>Every Friday, I type <code>/weekly-status</code> and get a polished report in 30 seconds.</p>

<h2>What It Produces</h2>
<p>A clean report with sections:</p>
<ul>
<li><strong>Completed:</strong> Features shipped, bugs fixed, PRs merged (pulled from git log)</li>
<li><strong>In Progress:</strong> Open branches, active tickets (pulled from git status + tickets)</li>
<li><strong>Blocked:</strong> Items waiting on others (pulled from notes and handoffs)</li>
<li><strong>Next Week:</strong> Planned priorities (pulled from backlog)</li>
</ul>

<h2>The Setup</h2>
<p>The skill template is simple. It runs git commands, reads structured files, and formats the output. No external integrations needed. Everything comes from your local project state.</p>

<h2>Beyond Status Reports</h2>
<p>The same pattern works for:</p>
<ul>
<li>Sprint retrospectives (what went well, what didn't)</li>
<li>Release notes (changes since last tag)</li>
<li>Standup updates (what did I do yesterday, what's today)</li>
</ul>
<p>Any report that's derived from existing data can be automated. Stop spending time assembling information that already exists in your tools.</p>
<p>Check the <a href="/docs/workflows/daily-practice">daily practice guide</a> for more automation patterns like this.</p>`,
  },
  {
    slug: "team-adoption-what-works",
    title: "Team Adoption: What Actually Works",
    description: "Rolling out Claude Code to a team? Here's what I've learned from helping teams actually adopt it.",
    date: "2026-03-24",
    author: "Shadman Rahman",
    tags: ["claude-code", "team", "adoption", "tips"],
    content: `<img src="/blog-hero-team-adoption-what-works.png" alt="Watercolor illustration for: team adoption what works" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>You love Claude Code. You want your team to use it. You share a link, give a demo, and... nothing happens. Three weeks later, one person tried it and quit.</p>
<p>Team adoption is hard. Here's what actually works.</p>

<h2>What Doesn't Work</h2>
<ul>
<li><strong>Mandating it.</strong> "Everyone must use Claude Code by Friday." Guaranteed resistance.</li>
<li><strong>The big demo.</strong> Impressive demos create spectators, not practitioners.</li>
<li><strong>Sending docs.</strong> Nobody reads a 50-page setup guide voluntarily.</li>
</ul>

<h2>What Works</h2>
<p><strong>1. Start with one champion.</strong> Find the person on your team who's most curious about AI tools. Help them get set up properly. CLAUDE.md, memory, handoffs, the whole stack. Let them become the proof point.</p>
<p><strong>2. Solve a real pain point.</strong> Don't show Claude Code doing cool tricks. Show it solving something the team actually hates, like writing tests, updating docs, or migrating code. Pain-driven adoption sticks.</p>
<p><strong>3. Share the CLAUDE.md.</strong> A team-level <a href="/docs/foundations/claude-md">CLAUDE.md</a> is the single best adoption tool. When everyone shares the same context file, Claude Code is consistent across the team.</p>
<p><strong>4. Create team skills.</strong> Build <a href="/docs/patterns/skills">skills</a> for your team's specific workflows. Code review, PR creation, test generation, custom to your stack and conventions.</p>

<h2>The Rollout Timeline</h2>
<p>The <a href="/docs/workflows/team-adoption">team adoption guide</a> lays out a 4-week plan:</p>
<ul>
<li>Week 1: Champion setup + shared CLAUDE.md</li>
<li>Week 2: 2-3 early adopters with guided onboarding</li>
<li>Week 3: Team skills and shared workflows</li>
<li>Week 4: Full team with opt-in adoption</li>
</ul>
<p>Slow is smooth. Smooth is fast. Don't rush it.</p>`,
  },
  {
    slug: "keyboard-shortcuts-youre-missing",
    title: "Claude Code Keyboard Shortcuts You're Missing",
    description: "15 keyboard shortcuts that make Claude Code feel like a superpower instead of a chat window.",
    date: "2026-03-25",
    author: "Shadman Rahman",
    tags: ["claude-code", "shortcuts", "tips", "productivity"],
    content: `<img src="/blog-hero-keyboard-shortcuts-youre-missing.png" alt="Watercolor illustration for: keyboard shortcuts youre missing" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Most people interact with Claude Code like it's a chat window. Type, enter, wait, repeat. But there's a whole layer of <a href="/docs/foundations/shortcuts">keyboard shortcuts</a> that make it dramatically faster.</p>

<h2>Essential Shortcuts</h2>
<table>
<thead><tr><th>Shortcut</th><th>What It Does</th></tr></thead>
<tbody>
<tr><td><code>Shift+Tab</code></td><td>Toggle Plan Mode (think before acting)</td></tr>
<tr><td><code>Option+T</code></td><td>Toggle extended thinking</td></tr>
<tr><td><code>Escape</code></td><td>Cancel current operation</td></tr>
<tr><td><code>Ctrl+C</code></td><td>Interrupt and get partial results</td></tr>
<tr><td><code>Ctrl+L</code></td><td>Clear conversation (fresh context)</td></tr>
</tbody>
</table>

<h2>Navigation Shortcuts</h2>
<table>
<thead><tr><th>Shortcut</th><th>What It Does</th></tr></thead>
<tbody>
<tr><td><code>Up Arrow</code></td><td>Edit last message</td></tr>
<tr><td><code>Ctrl+R</code></td><td>Search conversation history</td></tr>
<tr><td><code>/</code></td><td>Open command palette</td></tr>
</tbody>
</table>

<h2>Power User Shortcuts</h2>
<table>
<thead><tr><th>Shortcut</th><th>What It Does</th></tr></thead>
<tbody>
<tr><td><code>@file</code></td><td>Reference a specific file in your prompt</td></tr>
<tr><td><code>#</code></td><td>Add context from recent files</td></tr>
<tr><td><code>!</code> prefix</td><td>Run a shell command directly</td></tr>
</tbody>
</table>

<h2>The Ones That Matter Most</h2>
<p><strong>Shift+Tab</strong> (Plan Mode) and <strong>Escape</strong> (cancel) are the two you'll use constantly. Plan Mode prevents expensive mistakes. Escape saves you when Claude goes down a wrong path.</p>
<p><strong>Option+T</strong> (thinking toggle) is underrated. Turn it on for complex tasks where you want Claude to reason deeply. Turn it off for simple tasks to save tokens.</p>

<h2>Build the Muscle Memory</h2>
<p>Pick three shortcuts. Use them exclusively for a week. Then add three more. Within a month, Claude Code feels like an extension of your hands, not a thing you type into.</p>
<p>Full list in the <a href="/docs/foundations/shortcuts">shortcuts reference</a>.</p>`,
  },
  {
    slug: "the-compound-effect-30-days",
    title: "The Compound Effect: What Changes After 30 Days",
    description: "Day one is cool. Day seven is useful. Day thirty is transformative. Here's the progression.",
    date: "2026-03-29",
    author: "Shadman Rahman",
    tags: ["claude-code", "productivity", "story", "tips"],
    content: `<img src="/blog-hero-the-compound-effect-30-days.png" alt="Watercolor illustration for: the compound effect 30 days" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Everyone talks about Claude Code like it's a switch. You turn it on and suddenly you're 10x productive. That's not how it works. It's a compound curve.</p>

<h2>Day 1-3: The Novelty Phase</h2>
<p>Everything is new. You're asking Claude Code random questions, testing its limits, showing colleagues. Output quality is inconsistent because you haven't set up <a href="/docs/foundations/claude-md">CLAUDE.md</a> yet. Fun, but not productive.</p>

<h2>Day 4-7: The Setup Phase</h2>
<p>You create CLAUDE.md. You set up the <a href="/docs/foundations/session-lifecycle">session lifecycle</a>. You write your first handoff. Suddenly, sessions are coherent. The quality jump is immediate and noticeable.</p>

<h2>Day 8-14: The Integration Phase</h2>
<p>You start using Claude Code for real work. Not experiments. Actual features, actual bugs, actual refactoring. You build your first <a href="/docs/patterns/skills">skill</a>. You configure your first <a href="/docs/patterns/hooks">hook</a>. The tool starts fitting your workflow instead of the other way around.</p>

<h2>Day 15-21: The Acceleration Phase</h2>
<p>Memory kicks in. Claude Code knows your patterns without being told. Sessions start in 30 seconds instead of 10 minutes. You're shipping features faster than you can write tickets for them. Other people notice.</p>

<h2>Day 22-30: The Operating System Phase</h2>
<p>Claude Code isn't a tool anymore. It's your development operating system. You have skills for every repeated task. Hooks automate your quality checks. <a href="/docs/patterns/agents">Sub-agents</a> handle reviews and tests. Your workflow has changed fundamentally.</p>

<h2>The Real Metric</h2>
<p>It's not "how much code can Claude write." It's "how much of my workflow is automated, consistent, and context-aware." That number goes up every single day if you invest in the system.</p>
<p>Day one is cool. Day thirty is a different way of working entirely. Stick with it. The compound effect is real.</p>`,
  },
  {
    slug: "10-claude-code-features-you-didnt-know-existed",
    title: "10 Claude Code Features You Didn't Know Existed",
    description: "Claude Code has way more depth than most people realize. Here are 10 features hiding in plain sight that will change how you work.",
    date: "2026-03-26",
    author: "Shadman Rahman",
    tags: ["claude-code", "tips", "listicle", "productivity"],
    content: `<img src="/blog-hero-10-claude-code-features-you-didnt-know-existed.png" alt="Watercolor illustration for: 10 claude code features you didnt know existed" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>You've been using Claude Code for weeks and you think you know it. You don't. Here are 10 features most people completely miss.</p>

<h2>1. Vim Mode</h2>
<p>Hit <code>Escape</code> in the input and you're in vim-style navigation. If you already think in hjkl, this is free speed.</p>

<h2>2. Theme Switching</h2>
<p>Run <code>/config</code> and change your theme. Dark, light, and several in between. Small thing, but it makes late-night sessions less painful.</p>

<h2>3. Multi-File Edits in One Prompt</h2>
<p>You can ask Claude Code to edit 5 files at once. It tracks all changes, shows diffs for each, and lets you accept or reject individually. Stop doing one file at a time.</p>

<h2>4. The /compact Command</h2>
<p>Context window getting full? Run <code>/compact</code> to compress the conversation while keeping key decisions. Your session lives longer without losing the plot.</p>

<h2>5. Headless Mode with <code>claude -p</code></h2>
<p>Pipe a prompt directly: <code>claude -p "explain this function"</code>. No interactive session needed. Perfect for scripts and CI pipelines.</p>

<h2>6. Custom Slash Commands</h2>
<p>Drop a markdown file in <code>.claude/commands/</code> and it becomes a slash command. Your own <code>/deploy</code>, <code>/review</code>, or <code>/morning-standup</code>. Zero code required.</p>

<h2>7. Git Awareness</h2>
<p>Claude Code reads your git status, branch, and recent commits automatically. It knows what you changed. Ask "what did I just break?" and it actually knows.</p>

<h2>8. Extended Thinking Toggle</h2>
<p>Press <code>Option+T</code> (Mac) or <code>Alt+T</code> (Windows) to toggle extended thinking. For complex problems, this is the difference between a guess and a real answer.</p>

<h2>9. Session Memory via Handoffs</h2>
<p>Write a handoff at the end of each session and load it at the start of the next. Zero cold starts. Your Tuesday session picks up exactly where Monday left off.</p>

<h2>10. MCP Server Connections</h2>
<p>Connect to external tools (databases, APIs, browser automation) through the <a href="/docs/patterns/mcp-servers">Model Context Protocol</a>. Claude Code stops being just a coding assistant and becomes an orchestration layer.</p>

<p>Most people use maybe 3 of these. Start using all 10 and the productivity gap gets embarrassing. Read the full <a href="/docs/foundations/basics-quick-reference">Basic Usage Guide</a> for more.</p>`,
  },
  {
    slug: "7-claude-md-sections-every-project-needs",
    title: "7 CLAUDE.md Sections Every Project Needs",
    description: "Not all CLAUDE.md files are created equal. These 7 sections separate a useful config from a game-changing one.",
    date: "2026-03-26",
    author: "Shadman Rahman",
    tags: ["claude-md", "tutorial", "listicle"],
    content: `<img src="/blog-hero-7-claude-md-sections-every-project-needs.png" alt="Watercolor illustration for: 7 claude md sections every project needs" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Everyone knows they need a CLAUDE.md. But most people write three lines and call it done. Here are the 7 sections that actually matter.</p>

<h2>1. Tech Stack Declaration</h2>
<p>List your framework, language version, and key libraries. This alone eliminates 50% of wrong suggestions. "Next.js 16, TypeScript, Tailwind CSS 4, Drizzle ORM." Done.</p>

<h2>2. Coding Conventions</h2>
<p>Tabs or spaces? Named exports or default? Functional components only? Put it here. Claude Code follows whatever you write. If you don't write it, you get a coin flip every time.</p>

<h2>3. File Structure Map</h2>
<p>Tell Claude Code where things live. <code>src/app/</code> for routes, <code>src/components/</code> for UI, <code>src/lib/</code> for utilities. It stops creating files in random places.</p>

<h2>4. Communication Style</h2>
<p>This is the underrated one. "Be direct. No fluff. Code first, explain only if asked." Or "explain your reasoning step by step." Claude Code adapts to whatever voice you want.</p>

<h2>5. Build and Run Commands</h2>
<p>List your dev server command, build command, test command, and deploy command. Claude Code can then run them without asking you what to type.</p>

<h2>6. Session Lifecycle</h2>
<p>Tell Claude Code what to do at the start and end of each session. "Read the latest handoff. Check git status. At the end, write a handoff to <code>.claude/handoffs/</code>." This is how you get continuity.</p>

<h2>7. Forbidden Patterns</h2>
<p>What should Claude Code NEVER do? "Never use <code>any</code> type. Never suppress lint rules. Never commit directly to main." Guardrails prevent disasters before they happen.</p>

<p>Start with these 7. Add more as you discover your own patterns. The <a href="/docs/foundations/claude-md">CLAUDE.md deep dive</a> covers the full five-layer architecture.</p>`,
  },
  {
    slug: "5-signs-you-should-upgrade-to-claude-max",
    title: "5 Signs You Should Upgrade to Claude Max",
    description: "Not sure if Claude Max is worth it? If any of these 5 things sound familiar, you're leaving serious value on the table.",
    date: "2026-03-27",
    author: "Shadman Rahman",
    tags: ["claude-code", "cost", "listicle"],
    content: `<img src="/blog-hero-5-signs-you-should-upgrade-to-claude-max.png" alt="Watercolor illustration for: 5 signs you should upgrade to claude max" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Claude Pro works fine for casual use. But if you've hit any of these walls, Max pays for itself in a week.</p>

<h2>1. You Hit Rate Limits During Deep Work</h2>
<p>Nothing kills flow state like a "please wait" message in the middle of a refactor. If you're hitting limits more than twice a week, you're losing more in productivity than Max costs.</p>

<h2>2. You Run Multi-File Refactors Regularly</h2>
<p>Big refactors eat context fast. Pro's limits mean you either rush the job or split it across sessions and lose context. Max gives you the runway to do it properly in one shot.</p>

<h2>3. You Use Sub-Agents or Parallel Tasks</h2>
<p>Running a code reviewer agent alongside a test writer agent alongside your main session? That burns through allocation fast. Max makes multi-agent workflows actually viable.</p>

<h2>4. Your Sessions Regularly Exceed 30 Minutes</h2>
<p>If your average session is a quick question, Pro is fine. But if you're doing architecture discussions, debugging complex issues, or building features end-to-end, those long sessions need Max-level capacity.</p>

<h2>5. You've Started Rationing Your Prompts</h2>
<p>This is the biggest red flag. If you're thinking "should I ask Claude this or save my allocation?", you're optimizing for the wrong thing. Your time is worth more than the subscription difference.</p>

<h2>The Math</h2>
<p>Max is $100/month more than Pro. If it saves you 2 hours per week (it will), that's roughly $12.50 per hour saved. Most developers bill 10x that. It's not even close.</p>

<p>Check the <a href="/docs/foundations/installation">installation guide</a> for setup details and the <a href="/docs/foundations/cost-optimization">cost management guide</a> for tips on maximizing your plan.</p>`,
  },
  {
    slug: "8-ways-pms-use-claude-code-without-writing-code",
    title: "8 Ways PMs Use Claude Code Without Writing a Single Line of Code",
    seoTitle: "Claude Code for PMs: 8 Ways to Use It Without Writing Code",
    description: "Claude Code isn't just for developers. Here are 8 workflows product managers use daily that don't involve touching code.",
    date: "2026-03-27",
    author: "Shadman Rahman",
    tags: ["pm", "productivity", "listicle", "non-technical"],
    content: `<img src="/blog-hero-8-ways-pms-use-claude-code-without-writing-code.png" alt="Watercolor illustration for: 8 ways pms use claude code without writing code" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Claude Code has "code" in the name. Misleading. Half the power is in workflows that have nothing to do with writing code. Here's how PMs are using it.</p>

<h2>1. Meeting Note Extraction</h2>
<p>Paste your meeting transcript, get structured action items, decisions, and follow-ups. One prompt replaces 20 minutes of manual note cleanup.</p>

<h2>2. PRD Generation</h2>
<p>Describe a feature in plain English. Claude Code drafts a full PRD with user stories, acceptance criteria, and edge cases. You edit instead of writing from scratch.</p>

<h2>3. Competitive Analysis</h2>
<p>Point it at competitor docs, changelogs, or landing pages. Get a structured comparison table in minutes. Way faster than doing it manually in a spreadsheet.</p>

<h2>4. Jira Ticket Writing</h2>
<p>Describe what you need built. Claude Code writes the ticket with description, acceptance criteria, and technical hints your devs will actually appreciate.</p>

<h2>5. Stakeholder Email Drafting</h2>
<p>Feed it context about a project update. Get a clear, concise stakeholder email that hits the right tone. Skip the 30-minute wordsmithing session.</p>

<h2>6. Data Analysis from CSV</h2>
<p>Drop a CSV export into the conversation. Ask for trends, anomalies, or summaries. Claude Code reads the data and gives you insights without a single SQL query.</p>

<h2>7. Sprint Retro Summaries</h2>
<p>Paste the retro board output. Get a clean summary with themes, action items, and patterns across multiple sprints. Your eng manager will love you.</p>

<h2>8. Technical Doc Translation</h2>
<p>Dev team wrote an ADR full of jargon? Ask Claude Code to translate it to PM-speak. Understand the tradeoffs without pretending you know what "eventual consistency" means.</p>

<p>The trick is setting up your <a href="/docs/foundations/claude-md">CLAUDE.md</a> with your PM context, including your projects, your stakeholders, and your communication style. Then every one of these workflows gets even better.</p>`,
  },
  {
    slug: "6-autonomous-loop-ideas-to-run-overnight",
    title: "6 Autonomous Loop Ideas to Run While You Sleep",
    description: "Set up Claude Code to work while you sleep. These 6 autonomous loop patterns handle the tedious work so morning-you has a head start.",
    date: "2026-03-27",
    author: "Shadman Rahman",
    tags: ["autonomous", "advanced", "listicle", "automation"],
    content: `<img src="/blog-hero-6-autonomous-loop-ideas-to-run-overnight.png" alt="Watercolor illustration for: 6 autonomous loop ideas to run overnight" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>The most underused Claude Code feature is autonomous loops. Set it up before bed, wake up to completed work. Here are 6 ideas worth trying.</p>

<h2>1. Test Coverage Gap Filler</h2>
<p>Point it at your repo with the prompt: "Find all files under 80% test coverage and write missing tests." It works through file by file, running tests after each one. Wake up to a green CI pipeline.</p>

<h2>2. Dependency Audit and Update</h2>
<p>Run a loop that checks for outdated dependencies, updates them one at a time, runs tests, and rolls back if anything breaks. Safe, methodical, and boring. Perfect for a machine.</p>

<h2>3. Documentation Generator</h2>
<p>Point it at your undocumented functions with: "Add JSDoc to every exported function missing documentation." It reads the code, infers the purpose, and writes accurate docs. Review in the morning.</p>

<h2>4. Lint and Fix Sweep</h2>
<p>Got 200 lint warnings you've been ignoring? Set up a loop: "Fix one lint warning, run tests, commit if green, move to next." You wake up to a clean codebase and a tidy git history.</p>

<h2>5. Migration Script Runner</h2>
<p>Migrating from one pattern to another (class components to hooks, REST to tRPC, etc.)? Set up the pattern and let it work through every file overnight. Review the PR in the morning.</p>

<h2>6. Security Scan and Patch</h2>
<p>Run a security audit, then have Claude Code fix the low-hanging fruit, like outdated packages with known CVEs, missing input validation, and hardcoded strings that should be env vars.</p>

<h2>Setting It Up</h2>
<p>Use <code>claude -p</code> in headless mode with your prompt piped in. Add a stop condition (max iterations, time limit, or a STOP file). Read the <a href="/docs/patterns/autonomous-loops">autonomous loops guide</a> for the full setup pattern.</p>

<p>The compound effect here is wild. One overnight loop per week means 52 automated work sessions per year. That's a full quarter of free engineering work.</p>`,
  },
  {
    slug: "12-slash-commands-that-save-hours-per-week",
    title: "12 Slash Commands That Save Hours Per Week",
    description: "Custom slash commands are Claude Code's secret weapon. These 12 examples show what's possible when you stop typing the same prompts over and over.",
    date: "2026-03-28",
    author: "Shadman Rahman",
    tags: ["shortcuts", "tips", "listicle", "productivity"],
    content: `<img src="/blog-hero-12-slash-commands-that-save-hours-per-week.png" alt="Watercolor illustration for: 12 slash commands that save hours per week" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>If you're typing the same prompt more than twice, it should be a slash command. Here are 12 that real teams are using to save hours every week.</p>

<h2>1. /review</h2>
<p>Runs a code review on staged changes. Checks for security issues, performance problems, and style violations. One command replaces a 15-minute manual review.</p>

<h2>2. /test</h2>
<p>Generates tests for the current file. Reads the code, infers edge cases, writes tests. You review instead of writing from scratch.</p>

<h2>3. /deploy</h2>
<p>Runs your full deploy pipeline : build, test, lint, push. One command. No forgetting steps.</p>

<h2>4. /morning</h2>
<p>Reads your latest handoff, checks git status, shows open PRs and failing CI. Your entire daily standup context in 10 seconds.</p>

<h2>5. /refactor</h2>
<p>Analyzes a file for code smells and suggests improvements. Accept them one by one or all at once. Refactoring without the mental overhead.</p>

<h2>6. /ticket</h2>
<p>Creates a Jira/Linear ticket from a description. Formats it properly, adds acceptance criteria, and even suggests labels. PMs love this one.</p>

<h2>7. /explain</h2>
<p>Explains a complex function or file in plain English. Perfect for onboarding or revisiting code you wrote 6 months ago and no longer understand.</p>

<h2>8. /migrate</h2>
<p>Applies a migration pattern across matching files. "Convert all class components to functional" or "replace axios with fetch." Batch operations made safe.</p>

<h2>9. /handoff</h2>
<p>Writes a structured handoff document capturing what you did, what's left, and any blockers. Future-you will be grateful.</p>

<h2>10. /pr</h2>
<p>Creates a pull request with auto-generated title, description, and test plan from your commits. The PR description problem, solved.</p>

<h2>11. /debug</h2>
<p>Reads the error, checks recent changes, suggests fixes. Cuts the "stare at the stack trace" phase from 20 minutes to 2.</p>

<h2>12. /cleanup</h2>
<p>Finds dead code, unused imports, and orphaned files. Keeps your repo lean without the fear of accidentally deleting something important.</p>

<p>Building these is trivial. Just markdown files in <code>.claude/commands/</code>. The <a href="/docs/patterns/skills">slash commands guide</a> shows you exactly how.</p>`,
  },
  {
    slug: "4-mcp-servers-every-developer-should-connect",
    title: "4 MCP Servers Every Developer Should Connect First",
    description: "MCP turns Claude Code from a coding assistant into an orchestration layer. Start with these 4 servers and you'll never go back.",
    date: "2026-03-28",
    author: "Shadman Rahman",
    tags: ["mcp", "tutorial", "listicle"],
    content: `<img src="/blog-hero-4-mcp-servers-every-developer-should-connect.png" alt="Watercolor illustration for: 4 mcp servers every developer should connect" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>The Model Context Protocol is what separates "Claude Code the chatbot" from "Claude Code the operating system." These 4 MCP servers are the foundation.</p>

<h2>1. GitHub MCP Server</h2>
<p>Read issues, create PRs, search code across repos, and manage releases, all from your Claude Code session. No more switching to the browser to check PR comments. Your entire GitHub workflow lives in one place.</p>

<h2>2. Playwright Browser Automation</h2>
<p>Claude Code can now control a browser. Navigate pages, click buttons, fill forms, take screenshots. Use it for E2E testing, visual verification, or scraping data you need for analysis. It's like Selenium but you describe what you want in English.</p>

<h2>3. Database MCP (Postgres/Redis)</h2>
<p>Connect your database and Claude Code can query it directly. Debug data issues, generate reports, and verify migrations without leaving your terminal. Just make sure you're connecting to dev, not prod. Obviously.</p>

<h2>4. Slack MCP Server</h2>
<p>Search messages, read channels, even send updates, all from Claude Code. Perfect for pulling context from team discussions into your coding session. "What did the team decide about the auth flow?" becomes a real query, not a memory test.</p>

<h2>Setting Up Your First MCP Server</h2>
<p>Add a <code>.mcp.json</code> file to your project root with the server configuration. Claude Code detects it automatically on next session start. No restart, no install, no drama.</p>

<p>Once you have these 4 connected, Claude Code becomes the single interface for your entire development workflow. Read the full <a href="/docs/patterns/mcp-servers">MCP deep dive</a> for configuration examples and advanced patterns.</p>`,
  },
  {
    slug: "9-mistakes-killing-your-claude-code-productivity",
    title: "9 Mistakes Killing Your Claude Code Productivity",
    description: "You might be sabotaging your own Claude Code experience without realizing it. These 9 common mistakes are easy to fix once you spot them.",
    date: "2026-03-28",
    author: "Shadman Rahman",
    tags: ["claude-code", "tips", "listicle", "productivity"],
    content: `<img src="/blog-hero-9-mistakes-killing-your-claude-code-productivity.png" alt="Watercolor illustration for: 9 mistakes killing your claude code productivity" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Most people blame Claude Code when they get bad results. But 9 times out of 10, it's a workflow problem, not a tool problem. Here's what you're probably doing wrong.</p>

<h2>1. No CLAUDE.md File</h2>
<p>This is the number one productivity killer. Every session starts blind. Claude guesses your stack, your style, your preferences. It guesses wrong. Fix this in 5 minutes.</p>

<h2>2. Prompts That Are Too Vague</h2>
<p>"Make this better" is not a prompt. "Refactor this function to reduce cyclomatic complexity and add error handling for the API call on line 23" is a prompt. Specificity wins.</p>

<h2>3. Not Using Extended Thinking</h2>
<p>For complex problems, extended thinking is the difference between a surface-level answer and genuine reasoning. Toggle it with <code>Option+T</code>. Use it for architecture decisions, debugging, and refactors.</p>

<h2>4. Ignoring the Context Window</h2>
<p>Your session has a context limit. If you dump your entire codebase in and then ask a question, the important stuff gets buried. Be selective. Use <code>/compact</code> when things get long.</p>

<h2>5. One Giant Prompt Instead of a Conversation</h2>
<p>Claude Code is conversational. Start with the goal, review the plan, then iterate. A 500-word prompt trying to specify everything upfront usually produces worse results than a 3-turn conversation.</p>

<h2>6. Never Writing Handoffs</h2>
<p>Every session without a handoff is knowledge lost. Tomorrow's session starts cold. Write a 30-second handoff at the end of each session. Future-you will be irrationally grateful.</p>

<h2>7. Accepting Code Without Reviewing Diffs</h2>
<p>Claude Code shows you diffs for a reason. Blindly accepting everything is how you get subtle bugs, wrong imports, and style violations. Spend 30 seconds reviewing. It's worth it.</p>

<h2>8. Not Using Custom Commands</h2>
<p>If you type the same prompt pattern more than twice, it should be a <a href="/docs/patterns/skills">slash command</a>. "Write tests for this file" becomes <code>/test</code>. "Review my staged changes" becomes <code>/review</code>.</p>

<h2>9. Treating It Like a Search Engine</h2>
<p>Claude Code is a pair programmer, not Google. Give it context, not keywords. Share the file, explain the constraint, describe the outcome you want. The better you brief it, the better it performs.</p>

<p>Fix these 9 mistakes and you'll get more value from Claude Code in a week than most people get in a month. Start with the <a href="/docs/foundations/claude-md">CLAUDE.md guide</a>.</p>`,
  },
  {
    slug: "3-skills-you-can-build-in-under-10-minutes",
    title: "3 Skills You Can Build in Under 10 Minutes",
    description: "Claude Code Skills sound complex. They're not. Here are 3 you can build right now in under 10 minutes each.",
    date: "2026-03-29",
    author: "Shadman Rahman",
    tags: ["skills", "tutorial", "listicle", "automation"],
    content: `<img src="/blog-hero-3-skills-you-can-build-in-under-10-minutes.png" alt="Watercolor illustration for: 3 skills you can build in under 10 minutes" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Skills are just markdown files that teach Claude Code new tricks. No code. No framework. Just instructions in a file. Here are 3 you can build before your coffee gets cold.</p>

<h2>1. The Commit Message Writer</h2>
<p>Create <code>.claude/commands/commit.md</code> with instructions like: "Read the staged diff. Write a conventional commit message. Format: type(scope): description. Keep it under 72 characters. If the change is complex, add a body explaining why." That's it. Now <code>/commit</code> writes perfect commit messages every time.</p>

<h3>Time to build: 3 minutes</h3>

<h2>2. The Bug Report Template</h2>
<p>Create <code>.claude/commands/bug-report.md</code> with: "Ask me to describe the bug. Then generate a structured bug report with: Summary, Steps to Reproduce, Expected Behavior, Actual Behavior, Environment, and Severity. Format as markdown." Now <code>/bug-report</code> produces clean, consistent reports your team can actually use.</p>

<h3>Time to build: 3 minutes</h3>

<h2>3. The Daily Standup Generator</h2>
<p>Create <code>.claude/commands/standup.md</code> with: "Check git log for my commits since yesterday. Check for any open PRs. Read the latest handoff file. Generate a standup update with: What I did, What I'm doing today, Any blockers." Now <code>/standup</code> writes your standup from actual data instead of your foggy morning memory.</p>

<h3>Time to build: 4 minutes</h3>

<h2>The Pattern</h2>
<p>Every skill follows the same structure: describe what Claude Code should do, what inputs to use, and how to format the output. Once you build 3, you'll start seeing skill opportunities everywhere.</p>

<p>The <a href="/docs/patterns/skills">slash commands guide</a> covers the full syntax and more advanced patterns like parameterized skills and multi-step workflows.</p>`,
  },
  {
    slug: "top-5-claude-code-workflows-for-solo-founders",
    title: "Top 5 Claude Code Workflows for Solo Founders",
    description: "When you're the CEO, CTO, PM, and intern all at once, Claude Code becomes your unfair advantage. These 5 workflows are built for the one-person team.",
    date: "2026-03-29",
    author: "Shadman Rahman",
    tags: ["productivity", "pm", "listicle", "story"],
    content: `<img src="/blog-hero-top-5-claude-code-workflows-for-solo-founders.png" alt="Watercolor illustration for: top 5 claude code workflows for solo founders" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Solo founders don't have the luxury of "let me hand this off to the team." You ARE the team. Here are 5 Claude Code workflows that give you back the hours you desperately need.</p>

<h2>1. The Full-Stack Sprint</h2>
<p>Set up your CLAUDE.md with your entire stack. Then run a focused 2-hour session where Claude Code helps you build end-to-end, covering database schema, API routes, frontend components, and tests. One session, one feature, fully shipped. This is the workflow that makes solo founding actually viable in 2026.</p>

<h2>2. The Overnight QA Loop</h2>
<p>Before bed, kick off an autonomous loop that runs your test suite, finds gaps, writes missing tests, and creates a summary. Wake up to a QA report that would've taken your morning. Ship with confidence before lunch.</p>

<h2>3. The Investor Update Writer</h2>
<p>Create a <code>/investor-update</code> command that pulls your recent commits, deployment logs, and any metrics you track. It drafts a clean monthly update with progress, metrics, and next steps. Turns a 2-hour writing task into a 5-minute review.</p>

<h2>4. The Competitive Research Session</h2>
<p>Feed Claude Code your competitors' landing pages, changelogs, and pricing pages. Ask for a structured analysis: what they're doing that you're not, what you do better, where the gaps are. Strategy sessions without the strategy consultant.</p>

<h2>5. The Sunday Architecture Review</h2>
<p>Once a week, have Claude Code review your codebase holistically. "What's the messiest part of this repo? Where are the bottlenecks? What would break first under 10x traffic?" It's like having a senior engineer on retainer for $20/month.</p>

<h2>The Solo Founder Stack</h2>
<p>CLAUDE.md + custom commands + MCP servers + autonomous loops. That's the full stack. Each piece multiplies the others. Together, they're the difference between burning out at month 3 and shipping consistently at month 12.</p>

<p>Start with the <a href="/guide">Interactive Setup Guide</a> and have your full workflow running in under an hour.</p>`,
  },
  {
    slug: "you-dont-need-settings-json-hacks",
    title: "You Don't Need settings.json Hacks to Fix Claude Code",
    description: "A viral tweet says 4 environment variables fix 'nerfed' Claude Code. Here's what actually fixes it: governance, not flags.",
    // Search sends this page ~116 impressions a month for the literal env var
    // CLAUDE_CODE_DISABLE_1M_CONTEXT at position 7.7, and it converted zero
    // clicks, because the authored headline names none of what was searched.
    seoTitle: "CLAUDE_CODE_DISABLE_1M_CONTEXT + 3 Other settings.json Flags",
    seoDescription:
      "What CLAUDE_CODE_DISABLE_1M_CONTEXT and the other viral settings.json flags actually do, which ones change anything, and what to fix instead.",
    date: "2026-04-14",
    author: "Shadman Rahman",
    tags: ["claude-code", "claude-md", "productivity", "settings", "tutorial"],
    content: `<img src="/blog-hero-you-dont-need-settings-json-hacks.png" alt="Watercolor illustration for: you dont need settings json hacks" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>A tweet went viral last week. Over a thousand bookmarks. The claim: Claude Code got "nerfed," and four environment variables in <code>settings.json</code> fix it.</p>

<p>The settings look like this:</p>
<pre><code>{
  "effortLevel": "high",
  "env": {
    "CLAUDE_CODE_DISABLE_1M_CONTEXT": "1",
    "CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING": "1",
    "CLAUDE_CODE_DISABLE_AUTO_MEMORY": "1",
    "CLAUDE_CODE_SUBAGENT_MODEL": "sonnet"
  }
}</code></pre>

<p>Here's the deal: these settings aren't wrong. They do make behavior more consistent. But they're a band-aid, not a fix. They trade flexibility for predictability by disabling features you actually want.</p>

<p>The real problem isn't that Claude Code is nerfed. It's that without clear instructions, Claude Code is guessing. And guessing produces inconsistent results.</p>

<h2>What Those Settings Actually Do</h2>

<p><strong><code>effortLevel: "high"</code></strong> forces extended thinking on every turn. Claude will reason deeply about everything, including tasks that don't need it. You get consistency, but you also burn more tokens on simple git commits and file reads.</p>

<p><strong><code>CLAUDE_CODE_DISABLE_1M_CONTEXT</code></strong> turns off the extended context window. The theory: a smaller window forces more focused output. The trade-off: you hit context compression sooner on long sessions, losing earlier context when you need it most.</p>

<p><strong><code>CLAUDE_CODE_DISABLE_ADAPTIVE_THINKING</code></strong> stops Claude from dynamically adjusting reasoning depth per turn. Every response gets the same thinking budget. Simple question? Same budget. Complex architecture decision? Same budget. Consistent, but wasteful.</p>

<p><strong><code>CLAUDE_CODE_DISABLE_AUTO_MEMORY</code></strong> kills automatic memory between sessions. No corrections remembered, no preferences carried forward. Every session starts from zero again.</p>

<p>See the pattern? Each setting disables intelligence to gain predictability. That's a losing trade when there's a better option.</p>

<h2>The Real Fix: Reduce Ambiguity, Not Features</h2>

<p>The best comment in that viral thread wasn't from the original poster. It was this:</p>
<blockquote><p>"Stability usually comes from less ambiguity, not more tokens."</p></blockquote>

<p>That's the whole insight. Claude Code isn't inconsistent because its features are broken. It's inconsistent because it doesn't know what you want. Tell it clearly, and the "nerfed" feeling disappears.</p>

<p>This is what a <a href="/docs/foundations/claude-md">CLAUDE.md file</a> does. It removes ambiguity at the instruction level instead of removing capability at the settings level.</p>

<h2>Five Layers of Governance</h2>

<p>After running Claude Code daily for months across multiple projects, I've landed on a five-layer system that makes behavior rock-solid without disabling anything.</p>

<h3>Layer 1: Global Rules</h3>
<p>These apply to every project. They live in <code>~/.claude/rules/common/</code> and set your baseline engineering standards.</p>
<ul>
<li><strong>Code quality</strong>: immutability, file size limits, TDD mandatory, security checks</li>
<li><strong>Workflow</strong>: research, plan, test, review, commit. In that order. Every time.</li>
<li><strong>Verification</strong>: "evidence before claims." Run the proof command, read the output, state the claim with evidence. No "this should work."</li>
<li><strong>Model routing</strong>: use Sonnet for routine work, Opus for architecture. Don't burn expensive tokens on git commits.</li>
<li><strong>Debugging</strong>: systematic three-phase process. Hard stop after two failed hypotheses.</li>
</ul>

<h3>Layer 2: Project Rules</h3>
<p>These live in your project directory and specialize the global rules for your specific codebase.</p>
<ul>
<li>Standard patterns (fail fast, trust the system, minimal output)</li>
<li>Git workflow (one branch per epic, humans resolve conflicts)</li>
<li>Path standards (relative paths only in public-facing output)</li>
<li>Testing rules (use the test runner agent, no mocking, always clean up)</li>
</ul>

<h3>Layer 3: CLAUDE.md (The Orchestrator)</h3>
<p>This is the glue layer. It controls what gets loaded and when:</p>
<ul>
<li>Session startup sequence (scan memory index, load relevant shards, check recent handoffs)</li>
<li>Token budget rules (max 2 files in main thread before delegating to a subagent)</li>
<li>File placement (screenshots go here, experiments go there, PM docs go somewhere else)</li>
<li>Boundary rules (nested repos stay independent, runtime state stays out of git)</li>
</ul>
<p>Read the full <a href="/docs/foundations/claude-md">CLAUDE.md guide</a> for setup details.</p>

<h3>Layer 4: Memory System (Persistent Behavioral State)</h3>
<p>This is where corrections become permanent. When you tell Claude Code "don't do X," that correction gets saved to a memory file. Next session reads it. The mistake never repeats.</p>
<p>This is the opposite of disabling auto-memory. Instead of killing the feature, you're making it structured and intentional. A sharded index keeps it lightweight: one-line pointers in the index file, full content in separate shards loaded only when relevant.</p>
<p>Learn how to set this up in the <a href="/docs/foundations/memory-system">memory system guide</a>.</p>

<h3>Layer 5: Session Context (Ephemeral)</h3>
<p>Plans, tasks, and conversation state for the current session. Disposable by default. Anything worth keeping gets promoted to Layer 4.</p>

<h2>The Anti-Bloat Pattern</h2>

<p>The biggest risk with governance files is bloating your context. Every token spent on instructions is a token not spent on your actual work.</p>

<p>The solution: <strong>pointer in the index, content in the doc.</strong></p>

<p>Your memory index file (always loaded) contains one-line pointers, not full content. Each pointer links to a shard file that's only loaded when relevant. A fresh session scanning the index sees what exists but doesn't pay the token cost unless it's actually working on that topic.</p>

<p>Same pattern for your CLAUDE.md. Keep it lean (under 100 lines). Link out to detailed docs. The orchestrator stays lightweight while the full governance system stays accessible.</p>

<p>This is the opposite of what most people do. They stuff everything into one CLAUDE.md, wonder why context gets expensive, and then disable features to compensate. Don't do that. Structure it instead.</p>

<h2>Settings.json Hacks vs. Governance: A Comparison</h2>

<p>Here's what each approach gives you:</p>

<p><strong>The settings.json approach (4 env vars):</strong></p>
<ul>
<li>Consistent reasoning depth (but wasteful on simple tasks)</li>
<li>Predictable context window (but shorter sessions)</li>
<li>No adaptive behavior (stable but rigid)</li>
<li>No memory between sessions (predictable but amnesiac)</li>
</ul>

<p><strong>The governance approach (structured rules + memory):</strong></p>
<ul>
<li>Appropriate reasoning depth per task (model routing)</li>
<li>Full context window with smart token management (subagent strategy)</li>
<li>Clear instructions eliminate guessing (ambiguity removed, not features)</li>
<li>Persistent corrections that compound over time (feedback loops)</li>
</ul>

<p>The settings approach caps out fast. It works for week one. Governance compounds. It gets better every session as your memory system accumulates corrections and your rules cover more edge cases.</p>

<h2>Getting Started</h2>

<p>You don't need all five layers on day one. Start with two things:</p>
<ol>
<li><strong>A CLAUDE.md file</strong>. Run <code>claude /init</code> in your project. Add your stack, conventions, and preferences. Takes 5 minutes. <a href="/docs/foundations/claude-md">Full guide here.</a></li>
<li><strong>A memory directory</strong>. Create <code>memory/</code> in your project. Add "read memory at session start, write corrections to memory" in your CLAUDE.md. Takes 2 minutes. <a href="/docs/foundations/memory-system">Full guide here.</a></li>
</ol>

<p>That's the 80/20. Seven minutes of setup replaces four environment variables and gives you something that actually improves over time.</p>

<p>Don't disable the intelligence. Direct it.</p>`,
  },
  {
    slug: "rules-that-follow-claude-everywhere",
    title: "The Rules That Follow Claude Everywhere",
    description: "CLAUDE.md is project-specific. But some behaviors should follow Claude into every repo you ever open. Here's the layer most people miss.",
    date: "2026-05-06",
    author: "Shadman Rahman",
    tags: ["claude-code", "claude-md", "productivity", "rules"],
    content: `<img src="/blog-hero-universal-rules.png" alt="A figure at a desk with floating ghost-line rule cards above, soft watercolor illustration" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Most people who get serious about Claude Code stop at <a href="/docs/foundations/claude-md">CLAUDE.md</a>. They write a good one for their main project, feel the lift, and call it done.</p>
<p>That's a project-shaped solution to a Claude-shaped problem.</p>
<p>Some of the things you correct Claude on aren't about your project. They're about how Claude writes, how Claude edits, how Claude reports back. Those corrections need to follow it into every repo you ever open. Otherwise you're rewriting the same rules in seven CLAUDE.md files and forgetting to update the eighth.</p>

<h2>The Path Most People Don't Know</h2>
<p>Drop a markdown file in <code>~/.claude/rules/common/</code>. Claude Code loads it on every session, regardless of which project you're in. No CLAUDE.md import, no MCP plumbing, no hook config. Just a file in a folder.</p>
<p>I treat that folder as the rules layer that survives context switches. Project rules go in CLAUDE.md. Universal rules go here.</p>

<h2>What's In Mine</h2>
<p>Seven files. Each one is short. Each one was written after I caught Claude doing something I had to correct three times in a row.</p>
<ol>
<li><code>no-em-dashes.md</code>. Strict. Hook-enforced too, because LLMs love them and I don't.</li>
<li><code>no-ai-slop-writing.md</code>. No clean parallelism, no rhetorical pivots, no "but here's the real thing." The voice has to sound like a person who's annoyed enough to write the thing, not a content marketer.</li>
<li><code>no-hallucination.md</code>. Admit unknowns. Share confidence. Separate verified from inferred. If you're guessing, say so.</li>
<li><code>anti-sycophancy.md</code>. The one I wrote about <a href="/docs/workflows/stop-claude-from-agreeing-with-everything">here</a>. Less cheerleader, more sparring partner. Push back. Bring an alternative when you criticize.</li>
<li><code>ship-and-verify.md</code>. "Ship it" doesn't mean push to main. It means push, confirm the deploy is live, fetch the public URL, grep for the fingerprint of my change, then report back with proof. Until I have bytes from production matching intent, nothing is "shipped."</li>
<li><code>subagent-first.md</code>. Three or more files? Spawn a subagent. Research task? Subagent. The main thread is for decisions, not for reading.</li>
<li><code>surgical-changes.md</code>. The newest one. The reason I'm writing this post.</li>
</ol>

<h2>Why surgical-changes Earned a File of Its Own</h2>
<p>Here's the pattern I kept burning on. I'd ask for a fix on line 42. Claude would fix line 42. It would also "tidy up" the function on line 38. Rename a variable on line 51 because it didn't match the new style. Delete a comment on line 47 it didn't understand.</p>
<p>Each one of those edits was defensible. Together they were a 200-line drive-by refactor that broke two unrelated tests and forced me to spend half an hour with <code>git blame</code> figuring out which change actually mattered.</p>
<p>Karpathy flagged this exact failure mode publicly: LLMs "still sometimes change/remove comments and code they don't sufficiently understand as side effects, even if orthogonal to the task." That's the whole problem in one sentence. The model isn't being malicious. It's pattern-matching on "good engineer cleans up adjacent code" without the context to know which adjacent code is intentional.</p>
<p>The rule is short:</p>
<blockquote>Touch only what you must. Clean up only your own mess. Every changed line must trace to the user's request. If you can't justify the diff line, revert it.</blockquote>
<p>And then the test, which is the part that actually changes behavior:</p>
<blockquote>Read the diff before declaring done. For each line: "does this trace directly to what was asked?" If no, revert it. If unsure, ask before keeping it.</blockquote>
<p>Since I added it, the diffs are smaller. Reviews take less time. The drive-by refactors stopped. Worth the ten minutes it took to write.</p>

<h2>How To Add Yours</h2>
<p>Don't sit down and try to write seven rules from scratch. You'll write theory, not muscle memory. The good rules come from the third time you correct Claude on the same thing.</p>
<p>When that happens, write it down. Drop it in <code>~/.claude/rules/common/</code>. Keep it short. Tell Claude what to do, not just what to avoid. Then watch the next session and see if it sticks.</p>
<p>The CLAUDE.md layer makes Claude useful in your project. The universal rules layer makes Claude usable across every project. Most people only build the first one and wonder why they keep fighting the same fights.</p>`,
  },
  {
    slug: "product-discovery-in-two-days",
    title: "Product Discovery in Two Days Instead of Two Weeks",
    description: "AI compresses the structure of discovery dramatically. But the output is only as rigorous as your ability to judge it. Here's what that means in practice.",
    date: "2026-05-07",
    author: "Shadman Rahman",
    tags: ["claude-code", "product-management", "discovery", "productivity"],
    content: `<img src="/blog-hero-discovery-sprint.png" alt="Watercolor illustration: bearded man at desk with floating cards labelled COMPETITORS, ASSUMPTIONS, EXPERIMENT" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>Two weeks used to be the minimum honest estimate for a product discovery sprint. Not because the research takes that long. Because structuring the thinking takes that long. You need a competitive analysis that finds the real gap, not just a list of features. You need an assumption map that surfaces what you're most wrong about, not just what you believe. You need an experiment design that would actually kill your riskiest assumption if the result came back bad.</p>
<p>That structure is what eats the time. And it's exactly what Claude is good at.</p>
<p>With the right prompts, I can run a full discovery sprint in an afternoon. Competitive analysis, assumption mapping, experiment design. Three hours of focused work, not two weeks of calendar negotiation.</p>
<p>But there's a catch that nobody talks about honestly.</p>

<h2>The Output Is Only as Rigorous as Your Ability to Judge It</h2>
<p>Claude will always find a market gap if you ask it to find one. It will always produce an assumption map. It will write you a crisp XYZ hypothesis with kill criteria and everything. The structure will look right. The logic will be plausible.</p>
<p>What it can't do is know whether the gap it found is real, whether the assumptions it surfaced are the dangerous ones, or whether the experiment it designed would actually produce a decision. That judgment is yours. And if you don't have it, the two-day sprint produces a document that looks like discovery but isn't.</p>
<p>This is the distinction that matters: AI compresses the scaffolding. It doesn't replace the judgment that makes the scaffolding worth building.</p>
<p>Which means the people who benefit most from this aren't people who've never done discovery. They're people who've done it the slow way enough times to recognize when the output is shallow. They use Claude to go faster because they already know what fast-and-wrong looks like.</p>

<h2>What Rigorous Discovery Actually Requires</h2>
<p>Teresa Torres's opportunity solution tree is the clearest framework I know for thinking about this. Before you design a solution, you need to understand the opportunity: what user need or pain exists, why it matters, and what you're betting on about the world.</p>
<p>That bet has eight dimensions of risk. Desirability: do people actually want this? Viability: can the business support it? Feasibility: can you build it? Usability: can users actually use it? And four more that most teams never name explicitly: ethical, safety, legal, data privacy.</p>
<p>Most discovery processes cover the first three. The rest get assumed away.</p>
<p>Claude is genuinely useful for the assumption mapping step because it externalizes what you're taking for granted. When you describe your product idea and ask it to map your assumptions by risk category, it will surface things you didn't know you believed. The unstated assumptions are usually the most dangerous ones.</p>
<p>But it can only surface what you gave it. What you didn't think to mention, it can't flag. That's why the output requires a second pass where you ask: "What am I assuming that I didn't even think to tell you?"</p>

<h2>Where Claude Lies (and How to Catch It)</h2>
<p>Competitive analysis is the most dangerous prompt in the discovery sprint. Ask Claude to find the market gap and it will find one, every time. Because that's what you asked for. It's pattern-matching on your framing, not independently discovering that an opportunity exists.</p>
<p>The antidote is the follow-up: "Steelman the case that this gap doesn't actually exist." Ask it to argue against its own finding. Make it explain why a well-funded competitor might have deliberately left that segment unserved rather than overlooked it. The quality of its pushback tells you how solid the original finding was.</p>
<p>Experiment design is the other place to be careful. Claude will produce clean hypotheses. "We believe X will result in Y for Z users. We'll know we're right when [metric]." Looks great. The problem is the kill criterion: most first-draft kill criteria are too vague to actually produce a decision. "Users don't engage" is not a kill criterion. "Fewer than 15% of users who see the onboarding email click through within 48 hours" is one.</p>
<p>If you can't commit to stopping if the result comes back bad, you don't have an experiment. You have a hope with a timeline.</p>

<h2>The Three-Prompt Workflow</h2>
<p>The discovery sprint I run now has three stages in sequence. Each one builds on the output of the previous one.</p>
<p>Start with <strong>competitive analysis</strong>: map who's in the space, what they're ignoring, and where the underserved segment lives. The key instruction: label everything inferred rather than cited. You want to know the confidence level before you treat it as fact.</p>
<p>Then <strong>assumption mapping</strong> using the eight risk categories. Give Claude your product concept and ask it to surface every assumption you're making. Then manually add the ones it missed. The ones you forgot to mention are the ones most worth testing.</p>
<p>Then <strong>experiment design</strong>: take your highest-priority assumption (high risk, low confidence) and design the smallest test that would give you a real answer. Write the kill criterion before you write the success criterion. If you can't name what would make you stop, you haven't finished the design.</p>
<p>The full prompts and example outputs are in the <a href="/docs/workflows/run-a-product-discovery-sprint">discovery sprint workflow</a>. Start there.</p>

<h2>When Two Days Is Actually Enough</h2>
<p>Two days is enough when the sprint produces a decision, not a document. The question at the end isn't "do we have good discovery artifacts?" It's "do we know what we're testing and what would make us change direction?"</p>
<p>If you can answer that with specifics, the sprint worked. If you have a competitive analysis and an assumption map but no clear experiment and no kill criteria, you have research theater, not discovery. It looks like the two-week version. It produces the same non-answer.</p>
<p>The compression AI enables is real. Use it. But the judgment that makes it valuable has to come from you. That part doesn't get faster until you've done it wrong enough times to recognize what right looks like.</p>`,
  },
  {
    slug: "how-to-use-claude-to-write-excel-formulas",
    title: "How to Use Claude to Write Excel Formulas (No Syntax Knowledge Required)",
    seoTitle: "Write Excel Formulas With Claude, No Syntax Knowledge Needed",
    description: "You describe what you want to calculate in plain English. Claude writes the formula. It works every time, including debugging errors you don't understand.",
    date: "2026-05-16",
    author: "Shadman Rahman",
    tags: ["productivity", "workflow", "tutorial"],
    content: `<img src="/blog-hero-how-to-use-claude-to-write-excel-formulas.png" alt="Watercolor illustration of a laptop with a spreadsheet open, formula visible in the formula bar, afternoon lamplight" style="width:100%;border-radius:14px;margin-bottom:2rem;" /><p>I used to spend 20 minutes on Stack Overflow every time I needed an Excel formula more complex than SUM. Search, find something close, adapt it, break it, search again. You know the loop.</p>
<p>Then I tried asking Claude instead. That was it. I haven't opened a formula help page since.</p>

<h2>Claude Writes the Formula for Your Exact Columns</h2>
<p>When you search for "Excel VLOOKUP with multiple conditions," you get generic answers. When you tell Claude "I have columns A (Date), B (Sales Rep), C (Region), D (Revenue) and I want to calculate the total revenue for each rep only in the North region," you get a formula written for your exact spreadsheet.</p>
<p>The difference is context. Claude doesn't need you to know what the formula is called. You describe the outcome you want, and it figures out the formula.</p>

<h2>The Prompt That Works</h2>
<p>There is one format that produces a usable formula almost every time:</p>
<blockquote>
<p><strong>I have an Excel spreadsheet with these columns: [list your columns]. I want a formula in column [X] that [describe what you want to calculate]. [Include any conditions or rules that apply.]</strong></p>
</blockquote>
<p>Concrete example: "I have an Excel spreadsheet with these columns: A=Employee Name, B=Department, C=Monthly Sales, D=Target. I want a formula in column E that calculates each employee's performance percentage (actual vs target) and flags anyone below 80% with the word REVIEW and everyone else with MET."</p>
<p>Claude will write the IF/IFS formula, explain how each part works, and usually offer a cleaner alternative if one exists.</p>

<h2>When the Formula Breaks</h2>
<p>Excel errors look terrifying. #REF!, #VALUE!, #N/A. They're not. Just copy the error and paste it back to Claude:</p>
<blockquote>
<p>"I used this formula and I'm getting a #VALUE! error. Here's the formula: [paste it]. My columns are [describe them]. What's wrong?"</p>
</blockquote>
<p>Claude debugs Excel errors faster than any forum. It knows that #VALUE! usually means a text cell in a range that expects numbers, for instance. It'll tell you exactly which cell is the problem and how to fix it.</p>

<h2>Complex Formulas Claude Handles Well</h2>
<ul>
<li>VLOOKUP and XLOOKUP with multiple conditions</li>
<li>SUMIF and SUMIFS across multiple criteria</li>
<li>Nested IF statements with complex logic</li>
<li>INDEX/MATCH combinations</li>
<li>Date calculations and DATEDIF formulas</li>
<li>Array formulas for cross-sheet lookups</li>
<li>Commission calculators with tiered rates</li>
</ul>

<h2>The One Thing That Trips People Up</h2>
<p>Not telling Claude your column names. "Give me a commission formula" is not enough. "Give me a commission formula where column D is the sale amount and commission is 8% under $5,000 and 12% for $5,000 or more, displayed in column E" produces something you can actually paste in.</p>
<p>The more specific you are about your exact spreadsheet, the less editing the formula needs.</p>

<h2>Where to Start</h2>
<p>The step-by-step guide is at <a href="/for-microsoft/create-excel-formulas-with-claude">Claude for Excel: Write Formulas Without Knowing Excel Syntax</a>. It covers the full workflow from simple formulas to debugging, with the exact prompts to use at each step.</p>`,
  },
  {
    slug: "how-to-use-claude-in-chrome-browser",
    title: "I Run Claude in Chrome All Day. Here's My Exact Workflow.",
    description: "No extension or setup needed: Claude.ai runs in a browser tab. How I use it through the day alongside Gmail, Google Docs and everything else.",
    date: "2026-05-16",
    author: "Shadman Rahman",
    tags: ["productivity", "workflow"],
    content: `<img src="/blog-hero-how-to-use-claude-in-chrome-browser.png" alt="Watercolor illustration of a browser window with tabs, one showing a Claude chat panel, soft morning light" style="width:100%;border-radius:14px;margin-bottom:2rem;" /><p>I have Claude open in Chrome almost every hour I'm working. Not because I'm doing anything technical. Because it's faster than thinking alone for most things I write.</p>
<p>The setup is genuinely nothing: claude.ai in a pinned tab. That's it. No extensions required to get started. Here's how it actually fits into a day.</p>

<h2>The Tab Setup</h2>
<p>I keep claude.ai pinned in Chrome so it's always one click away. When I'm working in Gmail, Google Docs, or any other browser tab, Claude is one click to the left. The workflow is: notice I need something written, click Claude, describe it, copy the output, come back.</p>
<p>The context switch takes about 5 seconds. The draft takes about 10. Most things I'd have spent 15 minutes on take under 2 minutes now.</p>

<h2>What I Actually Use It For in the Browser</h2>
<p><strong>Emails I've been avoiding:</strong> The ones where I'm not sure how to phrase something. I open Claude, describe the situation, explain what I want the recipient to do, and get a draft. I edit it before sending. It's not the final word, it's the starting point that removes the blank-page problem.</p>
<p><strong>Summarising long articles:</strong> When a report or article is longer than I have time for, I select all (Ctrl+A), copy, paste into Claude with a prompt asking for the 5 key points. Takes 30 seconds. I've started doing this for any article over 800 words.</p>
<p><strong>Research prep:</strong> Before meetings with clients or in industries I don't know well, I give Claude the context and ask for a briefing. Who are the players, what's the jargon, what are the current problems, what questions should I be asking. It's not a substitute for real research, but it gets me from zero to credible in under 20 minutes.</p>
<p><strong>Google Docs drafting:</strong> I keep Claude and Docs open side by side. Describe what I'm writing, get a draft, paste it in, edit from there. The edit is faster than the draft for me, so this has genuinely cut my document writing time in half.</p>

<h2>When the Extension Makes Sense</h2>
<p>The pinned tab workflow covers 90% of what I do. The Chrome extension adds value when you want Claude accessible on a page without switching tabs at all. If you're reading through a long report and want to highlight a section and immediately ask Claude to explain it, the extension makes that seamless.</p>
<p>I use the extension for reading-heavy days. The tab for writing-heavy days.</p>

<h2>The Prompt That Changes Everything</h2>
<p>Most people use Claude like a search engine: they type a query and expect an answer. The better mental model is a colleague who's just walked into the room.</p>
<p>Instead of: "write an email about the project delay"</p>
<p>Try: "I need to email my team about a 2-week project delay. The reason is late feedback from a stakeholder. I want to acknowledge it directly, explain without making excuses, give the new timeline, and leave them feeling confident we'll deliver. Tone: direct and reassuring. Under 200 words."</p>
<p>The second prompt takes 20 extra seconds to write and produces something you'd actually send.</p>

<h2>Start Here</h2>
<p>If you're new to using Claude in Chrome, the <a href="/for-chrome/get-started-with-claude-in-your-browser">getting started guide</a> covers the first 5 minutes from sign-up to first useful output. The <a href="/for-chrome">full Chrome section</a> has 6 guides covering everything from browser basics to running Claude alongside Gmail and Google Docs.</p>`,
  },
  {
    slug: "claude-for-teachers-reclaim-planning-time",
    title: "Claude for Teachers: Reclaim 5 Hours a Week",
    description: "Lesson plans, quiz questions, rubrics, student feedback, parent emails. Teachers spend hours on work that isn't teaching. Claude handles the paperwork.",
    date: "2026-05-16",
    author: "Shadman Rahman",
    tags: ["productivity", "tutorial"],
    content: `<img src="/blog-hero-claude-for-teachers-reclaim-planning-time.png" alt="Watercolor illustration of a teacher's desk with lesson plan book, marking pen, essays, and coffee, warm classroom light" style="width:100%;border-radius:14px;margin-bottom:2rem;" /><p>I've talked to a lot of teachers about what their week looks like. The number that comes up over and over: 5 to 10 hours a week on tasks that aren't teaching. Lesson plans, quiz generation, rubrics, feedback comments, parent emails. Planning work that takes the same amount of time regardless of whether you've taught for 2 years or 20.</p>
<p>Claude doesn't replace any of the actual teaching. It handles the paperwork so you can spend more time on the room.</p>

<h2>The Five Things Teachers Use It For</h2>
<p><strong>Lesson plans:</strong> Give Claude the topic, year group, prior knowledge, learning objective, and time breakdown. It writes a structured lesson plan you can actually use. The plan needs reviewing and adjusting for your specific class, but the structure is there. What used to take 45 minutes takes 5.</p>
<p><strong>Quiz and test questions:</strong> Specify the topic, year group, question types (MCQ, short answer, extended), and difficulty distribution across Bloom's taxonomy. Claude generates a question bank in the format you ask for. Ask it to also write the marking guide and you'll have everything you need in one session.</p>
<p><strong>Grading rubrics:</strong> Tell Claude the assignment, the year group, the assessment criteria and their weightings, and how many performance levels you need. It produces a rubric you can share with students before they submit. Clear, consistent, and defensible.</p>
<p><strong>Student feedback:</strong> This is the biggest time saving. You don't need to write full feedback for every student. Write your shorthand notes as you read each piece, then paste them into Claude with a word count and tone instruction. It turns "strong intro, weak para 3, no evidence, conclusion doesn't close the loop" into 150 words of specific, actionable feedback. You still review it. But you're editing, not writing from scratch.</p>
<p><strong>Parent emails:</strong> The ones where you're not sure how to word the concern without it coming across wrong. Describe the situation, what you want the parent to know, what outcome you're hoping for, and the tone. Claude drafts it. You review and personalise before sending.</p>

<h2>The Prompt Difference</h2>
<p>The thing that makes Claude useful for teaching tasks versus generic is specificity. "Write a lesson plan about fractions" produces a generic plan you'd have to rewrite. "Write a 45-minute Year 5 maths lesson introducing equivalent fractions for the first time, for students who can already add fractions with the same denominator, with a 5-minute warm-up, 15-minute direct instruction, 15-minute guided practice, and an exit ticket" produces something teachable.</p>
<p>The more Claude knows about your students, your subject, and your context, the more useful the output.</p>

<h2>What Claude Cannot Do</h2>
<p>It doesn't know your students. You know that one student who needs the scaffold framed as a choice rather than a support because they'll refuse it otherwise. You know which parent needs a phone call before the email. You know which topic your class struggled with last term that this one builds on.</p>
<p>The judgment about what this class needs is yours. Claude just removes the blank-page work so you have more capacity to apply that judgment.</p>

<h2>The Guides</h2>
<p>The <a href="/for-teachers">Claude for Teachers section</a> has 6 step-by-step guides covering each of these tasks with the exact prompts to use. Start with <a href="/for-teachers/write-lesson-plans-with-claude">lesson planning</a> and you'll have the first plan done before you finish reading it.</p>`,
  },
  {
    slug: "stating-a-rule-twice-does-not-help",
    title: "Stating a Rule Twice Does Not Make Claude Follow It",
    description: "I counted rule violations across 745 of my Claude Code sessions. Repetition changed nothing; conflict between rules explained almost everything.",
    date: "2026-08-17",
    author: "Shadman Rahman",
    tags: ["claude-code", "claude-md", "hooks", "productivity"],
    content: `<img src="/blog-hero-stating-a-rule-twice-does-not-help.png" alt="Watercolor illustration for: stating a rule twice does not help" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>When a rule in your <code>CLAUDE.md</code> keeps getting ignored, the reflex is to say it again. Put it in bold. Add it to a second file. Write "CRITICAL" in front of it.</p>

<p>I did all three, for months. Then I counted, and repetition turned out to have no measurable effect at all. What did predict whether a rule got followed was whether another rule contradicted it.</p>

<p>Here is the counting, and the script so you can run it against your own sessions.</p>

<h2>If you are new here, this is what a rule file is</h2>
<p><code>CLAUDE.md</code> is a plain text file Claude Code reads at the start of every session. You write your project conventions and preferences in it. There is a project one in your repo and a personal one at <code>~/.claude/CLAUDE.md</code>, and both get loaded automatically every time. The <a href="/docs/foundations/claude-md">CLAUDE.md guide</a> covers the full five-layer setup.</p>

<p>Mine had grown to twelve files and 927 lines. If yours is thirty lines, most of this post is a warning about a problem you do not have yet, and you can skip to the last section.</p>

<h2>The method, so you can repeat it</h2>
<p>Claude Code already writes every session to disk as JSONL, one file per session, under <code>~/.claude/projects/</code>. You almost certainly have hundreds sitting there right now. Nothing to export or install.</p>

<p>Pick a rule with a literal string test. Mine was "never use an em dash." Then count how often it was broken:</p>
<pre><code>import glob, json, os

files = glob.glob(os.path.expanduser("~/.claude/projects/*/*.jsonl"))
hits = total = 0
BANNED = chr(0x2014)      # the character this rule forbids: an em dash

for f in files:
    with open(f, errors="ignore") as fh:
        for line in fh:
            try:
                d = json.loads(line)
            except Exception:
                continue
            m = d.get("message") or {}
            if m.get("role") != "assistant":
                continue
            c = m.get("content")
            txt = c if isinstance(c, str) else "".join(
                b.get("text", "") for b in c if isinstance(b, dict))
            if not txt.strip():
                continue
            total += 1
            if BANNED in txt:
                hits += 1

print(f"{hits} of {total} assistant replies ({hits/total:.1%})")</code></pre>

<p>Swap <code>BANNED</code> for whatever string your rule forbids. That is the whole technique. Everything below came out of running variations of it over 745 sessions.</p>

<h2>Repetition bought nothing</h2>
<p>I picked nine rules I could count mechanically: banned words, banned openers, answer length, em dashes. For each one I counted how many times it was stated across my always-loaded files, and how often it was broken.</p>

<p>Five of the nine sat at exactly zero violations. Four of those five were stated once.</p>

<p>The rules I had repeated most were not the best-behaved ones. They were roughly average. (The correlation came out at +0.167 across nine rules, which is far too small a sample to publish as a result. I am not claiming a measured relationship. I am saying the strong effect I expected to find was not there, and nine rules was enough to see that much.)</p>

<p>Saying it twice mostly produced a second copy that drifted from the first.</p>

<h2>Conflict was the variable</h2>
<p>Twelve files, 21 cross-references between them, only 2 of which pointed both ways. Lined up against the violation counts, one pattern was clean enough that I stopped looking for others.</p>

<p>Every rule at zero violations had no conflicting sibling. Every badly-broken rule had one.</p>

<p>My clearest case had been sitting there for months. One rule said no sentence over 20 words. A separate hook flagged flat sentence rhythm below a variation floor. Obeying the first guarantees failing the second. I simulated it using the hook's own code against its own population: splitting every sentence at 20 words dropped median rhythm variation from 0.566 to 0.312, and put 98.9% of replies under the floor the hook enforces.</p>

<p>One rule was manufacturing the exact defect the other rule existed to catch.</p>

<h2>Moving a rule into an on-demand file kills it</h2>
<p>Two days before all this I had done the sensible-sounding thing. Pulled a rule out of the always-loaded layer into a separate file, to be read when relevant.</p>

<p>That file had been read 0 times in 746 sessions.</p>

<p>Same story with skills. Two invocations against 264 writes to the file types they cover.</p>

<p>Extraction does not make a rule lighter. It moves it from weakly followed to never read. Either a rule is worth always-loading or it is worth deleting.</p>

<h2>The part that generalises past Claude Code</h2>
<p>Three places in my setup claimed a control that did not exist.</p>

<p>My notes said em dashes were hook-enforced, conversation included. The hook was <code>PreToolUse</code> on Write and Edit. It had never seen a chat reply in its life. Files on disk sat at 4 to 7%. Chat replies sat at 14.3%. The write hook worked perfectly, nothing watched the other surface, and my own config told me it was covered, so I never looked.</p>

<p>That hook is still running. It blocked the draft of this post three times before I worked out that the code sample above contains the exact character it bans, which is why the sample builds it with <code>chr()</code>.</p>

<p>The one worth checking on your own setup: a verification hook was catching real problems and exiting 0. Its log held 30 findings. Exit 0 sends nothing back to the model, so all 30 were caught and none delivered. Blocking hooks need to exit 2. The <a href="/docs/patterns/hooks">hooks guide</a> covers the exit codes.</p>

<p>Bloat costs tokens. A control you believe in that does not exist stops you looking.</p>

<h2>What to actually do</h2>
<p>If your rule stack is small, under about a hundred lines, you do not have a duplication problem yet. One thing still applies: check that any hook you rely on is wired to the surface you think it covers. That is a five-minute read of your <code>settings.json</code>, and it is where my worst findings were.</p>

<p>If your stack is large:</p>
<ul>
<li>State each rule once. Delete every duplicate, including the ones written in different words.</li>
<li>Before adding a rule, look for the sibling it will fight.</li>
<li>If a hook can check it, write the hook and delete the prose. Rules naming a literal string got near-perfect compliance. Rules describing an abstract pattern showed no measurable effect.</li>
<li>No new rule in the same session as the failure that motivated it. One bad session is a sample of one.</li>
</ul>

<p>Three rule files have ever been retired from my stack, the last on 16 June. That is the real problem with instruction stacks. Everyone has a test for adding a rule and nobody has one for removing it.</p>

<h2>Caveats</h2>
<p>One person's machine, one person's usage, which skews to long agentic sessions and writing rather than pure coding. Half those rule files were two days old when I measured them, so their numbers are thin. The nine-rule sample is too small for the correlation to mean anything on its own, which is why the section above leads with the counts instead.</p>

<p>What holds regardless is that the counting was cheap. The script above runs in seconds against sessions you already have. Before you trim your <code>CLAUDE.md</code> by feel, spend ten minutes finding out which rules are actually being broken. In my case the file was not too big. It was arguing with itself.</p>`,
  },
  {
    slug: "claude-5-prompting-rules-fact-check",
    title: "I Fact-Checked the Viral Claude 5 Prompting Video Against Anthropic's Docs",
    seoTitle: "Claude 5 Prompting Rules Fact-Checked Against Anthropic Docs",
    description: "A video called these \"the secret rules Anthropic's team uses\" for Opus 5 and Fable 5. I read the actual docs. Five rules held up word for word. Two didn't.",
    date: "2026-09-03",
    author: "Shadman Rahman",
    tags: ["claude-code", "claude-md", "opus-5", "fable-5", "prompting"],
    content: `<img src="/blog-hero-claude-5-prompting-rules-fact-check.png" alt="Watercolor illustration for: claude 5 prompting rules fact check" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p>A video showed up in my feed this week titled something like "7 rules for prompting Claude 5 models, the ones Anthropic's own team actually uses." Bold claim. Ninety seconds later I had it open next to Anthropic's actual prompting docs, because "the team actually uses" is a specific claim, and specific claims are checkable.</p>

<p>Five of the seven held up almost word for word. Two didn't. Here's the receipts, and the two things worth fixing in your own <code>CLAUDE.md</code> today.</p>

<h2>What actually checks out</h2>
<p>Anthropic's own docs for Opus 5 say the model "performs best when given the complete task specification up front and left to run." That's the video's rule one, and it's real. Stop breaking a task into five prompts if you can write the whole brief once.</p>

<p>Rule three, state the intent behind a request, is a direct lift. Anthropic's Fable 5 doc gives this exact template:</p>
<blockquote>"I'm working on [the larger task] for [who it's for]. They need [what the output enables]. With that in mind: [request]."</blockquote>

<p>Rule five, swap "don't do X" for a positive instruction, is in the general prompting guide, not even a Claude 5-specific tip: "Tell Claude what to do instead of what not to do." That one predates the current model generation. It's just still true.</p>

<p>Rule seven, fixing a verbose or jargon-heavy voice with a short system prompt, is close to a copy of Anthropic's own Opus 5 sample: "Keep responses focused, brief, and concise... give a high-level summary unless an in-depth explanation is specifically requested." If your Claude sounds like a consultant, that's the line to add.</p>

<h2>What didn't check out</h2>
<p>Rule six, never ask Claude to double-check itself, is presented as a Claude 5 rule. It's actually an Opus 5 rule, and the docs are specific about why: Opus 5 verifies its own work without being told to, so a leftover "double-check your answer" instruction from an old prompt just adds tokens for a pass the model was already going to run. The general prompting guide still recommends asking for self-checks by default. Opus 5 is named as the one documented exception, not the new rule for every model.</p>

<p>The "interview me" and "rule rewriter" skills the video credits to Anthropic aren't Anthropic artifacts. They're the creator's own tooling, built on a real idea: the Fable 5 docs do say let the model scope a hard task and ask clarifying questions before it runs. Useful pattern, but not an official skill under that name.</p>

<h2>Why this is worth ten minutes</h2>
<p>The real news here isn't the video. It's that a chunk of prompting advice circulating right now describes real, documented behavior changes in the current model generation, and a <code>CLAUDE.md</code> tuned for Opus 4.8 is quietly fighting the model it's talking to. I checked my own rule files against the same docs while I was at it. Most of it already matched, not because I'd read this particular guide before, but because the underlying habits (explain the why, use reasons instead of bans, don't pad the model with dead instructions) were already in there for other reasons.</p>

<p>Two concrete things worth checking in your own setup:</p>
<ul>
<li>If you're on Opus 5 and any prompt or skill says "verify your answer before responding," pull it. The docs are explicit: it adds cost with no quality gain on this model.</li>
<li>If your system prompt or <code>CLAUDE.md</code> has a "never do X" rule with no reason attached, add one sentence saying why. Anthropic's own guidance treats the reason as part of the instruction, not optional color.</li>
</ul>

<p>Neither of those needs a rewrite. Both are a five-minute edit, and both are things a video telling you "everyone is prompting wrong" got right, even while it got two things wrong along the way.</p>`,
  },
  {
    slug: "claude-code-memory-at-scale-966-files",
    title: "966 Memory Files: What It Took to Keep Claude Code Reading the Right One",
    description: "Anthropic's docs explain CLAUDE.md and auto memory well, then stop where the folder gets big. What broke in mine after that point, with numbers.",
    seoTitle: "Claude Code Memory at Scale: 966 Files and a Sharded Router",
    date: "2026-09-20",
    author: "Shadman Rahman",
    tags: ["claude-code", "memory", "claude-md", "hooks", "productivity"],
    content: `<img src="/blog-hero-claude-code-memory-at-scale-966-files.png" alt="Watercolor illustration for: claude code memory at scale 966 files" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p><em>Anthropic's docs explain <code>CLAUDE.md</code> and auto memory well, and they stop at about the point where the folder gets big. This is what broke in mine after that point, with the numbers.</em></p>
<p>Claude Code keeps a memory folder per project. Mine holds 978 markdown files today. Take away the router, the eight shard indexes and three archived routers, and 966 of them are topic files, one fact each: 978 - 12 = 966.</p>
<p>The official memory docs cover how the folder works, and so do <a href="/docs/foundations/memory-system">this site's memory guide</a> and <a href="/docs/foundations/memory-router">the router pattern</a>. A <code>MEMORY.md</code> index loads at session start, up to its first 200 lines or 25KB, and topic files load when a task needs them. That is correct, and it is enough for the first fifty files. Nobody writes about file 500, because most people have not got there yet. This is the log of what broke in mine and the rule that came out of each break, in order.</p>

<h2>April: the wiring pointed at dead notes</h2>
<p>On 12 April the startup instructions in my CLAUDE.md told every new session to read a set of daily notes that had last been written on 4 April. The real memory, 150 topic files and 155 handoffs at the time, sat one folder over, and no session opened it. The knowledge was on disk and every session started blind anyway.</p>
<p>The fix was a startup order, written into CLAUDE.md as numbered steps. The router is already loaded; scan its active list for the current topic, follow that entry's last handoff link, and read it before answering. Load only the shard that matches the task, never all of them. If the topic has no active entry, check the two most recent handoffs, then stop looking.</p>
<p>Memory only exists if the startup instructions name it. That was the first rule, and it is still the one I would write first.</p>

<h2>Two weeks later, the router hit the cap</h2>
<p>By 26 April the router, the file that loads on every turn, had grown to 25.6KB across 177 lines, with 115 project entries written inline. Claude Code had started warning me about the size at session start, and since it only loads the first 25KB, the bottom of the file was being cut off silently. I was paying for 115 entries on every turn when maybe five were relevant.</p>
<p>I cut it to 70 lines and 6,077 bytes in one sitting. The 115 inline entries went to an archive file, verbatim, so nothing was lost and everything stayed searchable. The router became a table with eight rows, one per shard, each carrying a "when to load" note. Under the table sit the rules that apply to every task, a short profile, and a list called Active This Week.</p>
<p>Two rules came out of that day.</p>
<p>The first is decay. An active entry idle for 14 days moves to its shard. A shard entry idle for 30 days moves to a monthly archive. The target for the active list is 15 entries. Today it holds 19, so I am four over, and a daily drift script tells me so. While writing this I noticed the script still tests against 12, the target from an earlier version of the policy, so the script and the rule file disagree by three. I have not fixed it yet.</p>
<p>The second rule I learned by catching the model in the act. The instruction that saves the most tokens in the whole system, delegate reading to subagents so the main context stays small, had been living in a shard that only loaded when a task looked relevant. So it went missing in exactly the long multi-file sessions where it mattered. During the restructure itself the model read seven shard files into the main context, while restructuring the system that says not to. Rules that fire on every kind of work belong in the always-loaded layer. Everything else gets routed.</p>
<p>Today the router is 108 lines and 22,350 bytes. The bytes grew back and the lines did not: 108 / 200 = 54% of the line cap, 22,350 / 25,000 = 89% of the byte cap. The eight shards behind it total 475 lines, and the 966 topic files behind those load one at a time.</p>

<h2>The handoff hook that lied</h2>
<p>A handoff is a file written at the end of a session: what was done, what is next, what is blocked. Mine open with frontmatter (type, date, status, topic) and close with two footer lines: the memory files the session touched, and the wiki pages. Those footers are wikilinks, and they are what makes any of this searchable three months later.</p>
<p>On 23 May I automated it. A Stop hook fired at session end, parsed the transcript, called a model, and wrote the handoff without asking. On 9 June I turned it off. It had overwritten a handoff I wrote by hand with a generic one in an old format, and it had introduced a factual error. The next session read the error and trusted it, because that is what the next session is told to do.</p>
<p>The replacement is one skill, invoked by a word. "Wrap up", "ship it", "handoff" and "let's close this out" all mean the same thing: update the topic memory file, write the handoff, commit. The contract I keep with the model says it runs at the end of every non-trivial session without being asked, and I read what it wrote before the tree gets committed.</p>
<p>The folder now holds 720 handoffs dated 8 June to 20 September. That is 105 days, so 720 / 105 = 6.9 a day. Not all of them are mine. Cron jobs write handoffs too, a workspace pulse among them, and they follow the same frontmatter so the same scripts can read them. By month: June 253, July 115, August 203, September 149 so far.</p>
<p>The rule that pairs with it: one session per topic. A meeting write-up, a bug and a side-project build are three sessions. A six-hour thread starts every turn at maximum cache read, and the handoff is what makes the fresh session cheap to open.</p>

<h2>Compaction stopped being scary</h2>
<p>When a session runs long, Claude Code compacts: it summarises the conversation and continues from the summary. A summariser decides what survives, so for months I treated compaction as something to postpone.</p>
<p>Then I wrote a PreCompact hook. Before every compaction, manual or automatic, a script reads the session transcript from disk and writes a checkpoint file. The checkpoint holds every prompt I typed, verbatim and in order, every file edited through Edit or Write, the last six things the model concluded, and the git branch, status and diff stat. A PostCompact hook then re-injects the path to that file. If anything is missing after the compaction, the instruction is to read the checkpoint, about a thousand tokens, instead of asking me to repeat myself or re-reading the repo.</p>
<p>There are 127 checkpoint files in that folder right now. Once the hook existed, the compaction rule flipped: compact early. At the end of a bug fix, before the next one. When research ends and implementation starts. When the topic changes. The reason is where the money goes. Cache reads are 60% of my spend, cache writes 32%, output tokens 10%, and both cache numbers scale with context length times turn count. Every turn you carry a dead conversation, you pay for it again.</p>

<h2>The header said 894, the disk said 885</h2>
<p>On 31 August I noticed the router's header claimed 894 topic files. The folder held 885. Nine files of drift, hand-typed, unchecked for weeks.</p>
<p>So a script counts now. It walks the folder, counts topic files, pulls every wikilink out of every file and tests whether each one resolves. It writes the result to a JSON file and rewrites the router's header count itself. Running it today: 966 topic files, and 2,896 wikilinks in the memory store pointing at 1,163 distinct targets. Of those targets, 561 are memory files, 570 are handoffs, 5 are wiki pages and 27 do not resolve. Across memory, handoffs and wiki together, 5,677 links.</p>
<p>The 27 are classified rather than fixed. Eight point at rule files that live outside the store, three are Obsidian pages for named people, one is a Jira ticket, four are URLs or filenames, and eight the script cannot classify, so those are the ones it warns about. The lesson from that fortnight: never hand-write a count a script can produce. The hand-written one is wrong by the time anyone reads it.</p>

<h2>Two reading rules</h2>
<p>Two rules govern how the model reads memory back.</p>
<p>Verify anything older than 7 days before acting on it. A memory file that says a colleague owns a system, written in June, is a claim about June. Check it in the session that needs it and fix the file there, not next time.</p>
<p>Search memory before investigating. On 21 June I said a morning brief had been deleted, and the model went straight to git forensics (log with a deletion filter, show, the works). The answer was in the router's active list, where a session two days earlier had recorded retiring that persona on purpose. One grep of the memory folder would have found it in two seconds. Any "what happened to X" question now opens with a memory search, and git is the fallback.</p>

<h2>The graph on top</h2>
<p>The memory store is one of several folders that describe my work. Meeting transcripts, an Obsidian vault, product documents and the memory folder all get indexed into a local knowledge graph I built, called ROOT, which Claude Code reaches through an MCP server. Today it holds 3,948 notes in 5,978 chunks. Of the notes, 978 are the memory folder, 2,848 are the vault and 59 are meeting transcripts.</p>
<p>The memory folder answers "what did I decide" and the graph answers "what else touched this". The two are joined by the same wikilinks the handoff footers carry, which is why the footers are mandatory and a script checks for them. A quarterly job runs a consolidation pass over the memory folder, merging duplicates and checking stale facts; its first scheduled run is 2 October, so I cannot tell you yet what it finds.</p>

<h2>What I would copy first</h2>
<p>Under a hundred files, the official docs are enough. Past that, in the order the breaks arrived:</p>
<ol>
<li>Write the startup order into CLAUDE.md. Which file first, which second, and the instruction to load only the matching shard.</li>
<li>Cap the router and write the decay rule next to it. Fourteen days idle moves out. Then let a script count your entries, so you find out when you are over instead of guessing.</li>
<li>Give the handoff a trigger word and keep a human reading it. The fully automatic version cost me a wrong fact.</li>
<li>Write the PreCompact hook. Mine is 155 lines of shell and Python, and it turned compaction from a risk into something I do on purpose.</li>
</ol>
<p>The folder keeps growing. Between 12 April and 20 September it added 816 topic files: 966 - 150 = 816, over 161 days, which is about five a day. The router is still 108 lines.</p>`,
  },
  {
    slug: "how-to-mod-claude-code",
    title: "How to Mod Claude Code: The Seven Mods I Built in Four Days",
    description: "Claude Code 2.1.287 added mods, TypeScript handlers that rewrite tool calls and draw panes. I built seven in four days. What they do and how to write one.",
    seoTitle: "How to Mod Claude Code: TypeScript Mods With 7 Real Examples",
    date: "2026-10-04",
    author: "Shadman Rahman",
    tags: ["claude-code", "mods", "plugins", "hooks", "productivity"],
    content: `<img src="/blog-hero-how-to-mod-claude-code.png" alt="Watercolor illustration of a tinkerer's desk with a laptop being modded" style="width:100%;border-radius:14px;margin-bottom:2rem;" />
<p><em>Claude Code 2.1.287 added mods: TypeScript handlers that run inside Claude Code and can rewrite tool calls and draw their own panes. I built seven of them with Claude between 1 and 4 October. This is what they do, what broke along the way, and how to write your first one in 25 lines.</em></p>
<p>I didn't plan to build any of this. I read the launch post, asked Claude what a mod actually was, and by the end of that evening six of them were loading in every session I opened. The seventh, a panel for watching subagents, started from a screenshot I saw on X of pixel Claude avatars wearing role hats. It took a late Saturday night and most of Sunday.</p>
<p>I should be upfront about the split. I'm a product manager, not a TypeScript developer. I described what I wanted, looked at what came back, and said what was wrong with it. Claude wrote the code, using Anthropic's plugin-authoring skill. Every mod below went through that loop several times, and the interesting part is mostly in what I kept sending back.</p>

<h2>Why I stopped writing shell hooks for this</h2>
<p>I have a rule that nothing I write contains an em dash. For months a shell hook enforced it. Claude would write a file, the hook would see the dash and block the write, and Claude would try again. It worked, but every flagged file cost a full retry, and I'd watch the same paragraph get written twice.</p>
<p>What I wanted was simpler: take the file, swap the dashes for commas, and let the write go through. A settings hook couldn't do that cleanly. It runs as a separate script, outside Claude Code, and talks back through a JSON reply. Anthropic's <a href="https://code.claude.com/docs/en/plugins/mods/overview">mods overview</a> puts the difference plainly: settings hooks, skills and MCP servers "work from outside Claude Code," while a mod "runs inside Claude Code."</p>
<p>Running inside means a mod can do things the outside tools can't. It can change a tool call before it runs, draw a pane beside the transcript or a band above the prompt, and put its own line in the status bar. And its handlers share variables, so one can count something and another can display it.</p>

<h2>What a mod looks like</h2>
<p>A mod is a plugin with a TypeScript file in it. Mine each have three files:</p>
<ul>
<li><code>.claude-plugin/plugin.json</code>: the name and a one-line description</li>
<li><code>hooks/hooks.json</code>: points Claude Code at the code</li>
<li><code>hooks/register.tsx</code>: the handlers</li>
</ul>
<p>The <code>hooks.json</code> is one line:</p>
<pre><code class="language-json">{ "modules": ["./register.tsx"] }</code></pre>
<p>Inside <code>register.tsx</code> you export a <code>register</code> function. Claude Code hands it an <code>on</code> function, and you call <code>on</code> with an event name and a handler. Each handler gets three things: <code>$</code>, which is Claude Code itself (the UI, the session, the clock), <code>e</code>, the event, and <code>next</code>, which passes the event along. Call <code>next(e)</code> and nothing changes. Call <code>next</code> with an edited event and Claude Code uses your version instead.</p>

<h2>The 25-line example: em-dash-fixer</h2>
<p>Here's the mod that replaced my blocking hook, unedited:</p>
<div class="engr-backdrop engr-backdrop--below" style="--engr-art:url(/engraving/backdrop/fencerail.ac4c1376.jpg)"><pre><code class="language-ts">import type { Register } from 'claude-code'

const DASH = '\\u2014'
// Files that talk about the character on purpose (the guard hooks, this mod).
const SKIP = /em-dash|block-em-dashes|sloptrim/i

const fix = (text: string) =&gt;
  text
    .replace(new RegExp(\`\\\\s*\${DASH}\\\\s*\`, 'g'), ', ')
    .replace(/, ([.,;:!?)])/g, '$1')

export const register: Register = on =&gt; {
  on('tool.call', { tool: 'Write' }, ($, e, next) =&gt; {
    if (SKIP.test(e.file_path) || !e.content.includes(DASH)) return next(e)
    $.ui.toast(\`em-dash-fixer: rewrote dashes in \${e.file_path.split('/').at(-1)}\`)
    return next({ ...e, content: fix(e.content) })
  })

  // Only new_string changes: old_string must still match the file as it is.
  on('tool.call', { tool: 'Edit' }, ($, e, next) =&gt; {
    if (SKIP.test(e.file_path) || !e.new_string.includes(DASH)) return next(e)
    $.ui.toast(\`em-dash-fixer: rewrote dashes in \${e.file_path.split('/').at(-1)}\`)
    return next({ ...e, new_string: fix(e.new_string) })
  })
}</code></pre></div>
<p>Two handlers, one for <code>Write</code> and one for <code>Edit</code>. Each checks whether the content has a dash, and if not, passes the call through untouched. If it does, it shows a toast saying which file it fixed and passes on a copy with the dashes replaced. The <code>SKIP</code> line keeps it away from the files that need to contain a literal dash, like the hook that used to block them.</p>
<p>The retry is gone. Claude writes once, the file lands clean, and a small toast tells me it happened.</p>

<h2>The other six</h2>
<p>Once the first one worked, the rest came quickly. These all load in every session:</p>
<div data-embed="mods-agent-panel" data-caption="The agent panel. One card per agent: cost, tokens read, steps, context and time."></div>
<ul>
<li><strong>agent-panel</strong> (626 lines): a side pane with one row per subagent, showing its cost, tokens read, context size, steps and time, with a small pixel avatar by role. It's the biggest by far, and the one I look at most. When a subagent starts reading far more than the job needs, I see it while it's happening.</li>
<li><strong>topic-drift-band</strong> (64 lines): watches the words in my prompts. From the third prompt on, if a new one shares less than 15% of its vocabulary with the session so far, a band appears above the prompt asking "New topic?" with a button that copies a starter prompt for a fresh chat. Long mixed-topic sessions were my biggest token cost, and this catches me drifting.</li>
<li><strong>context-band</strong> (62 lines): my auto-compact fires at 260K tokens, so this mod treats that as full and puts a band with a Compact button above the prompt at 80% of it (0.8 x 260K = 208K). I'd rather compact on purpose at a task boundary than have it happen mid-edit.</li>
<li><strong>active-week-pane</strong> (57 lines): a pane listing the threads I marked active this week in my memory file. Click one and it fills the prompt with the question I left myself for picking that thread back up.</li>
<li><strong>secret-scrubber</strong> (40 lines): masks API keys and tokens in tool output before the model or the transcript sees them. It runs the tool first, then walks the result and replaces anything shaped like an Anthropic, OpenAI, GitHub, Slack, AWS or Telegram key.</li>
<li><strong>usage-pace</strong> (25 lines): a status line that reads my weekly usage against how much of the week has passed.</li>
</ul>
<p>That last one fixes a mistake I kept making. The usage meter says 33%, and 33% sounds fine. But if four days of the seven have gone, 33% is a slow week, and if one day has gone, it's a fast one. The mod shows both numbers side by side:</p>
<pre><code class="language-ts">import type { EngineInterface, Register } from 'claude-code'

const WEEK = 7 * 24 * 3600 * 1000

const refresh = async ($: EngineInterface) =&gt; {
  const { rateLimits } = await $.session.usage()
  const week = rateLimits.find(r =&gt; r.kind.includes('seven_day'))
  if (!week?.resetsAt) return $.ui.status(undefined)
  const now = await $.clock.now()
  const left = Math.max(0, new Date(week.resetsAt).getTime() - now)
  const elapsed = Math.min(1, Math.max(0.01, 1 - left / WEEK))
  const pace = week.percentUsed / (elapsed * 100)
  const verdict = pace &gt; 1.15 ? 'Over pace' : pace &lt; 0.85 ? 'Under pace' : 'On pace'
  // Show the arithmetic: share used against share of the window elapsed.
  const used = Math.round(week.percentUsed)
  const filled = Math.round((used / 100) * 5)
  const bar = '\\u2588'.repeat(filled) + '\\u2591'.repeat(5 - filled)
  // Same bar as the CLI status line; the engine prefixes the plugin name, "Usage".
  $.ui.status(\`\${bar} \${used}% / \${Math.round(elapsed * 100)}% week | \${verdict}\`)
}

export const register: Register = on =&gt; {
  on('session.start', async ($, e, next) =&gt; { await refresh($); return next(e) })
  on('turn.complete', async ($, e, next) =&gt; { await refresh($); return next(e) })
}</code></pre>
<div data-embed="mods-usage" data-caption="The Usage line under the prompt. It moves once the reply lands."></div>
<p>It reads the seven-day limit from <code>$.session.usage()</code>, works out what share of the window has passed, and divides one by the other. Above 1.15 it says "Over pace," below 0.85 "Under pace." It refreshes when a session starts and after every turn.</p>
<p>Line count across all seven: 626 + 64 + 62 + 57 + 40 + 25 + 25 = 899.</p>
<div data-embed="mods-active-pane" data-caption="The /active pane. Clicking a thread fills the prompt with my resume question."></div>

<h2>What went wrong along the way</h2>
<p>Most of the time went into small things I only noticed once a mod was running in front of me.</p>
<ul>
<li><strong>The status line got renamed twice.</strong> Claude Code prints the mod's name in front of its status line, and there's no way to hide it. The first version was called <code>7d</code>, so my status bar read "7d 28% / 36% week," which meant nothing to anyone but me. Renaming the plugin to <code>usage-pace</code> and its label to Usage fixed it. I also cut a "2.6d of 7" counter, because it said the same thing as the week percentage.</li>
<li><strong>A percentage was the wrong trigger.</strong> The context band first appeared at 60% full. But the window is about 1M tokens, my auto-compact fires at 260K, and a separate guard of mine blocks a turn at 350K. 60% of 1M is 600K, so the band would have shown up after both of those had already fired. It now triggers on a token count instead.</li>
<li><strong>Yellow text disappeared.</strong> The first bands used yellow to stand out. On the desktop app's light theme, I couldn't read them. Bold text in the default color, with one orange word (Claude's <code>#D97757</code>) on the drift band, reads in both themes.</li>
<li><strong>The agent panel flickered.</strong> Every time the pane redrew, every animated avatar restarted from frame one, so a panel with four agents running looked like it was strobing. Now the avatars only move while their agent is working, and the panel refreshes every five seconds instead of on every event.</li>
<li><strong>The scrubber masked things twice.</strong> A GitHub token got replaced with <code>[redacted:github]</code>, and then the general "anything called TOKEN" pattern matched the replacement and masked it again. It's cosmetic, and it's still on my list.</li>
</ul>
<p>None of these were hard to fix. Each one needed someone looking at the real thing on a real screen, which is the part I could do and Claude couldn't.</p>

<h2>How to write your first one</h2>
<ol>
<li>Update Claude Code to 2.1.287 or later. That's the release where the changelog says "Added Claude Mods."</li>
<li>Make a folder with the three files above. Start from em-dash-fixer if you want something that works on the first try.</li>
<li>Load it. I list my mod folders in the <code>CLAUDE_CODE_PLUGIN_DIRS</code> environment variable in <code>settings.json</code>, separated by colons, so they load in every session. To try one for a single session, use <code>claude --plugin-dir ./your-mod</code>.</li>
<li>Run <code>claude plugin validate</code> on the folder before you load it. It catches a broken manifest before Claude Code does.</li>
</ol>
<p>You don't have to write the code yourself, either. The docs suggest describing the mod you want in a session and letting Claude write it, which is how all of mine started. Anthropic also publishes <a href="https://github.com/anthropics/claude-code-playground/tree/main/claude-code/mods">sample mods</a>, including <code>blast-radius</code>, which holds a risky shell command like <code>rm -rf</code> and shows what it would change before it runs.</p>

<h2>One thing to take seriously</h2>
<p>A mod is your code running with your permissions. Anthropic's docs are direct about it: mods "aren't sandboxed," and a mod can read your environment variables and every prompt you send. Turning on sandboxing doesn't cover a process a mod starts. Read a mod before you install it, the same as you would a shell script from a stranger. All seven of mine are short enough to read in a few minutes, except agent-panel, and I wrote that one.</p>
<p>Full reference: <a href="https://code.claude.com/docs/en/plugins/mods/overview">Mods overview</a> in the Claude Code docs. For the older, settings-file kind of hook, see <a href="/docs/patterns/hooks">hooks</a> in this guide.</p>
`,
  },
  {
    slug: "prompting-fable-5-2",
    title: "How Prompting Changed With Fable 5.2",
    description: "Fable 5.2 is now the default Fable model in Claude Code. Some habits that worked on Fable 5.1 and Opus 5.5 now cost you time or tokens. What to change, from Anthropic's own prompting guide.",
    seoTitle: "Prompting Claude Fable 5.2: What Changed and What to Remove",
    date: "2026-11-16",
    author: "Shadman Rahman",
    tags: ["claude-code", "fable-5", "prompting", "claude-md"],
    content: `<p><em>Fable 5.2 became the default Fable model in Claude Code 2.1.321, the one the <code>fable</code> alias picks. No Fable model is an account default, so you still choose it with <code>/model fable</code>. Fable 5.2 listens more closely than the models before it, and that changes which prompts help and which ones get in the way. Everything below comes from Anthropic's <a href="https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-fable-5-2">Prompting Claude Fable 5.2</a> guide, which I read in full on 16 November 2026.</em></p>

<h2>Effort is now the main dial</h2>
<p>On Fable 5.1 you could write "answer directly without deliberating" and get a quick reply. On Fable 5.2 that line no longer stops the model from thinking at medium effort and above. At high effort it thinks before almost every reply, including a reply to "hi". So if simple turns feel slow or expensive, lower the effort instead of asking it to think less.</p>
<p>Anthropic's suggested ladder:</p>
<ul>
<li><strong>low</strong> for quick back-and-forth and well-specified tasks. On coding evaluations, Fable 5.2 at low scored close to what Fable 5.1 did at higher effort.</li>
<li><strong>medium</strong> for interactive coding, chat and everyday work.</li>
<li><strong>high</strong> (the default) for hard coding, research and long unattended runs.</li>
<li><strong>xhigh</strong> and <strong>max</strong> only where you've measured a gain. They use many more tokens.</li>
</ul>
<p>One thing effort doesn't control is how long the answer is. Effort has little effect on reply length, so ask for the length you want in the prompt.</p>

<h2>Tell it to finish</h2>
<p>At low and medium effort, Fable 5.2 sometimes ends a turn early: it lists what's left, offers to continue, or stops at a timeout. Anthropic's guide has a "Finishing work" block for your system prompt or CLAUDE.md that tells it to work through ordinary errors and leave real blockers alone. In their replay test it halved the number of sessions that stopped with work left, at roughly 30 percent more output tokens.</p>
<p>When you approve something, be specific. "Yes, run the migration on the staging database" works better than "go" or a thumbs-up.</p>

<h2>Say who owns the code</h2>
<p>This one surprised me. Fable 5.2 pays attention to whose code it's touching. Give it no ownership line and it tends to add to the existing structure, even when that duplicates code. Add this line and it starts cleaning up:</p>
<pre><code>You are the owner and long-term maintainer of this codebase, and its design is up to you.</code></pre>
<p>In Anthropic's tests on small coding tasks, the model merged duplicated code in under 10 percent of runs without that sentence and in about 75 percent with it. The cost is real, though: output tokens rose by about 70 to 80 percent, and it made changes nobody asked for, mostly new tests and docs. A "no drive-by refactors" rule earlier in the prompt doesn't cancel it. So use the line on your own projects, and leave it out when you're editing someone else's code and want a small diff.</p>

<h2>Ask for progress lines</h2>
<p>During long runs of tool calls, Fable 5.2 can go quiet for a while. If you're watching, one sentence fixes most of it:</p>
<pre><code>Every few tool calls, give the user a one-line update on where things stand.</code></pre>
<p>If nobody is watching, skip it. Anthropic recommends the model for long asynchronous work where nobody needs updates.</p>

<h2>Clear out old caution</h2>
<p>Fable 5.2 treats any rule with "never" in it as absolute. Over months, a CLAUDE.md and a memory folder pile up rules like "never retry" or "stop at the first error" that made sense once. The guide's advice:</p>
<ul>
<li>Delete notes whose reason no longer holds.</li>
<li>List the routine steps that need no approval. "Act more freely" is too vague.</li>
<li>Rewrite "never delete files" as "ask for approval before deleting files" if you want to keep a say.</li>
</ul>
<p>Keep your own confirmation step for risky or irreversible actions.</p>

<h2>Review prompts written for older models</h2>
<p>Go through your system prompts, skills, agent files and memory before you lean on Fable 5.2. The guide names these as worth removing or testing:</p>
<ul>
<li><strong>Lines that tell it to delegate.</strong> In a harness that invites subagents, it delegates readily, and subagents can be a large share of a session's cost.</li>
<li><strong>A token budget shown in the prompt.</strong> Removing a large one lowered cost in Anthropic's coding tests with the same results.</li>
<li><strong>Instructions to think less.</strong> They don't work anymore. Lower effort instead.</li>
<li><strong>Strict writing rules.</strong> A limit like "one instruction per sentence, 20 words or fewer" makes its prose choppy, because it follows the rule closely.</li>
<li><strong>Requests to write out its reasoning in the reply.</strong> These can trigger a safety refusal. Read the thinking blocks instead.</li>
</ul>

<h2>If you call the API directly</h2>
<p>Fable 5.2 keeps its earlier thinking between turns. If your code edits the system prompt, the tools or an earlier message mid-conversation, the next request can fail with a 400 error. Put new instructions in the newest turn instead, and keep the history append-only. Check Anthropic's <a href="https://platform.claude.com/docs/en/models/fable-5-2/migration-guide">migration guide</a> for the other API changes.</p>

<h2>Where to start</h2>
<ol>
<li>Pick your effort level on purpose. Medium for chatting, high for long jobs.</li>
<li>Read your CLAUDE.md, skills and memory, and remove what the list above describes.</li>
<li>Run your longest task and watch where it stops early, asks for approvals it doesn't need, goes quiet or adds code where you wanted it restructured.</li>
<li>Add one fix at a time and check what it costs.</li>
</ol>
<p>Fable 5.2 costs $8 per million input tokens and $40 per million output, twice Opus 5.5. For when it's worth that, see <a href="/docs/foundations/model-selection">which model to use</a>, and if you want it faster, read <a href="/docs/foundations/fast-mode">what fast mode costs</a> first. I also made a short video on picking between Fable and the 5.5 models: <a href="https://www.youtube.com/watch?v=7HWB0ytfksY&amp;utm_source=claudecodeguide&amp;utm_medium=blog&amp;utm_campaign=claude-fable-5-2">Claude Fable 5.2 and 5.5 models explained</a>. More are on the <a href="/videos">videos page</a>.</p>
`,
  },
];
// Sorted newest first for display
export function getSortedPosts(): BlogPost[] {
  return [...blogPosts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

// Get a single post by slug
export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

// Get all unique tags
export function getAllTags(): string[] {
  const tagSet = new Set<string>();
  for (const post of blogPosts) {
    for (const tag of post.tags) {
      tagSet.add(tag);
    }
  }
  return Array.from(tagSet).sort();
}

/**
 * Three related posts for every post: most shared tags first. On a tie, the post with the fewest
 * links so far wins, then the nearest one in the list, so every post is linked from another one.
 */
const RELATED: Map<string, BlogPost[]> = (() => {
  const inbound = new Map<string, number>();
  const related = new Map<string, BlogPost[]>();
  blogPosts.forEach((current, at) => {
    const picks = blogPosts
      .map((post, i) => ({
        post,
        shared: post.tags.filter((tag) => current.tags.includes(tag)).length,
        links: inbound.get(post.slug) ?? 0,
        distance: (i - at + blogPosts.length) % blogPosts.length,
      }))
      .filter(({ post, shared }) => post !== current && shared > 0)
      .sort((a, b) => b.shared - a.shared || a.links - b.links || a.distance - b.distance)
      .slice(0, 3);
    for (const { post, links } of picks) inbound.set(post.slug, links + 1);
    related.set(current.slug, picks.map(({ post }) => post));
  });
  return related;
})();

export function getRelatedPosts(slug: string): BlogPost[] {
  return RELATED.get(slug) ?? [];
}

// Get posts filtered by tag
export function getPostsByTag(tag: string): BlogPost[] {
  return getSortedPosts().filter((post) => post.tags.includes(tag));
}

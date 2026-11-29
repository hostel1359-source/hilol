/**
 * M A N V E S H (@mnvvshu) — Field Lab
 * Every fact below comes from the GitHub API or the repo READMEs of https://github.com/mnvvshu
 */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ helpers */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const pad2 = (n) => String(n).padStart(2, '0');
  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const rng = (seed) => () => {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const lum = (h) => {
    const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return ((x + 0.05) / (y + 0.05)).toFixed(1);
  };

  /* --------------------------------------------------------------------- data */
  const DATA = [
    {
      id: 'HydraHarness', name: 'HydraHarness', lang: 'Python + Rust',
      tag: 'Treats every AI coding agent as an untrusted collaborator.',
      problem: 'Agents quietly add bugs that pass shallow tests, claim fixes without evidence, re-read the same files, loop on failed repairs and leak secrets into logs.',
      how: [
        '`hydra brain` runs a 7-stage pipeline (requirements, context, tests, mutation, evidence and more) and remembers every run.',
        'AST mutation operators (ROR, AOR, LCR, BCF) find tests that do not really test anything.',
        'A context compiler (TF-IDF, symbol affinity, import graph) builds a minimal package and measures the token reduction per run.',
        'A Rust workspace of 7 crates handles the runtime: git-worktree sandbox with rollback, process proxy with fault injection, secret redaction, loop and waste detection.'
      ],
      cmd: 'hydra mutate src/limiter.py --workspace path/to/repo --fail-on-survivor',
      chips: ['Python', 'Rust', 'SQLite', 'Axum'],
      date: '2026-10-01', url: 'https://github.com/mnvvshu/HydraHarness',
      proof: { n: 64, u: 'tests passing, per the README badge', span: 's5', bg: 'var(--p-mint)' }
    },
    {
      id: 'DevOS', name: 'DevOS', lang: 'TypeScript',
      tag: 'A local-first AI developer OS that actually does things.',
      problem: 'Most AI coding tools are autocomplete or chat wrappers that cannot touch your project, so you copy code in and paste code back.',
      how: [
        'Ask a question. It picks its own tools (`read_file`, `search_code`, `run_tests`, git, system diagnostics) and shows the result.',
        'Anything that writes or runs, like `write_file`, `run_command` and `run_tests`, waits for your approval. Reads do not.',
        'Bring OpenAI or Anthropic, or run free on Ollama with `llama3.1`. Your code stays on your machine.',
        'A TypeScript monorepo of 13 packages.'
      ],
      cmd: 'pnpm dev',
      chips: ['TypeScript', 'React', 'Fastify', 'Three.js', 'Ollama'],
      date: '2026-10-02', url: 'https://github.com/mnvvshu/DevOS',
      proof: { n: 13, u: 'packages in the TypeScript monorepo', span: 's4', bg: 'var(--p-hi)' }
    },
    {
      id: 'AutoForge', name: 'AutoForge', lang: 'TypeScript',
      tag: 'Self-improving GitHub repositories while you sleep.',
      problem: 'Missing tests, boundary bugs and stale TODOs pile up because maintenance always loses to feature work.',
      how: [
        'The pipeline runs analysis, discovery, ranking, baseline, implement, verification, then publish.',
        'It looks for real gaps only: untested exports, zero-division and null-access spots, developer TODOs.',
        'It rejects any change that breaks tests or touches `.env` or `.github/workflows`. Up to 3 repair attempts, then it cleans up.',
        'It publishes on daily branches named `autoforge/YYYY-MM-DD/` and opens a pull request. A Next.js dashboard streams the run over SSE.'
      ],
      cmd: 'git clone https://github.com/mnvvshu/AutoForge.git',
      chips: ['TypeScript', 'Next.js 14.2', 'Node 20+', 'SSE'],
      date: '2026-11-17', url: 'https://github.com/mnvvshu/AutoForge',
      proof: { n: 3, u: 'repair attempts before it gives up and cleans the workspace', span: 's3', bg: 'var(--p-sky)' }
    },
    {
      id: 'ForgeQueue', name: 'ForgeQueue', lang: 'Go + Next.js',
      tag: 'Run untrusted code safely, with workers that survive a crash.',
      problem: 'Running other people\u2019s code means containing it, streaming its output live, and not losing or double-running a job when a worker dies.',
      how: [
        'The API writes the job and an outbox event in one Postgres transaction, so a Redis outage cannot lose a submission.',
        'Workers pull with `XREADGROUP`, ack with `XACK`, and other workers reclaim dead work with `XAUTOCLAIM`.',
        'A janitor watches 3-second heartbeats and re-queues a dead worker\u2019s job in about 15 seconds. 3 attempts; compile errors are never retried.',
        'Each job gets a throwaway container: `--network none`, `--cap-drop ALL`, 1 CPU, 256 MB, 64 PIDs, 10 s. Output streams back over SSE.',
        'Runs Python, JavaScript, Go, C++ and Java.'
      ],
      cmd: 'docker compose up --build',
      chips: ['Go 1.22', 'PostgreSQL 16', 'Redis Streams', 'Docker', 'Next.js 14'],
      date: '2026-09-28', url: 'https://github.com/mnvvshu/ForgeQueue',
      proof: { n: 15, pre: '~', suf: 's', u: 'for the janitor to spot a dead worker and re-queue its job', span: 's3', bg: 'var(--p-peach)' }
    },
    {
      id: 'atelierMCP', name: 'atelierMCP', lang: 'TypeScript',
      tag: 'Design tools for AI that actually understand your project.',
      problem: 'Ask an AI to \u201cmake the hero look better\u201d and it dumps 200 lines of arbitrary CSS, overwrites your tokens and ignores your component library.',
      how: [
        'An MCP server over stdio with 10 tools. The AI inspects the project, finds matching recipes and plans before it touches a file.',
        '`apply_changes` backs up everything it writes and returns a record ID. `rollback_changes` warns you if you edited the files since.',
        '`capture_preview` screenshots your site at mobile, tablet and desktop with Playwright.',
        '`audit_ui` runs axe-core, Lighthouse and contrast checks.'
      ],
      cmd: '',
      chips: ['TypeScript', 'MCP', 'Playwright', 'axe-core'],
      date: '2026-09-26', url: 'https://github.com/mnvvshu/atelierMCP',
      proof: { n: 10, u: 'MCP tools. Apply keeps backups so rollback can undo it.', span: 's3', bg: 'var(--p-bench-2)' }
    },
    {
      id: 'TorProxy', name: 'TorProxy', lang: 'Go',
      tag: 'Supervise a pool of independent Tor SOCKS5 endpoints on Windows.',
      problem: 'Starting 200 Tor processes from cold means 200 consensus downloads, and nobody notices when one quietly dies.',
      how: [
        'A seed instance bootstraps first. Its directory cache is copied to the rest, which start in parallel, bounded by `startup_concurrency`.',
        'An instance only counts as ready when its SOCKS port is open and Tor reports `BOOTSTRAP PROGRESS=100`. Crashes restart with exponential backoff.',
        'Every `tor.exe` runs in a Windows Job Object with kill-on-close, so a crashed manager cannot leave orphans.',
        'New Identity per instance (`SIGNAL NEWNYM`), a live dashboard with a 300-cell heatmap, a tray icon. Loopback only, CSRF checks, strict CSP.'
      ],
      cmd: 'curl.exe --proxy socks5h://127.0.0.1:9050 https://check.torproject.org/api/ip',
      chips: ['Go', 'Tor', 'SOCKS5', 'Job Objects'],
      date: '2026-10-03', url: 'https://github.com/mnvvshu/TorProxy',
      proof: { n: 500, u: 'SOCKS5 ports at most in one pool, on 127.0.0.1. The default is 200.', span: 's6', bg: 'var(--p-ink)', dark: true }
    },
    {
      id: 'solana-memecoin-scanner', name: 'solana-memecoin-scanner', lang: 'Python',
      tag: 'Autonomous Solana scanner for liquidity and smart-money signals.',
      problem: 'Most new tokens are rugs, and alerting on everything is just noise.',
      how: [
        'A scan loop runs every 2 minutes by default over DexScreener and RugCheck data.',
        'Hard rejects: active mint authority, active freeze authority, liquidity under $5,000, fewer than 30 transactions, market cap outside $5k to $2M, RugCheck risk \u201cHigh\u201d.',
        'A 7-factor weighted scorer. Only tokens at 72/100 or more with 8+ conviction points are sent to Telegram.',
        'It round-robins a pool of 106 proxies with a 3.5 s timeout.'
      ],
      cmd: '',
      chips: ['Python', 'DexScreener', 'RugCheck', 'Telegram'],
      date: '2026-07-31', url: 'https://github.com/mnvvshu/solana-memecoin-scanner',
      proof: { n: 72, suf: '/100', u: 'the minimum score before a token is allowed to alert', span: 's4', bg: 'var(--p-coral)' }
    },
    {
      id: 'wintuner', name: 'wintuner', lang: 'Go',
      tag: 'A clearer way to tune Windows. Built with Go.',
      problem: 'Optimizer batch files flip registry values and never tell you what changed or how to undo it.',
      how: [
        'One portable Go executable with the dashboard embedded. No installer, Node or Electron.',
        'The 14 menu options of the original `100_fps.bat` were reviewed and migrated into an action catalog. Nothing runs the old script.',
        'Apply mode changes the system. Preview mode shows what each action would do, and `--dry-run` locks the session to preview.',
        'History lists completed actions and restores the supported ones. It promises no FPS gains.'
      ],
      cmd: 'go run . -no-browser -dry-run',
      chips: ['Go', 'Embedded dashboard', 'Windows registry'],
      date: '2026-09-26', url: 'https://github.com/mnvvshu/wintuner',
      proof: { n: 14, u: 'legacy menu options reviewed and migrated into a restorable catalog', span: 's4', bg: 'var(--p-mint)' }
    },
    {
      id: 'PotatoBoost', name: 'PotatoBoost', lang: 'Batch',
      tag: 'MAD Optimizer: a menu-driven Windows batch tuner for low-spec PCs.',
      problem: 'Underpowered Windows PCs lose frames to scheduling latency and background overhead, and the registry knobs that help are buried.',
      how: [
        '[1] GPU Tweaks turns on per-CPU-core DPC for NVIDIA drivers to cut GPU scheduling latency.',
        '[2] Fix Full Screen adjusts fullscreen-exclusive and GameDVR behaviour.',
        '[3] Boost FPS tunes power settings and MMCSS, and disables Power Throttling, hibernation and Fast Startup.',
        '[4] Optimize CPU raises game task scheduling priority through MMCSS registry keys.'
      ],
      cmd: '',
      chips: ['Batch', 'Registry', 'MMCSS', 'NVIDIA DPC'],
      date: '2026-03-25', url: 'https://github.com/mnvvshu/PotatoBoost',
      proof: { n: 237, u: 'lines of batch in M4D.bat, one file, built in 2023', span: 's4', bg: 'var(--p-tape)' }
    }
  ];

  const LOG = [
    { d: '2026-03-21', t: 'Joined GitHub', l: 'The account is created.' },
    { d: '2026-03-25', t: 'PotatoBoost', l: 'MAD Optimizer, a menu-driven Windows batch tuner.', u: DATA[8].url },
    { d: '2026-07-31', t: 'solana-memecoin-scanner', l: 'A scanner that rejects almost everything.', u: DATA[6].url },
    { d: '2026-09-26', t: 'wintuner', l: 'The Go rewrite of the old Windows batch tuner.', u: DATA[7].url, burst: 1 },
    { d: '2026-09-26', t: 'atelierMCP', l: 'Design tools for AI assistants over MCP.', u: DATA[4].url, burst: 1 },
    { d: '2026-09-28', t: 'ForgeQueue', l: 'Sandboxed code execution that survives crashes.', u: DATA[3].url, burst: 1 },
    { d: '2026-10-01', t: 'HydraHarness', l: 'Verification system for AI coding agents.', u: DATA[0].url, burst: 1 },
    { d: '2026-10-02', t: 'DevOS', l: 'A local-first AI developer OS.', u: DATA[1].url, burst: 1 },
    { d: '2026-10-03', t: 'TorProxy', l: 'A supervisor for 200 to 500 Tor SOCKS5 endpoints.', u: DATA[5].url, burst: 1 },
    { d: '2026-11-17', t: 'AutoForge', l: 'Autonomous repository maintenance that opens PRs.', u: DATA[2].url }
  ];

  const STAGES = [
    { st: 'Ask', repo: 'DevOS', art: 'DevOS', h: 'Ask in plain words.', p: 'DevOS chooses its own tools (read_file, search_code, run_tests) and shows its work. Anything that writes a file or runs a command waits for your approval.' },
    { st: 'Isolate', repo: 'ForgeQueue', art: 'ForgeQueue', h: 'Run it somewhere disposable.', p: 'Untrusted code gets a throwaway container: no network, no capabilities, 1 CPU, 256 MB, 64 PIDs, 10 seconds. If the worker dies, another one reclaims the job.' },
    { st: 'Verify', repo: 'HydraHarness', art: 'HydraHarness', h: 'Tests alone are not proof.', p: 'Mutation testing, an evidence graph and loop detection compare what the agent claims with what actually happened.' },
    { st: 'Ship', repo: 'AutoForge', art: 'AutoForge', h: 'Baseline, change, verify, publish.', p: 'AutoForge checks the repo is healthy first, makes the change, verifies it with up to three repair attempts, then opens a pull request on a daily branch.' },
    { st: 'Look', repo: 'atelierMCP', art: 'atelierMCP', h: 'Audit the UI before it lands.', p: 'audit_ui runs axe-core, Lighthouse and contrast checks. apply_changes keeps backups, so rollback_changes can undo a design change.' }
  ];

  const RUN = [
    { tab: 'HydraHarness', note: 'From the README. The paths are placeholders: point them at your own repo.', cmds: [
      ['hydra context path/to/repo --task "fix the rate limiter boundary bug" --budget 24000', 'Compile a minimal context package for the task, inside a token budget.'],
      ['hydra mutate src/limiter.py --workspace path/to/repo --fail-on-survivor', 'Mutation-test one file. Exits non-zero if any mutant survives.'],
      ['hydra brain path/to/repo --task "Fix the rate limiter. Must reject requests over the limit." --test-cmd "pytest -q" --target src/limiter.py --min-score 80', 'Plan, run, score and remember a verification run. Exits 1 below the score, so it works as a CI gate.']
    ] },
    { tab: 'ForgeQueue', note: 'Needs Docker and Docker Compose.', cmds: [
      ['docker compose up --build', 'Start everything. The web UI is on :3000 and the API on :8080.'],
      ['docker compose up --scale worker=3 -d', 'Run three workers.'],
      ['make test', 'Run the tests.']
    ] },
    { tab: 'TorProxy', note: 'Windows. Each endpoint is its own Tor circuit.', cmds: [
      ['powershell -ExecutionPolicy Bypass -File .\\scripts\\download-tor.ps1', 'Download the official Tor Expert Bundle.'],
      ['curl.exe --proxy socks5h://127.0.0.1:9050 https://check.torproject.org/api/ip', 'Check the exit IP of the first endpoint.'],
      ['curl.exe --proxy socks5h://127.0.0.1:9051 https://check.torproject.org/api/ip', 'The next port has its own circuit, so it exits somewhere else.']
    ] },
    { tab: 'DevOS', note: 'Add an API key to .env, or use Ollama for free.', cmds: [
      ['git clone https://github.com/mnvvshu/DevOS.git', 'Get the code.'],
      ['pnpm install', 'Install the 13 packages.'],
      ['cp .env.example .env', 'Then set AI_PROVIDER and a key.'],
      ['pnpm dev', 'Open http://localhost:5173.']
    ] },
    { tab: 'wintuner', note: 'Go and Windows 10 or 11.', cmds: [
      ['go test ./...', 'Run the tests.'],
      ['go vet ./...', 'Vet the code.'],
      ['.\\scripts\\build.ps1', 'Build M4D-Optimizer.exe.'],
      ['go run . -no-browser -dry-run', 'Run locked to Preview mode. Nothing on the system changes.']
    ] }
  ];

  const LANGS = [
    { n: 'TypeScript', c: 3, col: 'var(--p-sky)', r: 'AutoForge, DevOS, atelierMCP' },
    { n: 'Go', c: 3, col: 'var(--p-mint)', r: 'ForgeQueue, TorProxy, wintuner' },
    { n: 'Python', c: 2, col: 'var(--p-hi)', r: 'HydraHarness, solana-memecoin-scanner' },
    { n: 'Batchfile', c: 1, col: 'var(--p-peach)', r: 'PotatoBoost' }
  ];

  const STICKERS = ['TypeScript', 'Go', 'Python', 'Rust', 'Batch', 'Docker', 'Redis Streams', 'PostgreSQL', 'SQLite', 'Next.js', 'React', 'Fastify', 'Three.js', 'Vitest', 'Playwright', 'axe-core', 'Tor', 'MCP', 'Ollama', 'Telegram'];

  /* --------------------------------------------------------------------- art */
  const ART_BG = {
    HydraHarness: 'var(--p-mint)', DevOS: 'var(--p-hi)', AutoForge: 'var(--p-sky)', ForgeQueue: 'var(--p-peach)',
    atelierMCP: 'var(--p-bench-2)', TorProxy: 'var(--p-night)', 'solana-memecoin-scanner': '#ffe27a', wintuner: 'var(--p-mint)', PotatoBoost: 'var(--p-coral)'
  };
  const ART = {
    HydraHarness() {
      let cells = '';
      for (let i = 0; i < 64; i++) cells += `<i class="c${i === 27 ? ' m' : ''}" style="--i:${i}"></i>`;
      return `<div class="a-hydra"><div class="g">${cells}</div><p class="cap">64 / 64 green</p></div>`;
    },
    DevOS() {
      const L = [
        '<span class="dim">you</span> why are my tests failing?',
        '\u2192 read_file test-output.log',
        '\u2192 read_file src/auth/validate.ts',
        '<span class="rm">- const id = user.id</span>',
        '<span class="ad">+ const id = user?.id ?? \'anonymous\'</span>',
        '<span class="hl">[Approve]</span> [Reject]'
      ];
      return `<div class="a-term">${L.map((l, i) => `<span class="ln" style="--i:${i}">${l}</span>`).join('')}</div>`;
    },
    AutoForge() {
      const checks = ['baseline', 'typecheck', 'tests', 'build'].map((c, i) => `<b style="--i:${i}">${c} \u2713</b>`).join('') + '<b class="pr" style="--i:4">PR opened</b>';
      return `<div class="a-pr"><div class="br">autoforge/YYYY-MM-DD/\u2026</div>
        <div class="diff"><span class="rm">- return a / b</span><br><span class="ad">+ if (b === 0) throw new RangeError()</span><br><span class="ad">+ return a / b</span></div>
        <div class="chk">${checks}</div></div>`;
    },
    ForgeQueue() {
      return `<div class="a-forge">
        <div class="lane"><span class="w">worker 1</span><i class="job j1">job A</i></div>
        <div class="lane"><span class="w">worker 2</span><i class="job j2">job B</i></div>
        <div class="lane"><span class="w">worker 3</span><i class="job j3">job B</i></div>
        <p class="cap">worker 2 dies, job B reclaimed</p></div>`;
    },
    atelierMCP() {
      const ink = css('--p-ink') || '#12140f', bench = css('--p-bench') || '#e3e6dd';
      const sw = [ink, bench, css('--p-stamp') || '#d92d12', css('--p-pass') || '#0e7c43', css('--p-hi') || '#f6e34a'].map((c) => `<i style="--c:${c}"></i>`).join('');
      const tools = ['capture_preview', 'preview_changes', 'apply_changes', 'rollback_changes', 'audit_ui'].map((t, i) => `<b style="--i:${i}">${t}</b>`).join('');
      return `<div class="a-atelier"><div class="sw">${sw}</div>
        <div class="ratio"><b>${ratio(ink, bench)}:1</b><span>ink on bench, computed live</span></div>
        <div class="tools">${tools}</div></div>`;
    },
    TorProxy() {
      const r = rng(269957);
      let dots = '';
      for (let i = 0; i < 200; i++) dots += `<i style="--d:${Math.floor(r() * 3200)}"></i>`;
      return `<div class="a-tor"><div class="dots">${dots}</div><p class="cap">200 / 200 \u00b7 127.0.0.1:9050\u20139249</p></div>`;
    },
    'solana-memecoin-scanner'() {
      const rows = [['mint authority', 0], ['liquidity < $5k', 0], ['fewer than 30 txs', 0], ['freeze authority', 0], ['score \u2265 72 \u2192 alert', 1]];
      return `<div class="a-scan">${rows.map(([t, ok], i) => `<div class="r" style="--i:${i}"><span>pool ${i + 1}</span><span class="${ok ? 'ok' : 'no'}">${ok ? '' : '\u2715 '}${t}</span></div>`).join('')}</div>`;
    },
    wintuner() {
      const rows = ['Game Mode', 'Background recording', 'Menu delay', 'Mouse acceleration', 'High performance'];
      return `<div class="a-wt">${rows.map((t, i) => `<div class="t"><span>${t}</span><i class="sw" style="--i:${i}"></i></div>`).join('')}
        <div class="foot"><b>Apply</b><b>Restore</b></div></div>`;
    },
    PotatoBoost() {
      const L = ['WELCOME TO MAD OPTIMIZER /(-_-)\\', 'LAG FIX 5.2', '', '[1] GPU Tweaks', '[2] Fix Full Screen', '[3] Boost FPS', '[4] Optimize CPU', '[0] Exit'];
      return `<div class="a-term" style="font-size:1em">${L.map((l, i) => `<span class="ln" style="--i:${i}">${esc(l) || '&nbsp;'}</span>`).join('')}<span class="ln" style="--i:8">&gt; <span class="blink">_</span></span></div>`;
    }
  };
  const artHTML = (id, { pause = false } = {}) =>
    `<div class="art-wrap"><div class="art" style="--art-bg:${ART_BG[id]}">${ART[id]()}</div>${pause && !reduce() ? '<button type="button" class="art-pause" aria-label="Pause animation">Pause</button>' : ''}</div>`;

  document.addEventListener('click', (e) => {
    const b = e.target.closest('.art-pause');
    if (!b) return;
    const art = b.parentElement.querySelector('.art');
    const paused = art.classList.toggle('paused');
    b.textContent = paused ? 'Play' : 'Pause';
    b.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
  });

  /* ------------------------------------------------------------------ loader */
  function loader() {
    const root = document.documentElement;
    const el = $('#loader');
    if (!root.classList.contains('boot') || !el) return;
    const lines = [['mount github.com/mnvvshu', 'ok'], ['list repositories', '9'], ['trust unverified agents', 'denied'], ['oil the door hinges', 'ok']];
    const ol = $('#lboot'), bar = $('#lbar'), cnt = $('#lcount');
    let shown = 0, done = false;
    const start = performance.now(), dur = 1700;
    const end = () => {
      if (done) return;
      done = true;
      try { sessionStorage.setItem('mnvv-seen', '1'); } catch (e) { /* private mode */ }
      root.classList.add('entered');
      el.classList.add('out');
      setTimeout(() => { root.classList.remove('boot'); el.classList.remove('out'); }, 760);
    };
    el.addEventListener('click', end);
    addEventListener('keydown', (e) => { if (e.key === 'Escape' || e.key === 'Enter') end(); }, { once: true });
    const tick = (t) => {
      const p = clamp((t - start) / dur, 0, 1);
      bar.style.width = p * 100 + '%';
      cnt.textContent = Math.round(p * 100) + '%';
      while (shown < lines.length && p >= (shown + 1) / (lines.length + 0.6)) {
        const [n, s] = lines[shown++];
        const li = document.createElement('li');
        li.innerHTML = `${esc(n)} ${'.'.repeat(Math.max(2, 30 - n.length - s.length))} <b>${esc(s)}</b>`;
        ol.appendChild(li);
      }
      if (p < 1 && !done) requestAnimationFrame(tick); else end();
    };
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------- status bar + dock + cursor */
  function status() {
    const lines = ['Four doors. Pick one.', 'Builds systems that check the AI agent.', '9 public repos in TypeScript, Go, Python and Rust.', 'Kill a worker mid-job and the job still runs once.', 'Trusts nothing an agent says until a test says it.'];
    const el = $('#sline');
    if (el && !reduce()) {
      let i = 0;
      const id = setInterval(() => {
        el.classList.add('out');
        setTimeout(() => {
          i = (i + 1) % lines.length;
          el.textContent = lines[i];
          el.classList.remove('out');
          if (i === 0) clearInterval(id); /* one full cycle, then it rests */
        }, 350);
      }, 4200);
    }
    const bar = $('#srunBar');
    bar.innerHTML = '<i></i>'.repeat(20);
    const segs = $$('i', bar), run = $('#srun'), num = $('#srunN');
    let ticking = false;
    const upd = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      const k = max > 0 ? Math.round((scrollY / max) * 20) : 0;
      segs.forEach((s, i) => s.classList.toggle('on', i < k));
      num.textContent = k;
      run.setAttribute('aria-valuenow', Math.round((k / 20) * 100));
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  function dock() {
    const links = $$('#dock a');
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.setAttribute('aria-current', a.dataset.sec === e.target.id ? 'true' : 'false'));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'about', 'work', 'skills', 'knock'].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  function cursor() {
    if (!fine) return;
    const cur = $('#cur'), dot = $('.dot', cur), ring = $('.ring', cur), lab = $('#curl');
    let x = -100, y = -100, rx = -100, ry = -100;
    const state = (t) => {
      const d = t && t.closest && t.closest('[data-cur]');
      const h = t && t.closest && t.closest('a, button, summary, input, [data-drag]');
      cur.classList.toggle('lbl', !!d);
      cur.classList.toggle('hov', !d && !!h);
      if (d) lab.textContent = d.dataset.cur;
    };
    addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; cur.classList.add('on'); state(e.target); }, { passive: true });
    let sc = false;
    addEventListener('scroll', () => { if (sc || x < 0) return; sc = true; requestAnimationFrame(() => { sc = false; state(document.elementFromPoint(x, y)); }); }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.remove('on'));
    const loop = () => {
      rx += (x - rx) * (reduce() ? 1 : 0.2);
      ry += (y - ry) * (reduce() ? 1 : 0.2);
      dot.style.transform = `translate(${x}px,${y}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* -------------------------------------------------------------------- drag */
  let Z = 40;
  function drag(el, { spring = false } = {}) {
    let sx, sy, ox, oy, id = null, raf = 0;
    el._x = 0; el._y = 0;
    const set = (x, y) => { el._x = x; el._y = y; el.style.setProperty('--x', x + 'px'); el.style.setProperty('--y', y + 'px'); };
    const back = () => {
      if (reduce()) { set(0, 0); el.style.zIndex = ''; return; }
      let x = el._x, y = el._y, vx = 0, vy = 0;
      const step = () => {
        vx = (vx - x * 0.18) * 0.72; vy = (vy - y * 0.18) * 0.72;
        x += vx; y += vy; set(x, y);
        if (Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) > 0.4) raf = requestAnimationFrame(step);
        else { set(0, 0); el.style.zIndex = ''; }
      };
      step();
    };
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      cancelAnimationFrame(raf);
      id = e.pointerId; el.setPointerCapture(id);
      sx = e.clientX; sy = e.clientY; ox = el._x; oy = el._y;
      el.classList.add('is-drag'); el.style.zIndex = ++Z;
    });
    el.addEventListener('pointermove', (e) => { if (e.pointerId === id) set(ox + e.clientX - sx, oy + e.clientY - sy); });
    const up = (e) => {
      if (e.pointerId !== id) return;
      id = null; el.classList.remove('is-drag');
      if (spring) back();
    };
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', (e) => {
      const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (!k) return;
      e.preventDefault();
      const s = e.shiftKey ? 48 : 16;
      set(el._x + k[0] * s, el._y + k[1] * s);
      el.style.zIndex = ++Z;
    });
  }

  /* ------------------------------------------------------- work index + peek */
  function copyText(text, btn) {
    const done = () => {
      btn.classList.add('copied');
      const act = $('.cmd-act', btn);
      if (act) act.textContent = 'copied';
      const t = $('#toast'); if (t) t.textContent = 'Copied: ' + text;
      setTimeout(() => { btn.classList.remove('copied'); if (act) act.textContent = 'copy'; }, 1400);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, done);
    else {
      const ta = document.createElement('textarea');
      ta.value = text; ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) { /* ignore */ }
      ta.remove(); done();
    }
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-copy]');
    if (b && b.dataset.copy) copyText(b.dataset.copy, b);
  });

  function buildIndex(openDlg) {
    const ol = $('#index');
    const cols = ['var(--p-hi)', 'var(--p-mint)', 'var(--p-sky)', 'var(--p-peach)', 'var(--p-coral)'];
    ol.innerHTML = DATA.map((r, i) => `<li><button type="button" class="row" style="--c:${cols[i % 5]}" data-i="${i}" data-cur="open" aria-haspopup="dialog">
      <span class="no">${pad2(i + 1)}</span><span class="nm${r.name.length > 14 ? ' long' : ''}">${esc(r.name)}</span>
      <span class="tg"><span>${esc(r.tag)}</span><span class="lg">${esc(r.lang)}</span></span><span class="ar" aria-hidden="true">\u2197</span></button></li>`).join('');
    ol.addEventListener('click', (e) => { const b = e.target.closest('.row'); if (b) openDlg(+b.dataset.i); });

    if (!fine) return;
    const el = $('#peek');
    let tx = 0, ty = 0, px = 0, py = 0, on = false, cur = -1, raf = 0;
    const frame = () => {
      const f = reduce() ? 1 : 0.16;
      px += (tx - px) * f; py += (ty - py) * f;
      const w = 300, h = 220;
      let X = px + 28; if (X + w > innerWidth - 16) X = px - w - 28;
      const Y = clamp(py - h / 2, 60, innerHeight - h - 16);
      const rot = reduce() ? 0 : clamp((tx - px) * 0.06, -7, 7);
      el.style.transform = `translate(${X}px,${Y}px) rotate(${rot}deg)`;
      if (on) raf = requestAnimationFrame(frame);
    };
    const show = (i, x, y) => {
      if (cur !== i) { el.innerHTML = artHTML(DATA[i].id); cur = i; px = x; py = y; }
      tx = x; ty = y;
      if (!on) { on = true; el.classList.add('on'); frame(); }
    };
    const hide = () => { on = false; cur = -1; el.classList.remove('on'); cancelAnimationFrame(raf); };
    ol.addEventListener('pointerover', (e) => { const b = e.target.closest('.row'); if (b) show(+b.dataset.i, e.clientX, e.clientY); });
    ol.addEventListener('pointermove', (e) => { if (e.target.closest('.row')) { tx = e.clientX; ty = e.clientY; } });
    ol.addEventListener('pointerleave', hide);
    ol.addEventListener('focusin', (e) => {
      const b = e.target.closest('.row'); if (!b) return;
      const r = b.getBoundingClientRect();
      show(+b.dataset.i, r.left + r.width * 0.55, r.top + r.height / 2);
    });
    ol.addEventListener('focusout', hide);
  }

  /* ------------------------------------------------------------------ dialog */
  function dialog() {
    const d = $('#dlg');
    let idx = 0;
    const open = (i) => {
      idx = (i + DATA.length) % DATA.length;
      const r = DATA[idx];
      $('#dlgKick').textContent = `${pad2(idx + 1)} / ${pad2(DATA.length)} \u00b7 ${r.lang} \u00b7 created ${fmt(r.date)}`;
      $('#dlgTitle').textContent = r.name;
      $('#dlgTag').textContent = r.tag;
      $('#dlgProblem').textContent = r.problem;
      $('#dlgHow').innerHTML = r.how.map((h) => `<li>${md(h)}</li>`).join('');
      $('#dlgChips').innerHTML = r.chips.map((c) => `<li>${esc(c)}</li>`).join('');
      $('#dlgArt').innerHTML = artHTML(r.id, { pause: true });
      const wrap = $('#dlgCmdWrap'), cmd = $('#dlgCmd');
      wrap.hidden = !r.cmd;
      if (r.cmd) { cmd.dataset.copy = r.cmd; $('code', cmd).textContent = r.cmd; }
      $('#dlgLink').href = r.url;
      $('#dlgLink').textContent = `Open ${r.name} on GitHub`;
      $('.dlg-body', d).scrollTop = 0;
      if (!d.open) d.showModal();
    };
    $('#dlgPrev').addEventListener('click', () => open(idx - 1));
    $('#dlgNext').addEventListener('click', () => open(idx + 1));
    d.addEventListener('close', () => { d.returnValue = ''; });
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let down = false;
      const outside = (e) => { const r = d.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
      d.addEventListener('pointerdown', (e) => { down = e.target === d && outside(e); });
      d.addEventListener('pointerup', (e) => { if (down && e.target === d && outside(e)) d.close(); });
    }
    return open;
  }
  const fmt = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

  /* ------------------------------------------------------------------- proof */
  const dotfield = () => `<div class="dotfield" aria-hidden="true">${Array.from({ length: 200 }, (_, i) => `<i style="--d:${(i * 137) % 3200}"></i>`).join('')}</div>`;
  function bento() {
    const ul = $('#bento');
    ul.innerHTML = DATA.map((r) => {
      const p = r.proof;
      return `<li class="b ${p.span}${p.dark ? ' dark' : ''}" style="--bb:${p.bg}">${r.id === 'TorProxy' ? dotfield() : ''}<p class="r">${esc(r.name)}</p>
        <p class="n" data-n="${p.n}" data-pre="${p.pre || ''}" data-suf="${p.suf || ''}">${p.pre || ''}${p.n}${p.suf || ''}</p><p class="u">${esc(p.u)}</p></li>`;
    }).join('');
    if (reduce()) return;
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        const el = e.target, n = +el.dataset.n, pre = el.dataset.pre, suf = el.dataset.suf, t0 = performance.now();
        const step = (t) => {
          const p = clamp((t - t0) / 900, 0, 1), v = Math.round(n * (1 - (1 - p) ** 3));
          el.textContent = pre + v + suf;
          if (p < 1) requestAnimationFrame(step);
        };
        el.textContent = pre + 0 + suf;
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    $$('.n', ul).forEach((n) => io.observe(n));
  }

  /* -------------------------------------------------------------------- loop */
  function loop() {
    const tabs = $('#loopTabs'), panel = $('#loopPanel'), packet = $('#loopPacket'), note = $('#loopNote'), runBtn = $('#loopRun');
    tabs.innerHTML = STAGES.map((s, i) => `<button type="button" class="lt" role="tab" id="lt${i}" aria-controls="loopPanel" aria-selected="false" tabindex="-1">
      <span class="nd">${i + 1}</span><span class="st">${s.st}</span><span class="rp">${esc(s.repo)}</span></button>`).join('');
    const btns = $$('.lt', tabs);
    let cur = 0, timer = null, running = false;
    const select = (i, focus) => {
      cur = i;
      btns.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
      if (focus) btns[i].focus();
      packet.style.left = (i / (STAGES.length - 1)) * 100 + '%';
      note.textContent = `Stage ${i + 1} of ${STAGES.length}`;
      const s = STAGES[i], repo = DATA.find((r) => r.id === s.repo);
      panel.setAttribute('aria-labelledby', 'lt' + i);
      panel.innerHTML = `${artHTML(s.art, { pause: true })}<div><p class="lp-stage">Stage ${i + 1} of ${STAGES.length} \u00b7 ${esc(s.repo)}</p>
        <h3 class="lp-h">${esc(s.h)}</h3><p class="lp-p">${esc(s.p)}</p>
        <a class="btn btn-hi btn-sm lp-link" href="${repo.url}" target="_blank" rel="noopener noreferrer">Open ${esc(s.repo)} on GitHub</a></div>`;
    };
    const stop = (label) => { clearInterval(timer); running = false; panel.setAttribute('aria-live', 'polite'); runBtn.textContent = label || 'Run the loop'; };
    runBtn.addEventListener('click', () => {
      if (running) { stop('Run the loop'); return; }
      running = true; panel.setAttribute('aria-live', 'off'); runBtn.textContent = 'Stop';
      select(0);
      timer = setInterval(() => {
        if (cur >= STAGES.length - 1) { stop('Run the loop again'); return; }
        select(cur + 1);
      }, 1500);
    });
    btns.forEach((b, i) => b.addEventListener('click', () => { if (running) stop('Run the loop'); select(i); }));
    tabs.addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); if (running) stop('Run the loop'); select((cur + k + STAGES.length) % STAGES.length, true); }
      if (e.key === 'Home') { e.preventDefault(); select(0, true); }
      if (e.key === 'End') { e.preventDefault(); select(STAGES.length - 1, true); }
    });
    select(0);
  }

  /* ------------------------------------------------------------------- stack */
  function stack() {
    $('#langBar').innerHTML = LANGS.map((l) => `<i style="--n:${l.c};--c:${l.col}">${l.c}</i>`).join('');
    $('#langKey').innerHTML = LANGS.map((l) => `<li style="--c:${l.col}"><b>${esc(l.n)}</b> \u00b7 ${esc(l.r)}</li>`).join('');
    const cols = ['var(--p-hi)', 'var(--p-mint)', 'var(--p-sky)', 'var(--p-peach)', 'var(--p-coral)', 'var(--p-tape)', '#fff'];
    const box = $('#stickers');
    box.innerHTML = STICKERS.map((s, i) => `<span class="sticker" data-cur="drag" style="--c:${cols[i % cols.length]};--r:${((i * 37) % 9) - 4}deg">${esc(s)}</span>`).join('');
    $$('.sticker', box).forEach((el) => drag(el));
  }

  /* --------------------------------------------------------------------- run */
  function run() {
    const tabs = $('#runTabs'), body = $('#runBody');
    tabs.innerHTML = RUN.map((r, i) => `<button type="button" class="tt" role="tab" id="tt${i}" aria-controls="runBody" aria-selected="false" tabindex="-1">${esc(r.tab)}</button>`).join('');
    const btns = $$('.tt', tabs);
    let cur = 0;
    const select = (i, focus) => {
      cur = i;
      btns.forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
      if (focus) btns[i].focus();
      const r = RUN[i];
      body.setAttribute('aria-labelledby', 'tt' + i);
      body.innerHTML = `<p class="term-note">${esc(r.note)}</p>` + r.cmds.map(([c, why]) =>
        `<div><button type="button" class="cmd" data-copy="${esc(c)}" aria-label="Copy command: ${esc(c)}" data-cur="copy"><code>${esc(c)}</code><span class="cmd-act">copy</span></button><p class="term-note" style="margin-top:.4rem">${esc(why)}</p></div>`).join('');
    };
    btns.forEach((b, i) => b.addEventListener('click', () => select(i)));
    tabs.addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); select((cur + k + RUN.length) % RUN.length, true); }
    });
    select(0);
  }

  /* --------------------------------------------------------------------- log */
  function log() {
    const ol = $('#logList');
    ol.insertAdjacentHTML('beforeend', LOG.map((e) => `<li class="le${e.burst ? ' burst' : ''}"><span class="d">${fmt(e.d)}</span>
      <h3 class="t"><span>${e.u ? `<a href="${e.u}" target="_blank" rel="noopener noreferrer" style="text-decoration:none">${esc(e.t)}</a>` : esc(e.t)}</span></h3><p class="l">${esc(e.l)}</p></li>`).join(''));
    const fill = $('.log-fill', ol), items = $$('.le', ol);
    let ticking = false;
    const upd = () => {
      ticking = false;
      const r = ol.getBoundingClientRect();
      const h = clamp(innerHeight * 0.6 - r.top - 8, 0, r.height - 16);
      ol.style.setProperty('--fill', h + 'px');
      items.forEach((it) => it.classList.toggle('on', it.offsetTop + 24 < h));
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd);
    upd();
  }

  /* -------------------------------------------------------------------- boot */
  function init() {
    loader();
    status();
    dock();
    cursor();
    $$('.tile').forEach((t) => drag(t, { spring: true }));
    $$('[data-drag]').forEach((n) => drag(n));
    const open = dialog();
    window.FL = { DATA, LOG, LANGS, STAGES, ART, artHTML, md, esc, clamp, pad2, drag, fine, reduce, fmt, openRepo: open };
    bento();
    loop();
    run();
    log();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

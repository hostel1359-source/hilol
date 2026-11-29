/**
 * ROOMS: the hall of doors, the door transition, the 3D gallery, the skills keyboard
 * and the knock-knock message desk. Shared data and helpers come from app.js (window.FL).
 */
(() => {
  'use strict';
  const FL = window.FL;
  if (!FL) return;
  const { DATA, LANGS, artHTML, md, esc, clamp, pad2, drag, reduce, fine } = FL;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const repoUrl = (id) => (DATA.find((d) => d.id === id) || {}).url || 'https://github.com/mnvvshu';

  /* ------------------------------------------------------------------
     ABOUT YOU. Fill any field and the page shows it. Empty fields stay hidden.
     ------------------------------------------------------------------ */
  const PROFILE = {
    email: '',        // e.g. 'you@example.com'  -> adds an "Email me" button
    linkedin: '',     // full URL
    x: '',            // full URL
    website: '',      // full URL
    location: '',     // e.g. 'Hyderabad, India'
    education: '',    // e.g. 'B.Tech CSE, 2028'
    status: '',       // e.g. 'Open to internships'
    interests: [],    // e.g. ['Agent evals', 'Systems', 'Design tools']
    certs: []         // e.g. ['AWS Cloud Practitioner']
  };

  /* ------------------------------------------------------------------ doors */
  const ROOMS = [
    { id: 'about', n: 1, t: 'About me', s: 'who is here', sub: 'notebook, board, story', c: 'var(--p-mint)', bg: '#173a2b' },
    { id: 'work', n: 2, t: 'The gallery', s: 'nine projects on a ring', sub: 'frames, numbers, commands', c: 'var(--p-hi)', bg: '#3a3010' },
    { id: 'skills', n: 3, t: 'Skills', s: 'a keyboard of tools', sub: 'keys, rules, the loop', c: 'var(--p-sky)', bg: '#14304a' },
    { id: 'knock', n: 4, t: 'Knock, knock', s: 'leave a message', sub: 'who is there?', c: 'var(--p-peach)', bg: '#8a2410' }
  ];
  const DOODLE = {
    about: '<circle cx="60" cy="38" r="15"/><path d="M60 54 V94 M60 66 L36 84 M60 66 L84 80 M60 94 L44 126 M60 94 L76 126"/><path d="M86 82 l14 -8 l14 8 v20 l-14 -8 l-14 8 z M100 74 v20"/>',
    work: '<rect x="12" y="26" width="40" height="52" rx="3"/><rect x="62" y="14" width="46" height="36" rx="3"/><rect x="62" y="60" width="46" height="52" rx="3"/><path d="M20 62 L30 48 L38 58 L46 44"/><path d="M70 40 L80 28 L90 38 L100 26"/>',
    skills: '<rect x="12" y="20" width="28" height="28" rx="6"/><rect x="46" y="20" width="28" height="28" rx="6"/><rect x="80" y="20" width="28" height="28" rx="6"/><rect x="12" y="56" width="28" height="28" rx="6"/><rect x="46" y="56" width="28" height="28" rx="6"/><rect x="80" y="56" width="28" height="28" rx="6"/><rect x="12" y="92" width="96" height="26" rx="6"/>',
    knock: '<rect x="14" y="34" width="92" height="64" rx="4"/><path d="M14 34 L60 72 L106 34"/><path d="M52 16 q8 -10 16 0 q-4 8 -8 10 M60 36 v1"/>'
  };
  const leafSVG = '<svg viewBox="0 0 180 280" preserveAspectRatio="none" aria-hidden="true" focusable="false"><g filter="url(#rough)"><path d="M5 4 L175 8 L172 277 L4 274 Z" style="fill:var(--dc)" stroke="#12140f" stroke-width="6" stroke-linejoin="round"/><path d="M28 30 L84 28 L85 118 L27 120 Z M98 29 L152 31 L151 119 L97 118 Z M27 144 L85 143 L84 250 L28 251 Z M97 143 L151 144 L152 250 L98 251 Z" fill="rgba(255,255,255,.38)" stroke="#12140f" stroke-width="3.5" stroke-linejoin="round"/><circle cx="154" cy="150" r="9" fill="#f6e34a" stroke="#12140f" stroke-width="4"/></g></svg>';

  function doors() {
    const ul = $('#doors');
    ul.innerHTML = ROOMS.map((r, k) => `<li><button type="button" class="door" style="--dc:${r.c};--k:${k}" data-room="${r.id}" data-cur="enter" aria-label="Open door ${r.n}: ${esc(r.t)}. ${esc(r.sub)}">
      <span class="door-sign"><b>${r.n}</b>${esc(r.t)}</span>
      <span class="door-stage"><span class="door-frame"></span>
        <span class="door-room"><svg viewBox="0 0 120 140" aria-hidden="true" focusable="false">${DOODLE[r.id]}</svg></span>
        <span class="door-leaf">${leafSVG}</span></span>
      <span class="door-cap">${esc(r.s)}</span></button></li>`).join('');
    ul.addEventListener('click', (e) => {
      const b = e.target.closest('.door');
      if (b) travel(b.dataset.room, b);
    });
    $$('[data-exit]').forEach((b) => b.addEventListener('click', () => travel('top', b)));
  }

  /* ------------------------------------------------- the door transition */
  let busy = false;
  const statusH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--status-h')) || 44;
  const jump = (el) => {
    const top = el.id === 'top' ? 0 : el.getBoundingClientRect().top + scrollY - statusH();
    window.scrollTo({ top, behavior: 'instant' });
  };
  const land = (el) => {
    const h = el.querySelector('h1, h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  };
  async function travel(id, from) {
    const target = document.getElementById(id);
    if (!target) return;
    if (reduce()) { jump(target); land(target); return; }
    if (busy) return;
    busy = true;
    const room = ROOMS.find((r) => r.id === id) || { n: 0, t: 'The hall', s: 'four doors, pick one', bg: '#14110d' };
    const fx = $('#fx');
    $('#fxNo').textContent = room.n ? `room ${room.n}` : 'back in';
    $('#fxTitle').textContent = room.t;
    $('#fxSub').textContent = room.s;
    fx.style.setProperty('--fx-bg', room.bg);
    const stage = from && (from.querySelector('.door-stage') || from);
    const r = stage ? stage.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    if (from && from.classList.contains('door')) { from.classList.add('opening'); await wait(380); }
    document.documentElement.style.overflow = 'hidden';
    fx.classList.add('on');
    const grow = fx.animate([{ clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(150vmax at ${x}px ${y}px)` }], { duration: 700, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
    await grow.finished;
    jump(target);
    fx.classList.add('show');
    await wait(950);
    const shrink = fx.animate([{ clipPath: 'circle(150vmax at 50% 50%)' }, { clipPath: 'circle(0px at 50% 50%)' }], { duration: 650, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
    await shrink.finished;
    fx.classList.remove('on', 'show');
    grow.cancel(); shrink.cancel();
    document.documentElement.style.overflow = '';
    if (from) from.classList.remove('opening');
    land(target);
    busy = false;
  }

  /* ----------------------------------------------------------------- about */
  function about() {
    const rows = [['Based in', PROFILE.location], ['Studying', PROFILE.education], ['Status', PROFILE.status],
      ['Into', (PROFILE.interests || []).join(', ')], ['Certificates', (PROFILE.certs || []).join(', ')]].filter((r) => r[1]);
    const box = $('#aboutFacts');
    if (!rows.length) return;
    box.innerHTML = `<dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
    box.hidden = false;
  }

  /* --------------------------------------------------------------- gallery */
  function gallery() {
    const gal = $('#gal'), ring = $('#ring'), info = $('#galInfo'), N = DATA.length, step = 360 / N;
    ring.innerHTML = DATA.map((r, i) => `<button type="button" class="frame" data-i="${i}" style="--i:${i}" data-cur="open" aria-label="${esc(r.name)}, ${i + 1} of ${N}. ${esc(r.tag)}">
      ${artHTML(r.id)}<span class="frame-plaque">${esc(r.name)}<span>${pad2(i + 1)}/${pad2(N)}</span></span></button>`).join('');
    const frames = $$('.frame', ring);
    let a = 0, target = 0, raf = 0, active = -1, dragging = false, moved = 0, lastX = 0, vel = 0, suppress = false;
    const layout = () => {
      const fw = parseFloat(getComputedStyle(gal).getPropertyValue('--fw')) || 300;
      gal.style.setProperty('--R', (fw / 2 / Math.tan(Math.PI / N)) * 1.15 + 24 + 'px');
      gal.style.setProperty('--step', step + 'deg');
    };
    const setActive = (i) => {
      active = i;
      frames.forEach((f, k) => f.classList.toggle('front', k === i));
      const r = DATA[i];
      info.innerHTML = `<b>${esc(r.name)}</b>${esc(r.tag)}`;
    };
    const apply = () => {
      ring.style.setProperty('--a', a + 'deg');
      const act = (((-Math.round(a / step)) % N) + N) % N;
      if (act !== active) setActive(act);
    };
    const tick = () => {
      const d = target - a;
      a += d * (reduce() ? 1 : 0.14);
      if (Math.abs(d) < 0.05) { a = target; apply(); raf = 0; return; }
      apply();
      raf = requestAnimationFrame(tick);
    };
    const go = (t) => { target = t; if (!raf) raf = requestAnimationFrame(tick); };
    const goTo = (i) => { const base = -i * step; go(base + Math.round((a - base) / 360) * 360); };
    const nearest = () => Math.round(a / step) * step;
    $('#galPrev').addEventListener('click', () => go(nearest() + step));
    $('#galNext').addEventListener('click', () => go(nearest() - step));
    $('#galOpen').addEventListener('click', () => FL.openRepo(active));

    gal.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      dragging = true; moved = 0; lastX = e.clientX; vel = 0;
      cancelAnimationFrame(raf); raf = 0; target = a;
      gal.classList.add('dragging');
    });
    addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX; lastX = e.clientX; moved += Math.abs(dx); vel = dx;
      a += dx * 0.3; target = a; apply();
    });
    const up = () => {
      if (!dragging) return;
      dragging = false; gal.classList.remove('dragging');
      if (moved > 6) { suppress = true; setTimeout(() => { suppress = false; }, 0); go(Math.round((a + vel * 6) / step) * step); }
    };
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);

    frames.forEach((f, i) => {
      f.addEventListener('click', () => { if (suppress) return; if (i === active) FL.openRepo(i); else goTo(i); });
      f.addEventListener('focus', () => { if (f.matches(':focus-visible') && i !== active) goTo(i); });
    });
    gal.addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!k) return;
      e.preventDefault();
      const i = (active + k + N) % N;
      goTo(i); frames[i].focus({ preventScroll: true });
    });
    layout();
    addEventListener('resize', layout);
    apply();
  }

  /* ---------------------------------------------------------------- skills */
  const SK = [
    { cat: 'Languages', col: 'var(--p-sky)', keys: [
      ['TypeScript', ['AutoForge', 'DevOS', 'atelierMCP'], 'Strict types end to end. The main language of three repos.'],
      ['Go', ['ForgeQueue', 'TorProxy', 'wintuner'], 'Queue workers, a Windows process supervisor and a single-binary desktop tool.'],
      ['Python', ['HydraHarness', 'solana-memecoin-scanner'], 'The verification engine behind HydraHarness and the on-chain scanner.'],
      ['Rust', ['HydraHarness'], 'A 7-crate runtime workspace: sandbox, process proxy, events, storage.'],
      ['Batch', ['PotatoBoost'], 'One 237-line file of Windows registry tuning.']
    ] },
    { cat: 'Backend and infra', col: 'var(--p-mint)', keys: [
      ['Docker sandboxes', ['ForgeQueue'], 'Throwaway containers: no network, dropped capabilities, 1 CPU, 256 MB, 10 s.'],
      ['PostgreSQL', ['ForgeQueue'], 'A transactional outbox and idempotent state transitions.'],
      ['Redis Streams', ['ForgeQueue'], 'Consumer groups with XREADGROUP, XACK and XAUTOCLAIM.'],
      ['SSE streaming', ['AutoForge', 'ForgeQueue', 'TorProxy'], 'Live logs and state pushed to the browser without polling.'],
      ['Fastify', ['DevOS'], 'The local server behind the developer OS.'],
      ['SQLite', ['HydraHarness'], 'Run storage next to an append-only JSONL log.']
    ] },
    { cat: 'AI and agents', col: 'var(--p-hi)', keys: [
      ['Agent verification', ['HydraHarness'], 'Evidence graph, loop detection and secret redaction around an untrusted agent.'],
      ['Mutation testing', ['HydraHarness'], 'AST operators ROR, AOR, LCR and BCF to find tests that prove nothing.'],
      ['Tool-calling agents', ['DevOS', 'AutoForge'], 'Bounded tool loops, approval before writes, up to 3 repair attempts.'],
      ['MCP servers', ['atelierMCP'], 'Ten tools over stdio that give an assistant real project context.'],
      ['Context budgeting', ['HydraHarness'], 'TF-IDF, symbol affinity and import graphs build a minimal context package.'],
      ['Model providers', ['DevOS'], 'OpenAI, Anthropic or local Ollama, chosen in one env file.']
    ] },
    { cat: 'Frontend and design', col: 'var(--p-peach)', keys: [
      ['React and Next.js', ['AutoForge', 'ForgeQueue', 'DevOS'], 'Dashboards that stream a run live.'],
      ['Three.js', ['DevOS'], 'A 3D view of the workspace.'],
      ['Accessibility audits', ['atelierMCP'], 'axe-core, Lighthouse and contrast checks before a change ships.'],
      ['Playwright', ['atelierMCP'], 'Screenshots at mobile, tablet and desktop for visual checks.'],
      ['Design tokens', ['atelierMCP'], 'Inspects tokens and components so AI edits follow the project, not vibes.']
    ] },
    { cat: 'Windows and systems', col: 'var(--p-coral)', keys: [
      ['Registry tuning', ['wintuner', 'PotatoBoost'], 'Reviewed actions with a history and restore for the supported ones.'],
      ['Job Objects', ['TorProxy'], 'Kill-on-close so a crashed manager cannot leave orphan processes.'],
      ['Tor and SOCKS5', ['TorProxy'], '200 to 500 loopback endpoints, each its own circuit.'],
      ['MMCSS and DPC', ['PotatoBoost'], 'Scheduling priority and per-core DPC for NVIDIA drivers.'],
      ['Security hygiene', ['TorProxy'], 'Loopback only, CSRF and Origin checks, strict CSP, no external assets.']
    ] },
    { cat: 'Quality and shipping', col: 'var(--p-tape)', keys: [
      ['Vitest', ['AutoForge'], '17 unit tests passing, per the README badge.'],
      ['pytest', ['HydraHarness'], 'A 48-test Python suite next to the Rust crates.'],
      ['CI gates', ['HydraHarness'], '`--min-score` makes the command exit 1 below the bar.'],
      ['Git workflow', ['AutoForge'], 'Daily branches named autoforge/YYYY-MM-DD/ and pull requests.'],
      ['Reversible changes', ['wintuner', 'atelierMCP'], 'Restore history in one, backups and rollback in the other.']
    ] }
  ];
  function skills() {
    const kb = $('#kb'), panel = $('#skillPanel');
    kb.innerHTML = SK.map((g, gi) => `<div class="kb-row" style="--kc:${g.col}"><span class="kb-cat">${esc(g.cat)}</span>${g.keys.map((k, ki) =>
      `<button type="button" class="key" aria-pressed="false" data-g="${gi}" data-k="${ki}" data-cur="press">${esc(k[0])}</button>`).join('')}</div>`).join('');
    const show = (btn) => {
      $$('.key', kb).forEach((b) => b.setAttribute('aria-pressed', b === btn));
      const g = SK[+btn.dataset.g], [name, repos, note] = g.keys[+btn.dataset.k];
      panel.innerHTML = `<div><p class="cat">${esc(g.cat)}</p><h3>${esc(name)}</h3><div class="used">${repos.map((r) => `<a href="${repoUrl(r)}" target="_blank" rel="noopener noreferrer">${esc(r)}</a>`).join('')}</div></div><p>${md(note)}</p>`;
    };
    kb.addEventListener('click', (e) => { const b = e.target.closest('.key'); if (b) show(b); });
    show($('.key', kb));
    $('#langBar').innerHTML = LANGS.map((l) => `<i style="--n:${l.c};--c:${l.col}">${l.c}</i>`).join('');
    $('#langKey').innerHTML = LANGS.map((l) => `<li style="--c:${l.col}"><b>${esc(l.n)}</b> &middot; ${esc(l.r)}</li>`).join('');
  }

  /* ----------------------------------------------------------------- knock */
  const INTENTS = [
    { id: 'hire', label: 'Hiring', text: "Hi Manvesh,\n\nI came across your repos (HydraHarness, ForgeQueue, AutoForge) and I'd like to talk about working together.\n\nThe role or project:\nWhy your work caught my eye:\nA good next step would be: " },
    { id: 'collab', label: 'Collaborating', text: "Hi Manvesh,\n\nI'd like to build something with you around AI agents or systems tooling.\n\nThe idea:\nWhat I can bring:\nHow soon I'm hoping to start: " },
    { id: 'review', label: 'Check my agent', text: "Hi Manvesh,\n\nI have an AI agent I don't fully trust and I'd like your view on how to verify it.\n\nWhat it does:\nWhat has gone wrong so far:\nWhat \"verified\" would need to mean here: " },
    { id: 'hi', label: 'Just saying hi', text: "Hi Manvesh,\n\nI looked around your portfolio and wanted to say hi.\n\nWhat I liked most: " }
  ];
  function knock() {
    const opts = $('#opts'), msg = $('#cMsg'), nameIn = $('#cName'), mail = $('#cMail'), copyBtn = $('#cCopy'), kdoor = $('#kdoor');
    let intent = INTENTS[0], dirty = false;
    opts.innerHTML = INTENTS.map((o, i) => `<label class="opt"><input type="radio" name="intent" value="${o.id}"${i === 0 ? ' checked' : ''}><span>${esc(o.label)}</span></label>`).join('');
    const build = () => { const n = nameIn.value.trim(); return intent.text + (n ? `\n\n${n}` : ''); };
    const sync = () => {
      if (PROFILE.email) {
        mail.hidden = false;
        mail.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent('Hello from your portfolio: ' + intent.label)}&body=${encodeURIComponent(msg.value)}`;
      }
    };
    const render = () => { msg.value = build(); dirty = false; sync(); };
    opts.addEventListener('change', (e) => { intent = INTENTS.find((o) => o.id === e.target.value) || intent; render(); });
    nameIn.addEventListener('input', () => { if (!dirty) { msg.value = build(); sync(); } });
    msg.addEventListener('input', () => { dirty = true; sync(); });
    copyBtn.addEventListener('click', async () => {
      const text = msg.value;
      try { await navigator.clipboard.writeText(text); } catch (e) { msg.select(); try { document.execCommand('copy'); } catch (e2) { /* ignore */ } }
      copyBtn.textContent = 'Copied';
      const t = $('#toast'); if (t) t.textContent = 'Message copied';
      setTimeout(() => { copyBtn.textContent = 'Copy message'; }, 1500);
    });
    render();

    const thud = () => {
      try {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return;
        const ctx = new C(); if (ctx.resume) ctx.resume().catch(() => {});
        [0, 0.16, 0.32].forEach((t) => {
          const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + t;
          o.type = 'sine'; o.frequency.setValueAtTime(150, s); o.frequency.exponentialRampToValueAtTime(60, s + 0.1);
          g.gain.setValueAtTime(0.5, s); g.gain.exponentialRampToValueAtTime(0.001, s + 0.14);
          o.connect(g).connect(ctx.destination); o.start(s); o.stop(s + 0.15);
        });
        setTimeout(() => { if (ctx.state !== 'closed') ctx.close().catch(() => {}); }, 900);
      } catch (e) { /* no audio */ }
    };
    $('#knocker').addEventListener('click', async () => {
      if (!reduce()) { kdoor.classList.add('knock'); thud(); await wait(560); kdoor.classList.remove('knock'); }
      kdoor.classList.add('open');
      $('#composeHi').textContent = 'come in. what brings you?';
      nameIn.focus({ preventScroll: true });
    });

    const links = [['GitHub', 'https://github.com/mnvvshu'], ['All repositories', 'https://github.com/mnvvshu?tab=repositories'], ['LinkedIn', PROFILE.linkedin], ['X', PROFILE.x], ['Website', PROFILE.website]].filter((l) => l[1]);
    $('#socials').innerHTML = links.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t)}</a></li>`).join('');
  }

  /* ------------------------------------------------------------------ init */
  doors();
  about();
  gallery();
  skills();
  knock();
})();

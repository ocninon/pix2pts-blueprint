/* ═══════════════════════════════════════════════════════
   pix2pts — Interactive JavaScript Engine
   Features: Particles, Loader, Counters, Lifecycle,
             Radar Chart, Scroll Animations, Navigation
═══════════════════════════════════════════════════════ */

/* ── Lifecycle Phase Data ─────────────────────────── */
const PHASES = [
  {
    num: '01', name: 'Tenant Onboarding',
    badge: 'Pre-Contest',
    objective: 'Create sponsor account, package, branding, billing, and usage limits.',
    detail: 'Admin creates or approves the sponsor account, business profile, billing entity, and permitted contest volume. Sponsor selects package tier, point pool, permitted brands, team seats, and branding domain or subdomain options. System provisions organization workspace, usage entitlements, and default policy templates.',
    outputs: ['Verified tenant and seat assignments', 'Billing profile established', 'Contest quota configured', 'Allowed capabilities provisioned']
  },
  {
    num: '02', name: 'Contest Design',
    badge: 'Configuration',
    objective: 'Configure rules, categories, prizes, dates, rubric, and policy settings.',
    detail: 'Sponsor defines title, narrative brief, prize structure, categories, allowed devices, editing rules, geographic eligibility, age requirements, file specifications, and legal terms. Sponsor selects rubric profile and leaderboard mode. System versions the rules and creates a configuration snapshot.',
    outputs: ['Draft contest with versioned rule set', 'Immutable configuration snapshot', 'Rubric profile selected', 'Leaderboard mode configured']
  },
  {
    num: '03', name: 'Internal Review',
    badge: 'Compliance',
    objective: 'Run compliance, content, and sponsor approval before publication.',
    detail: 'Draft contest is checked for completeness, prohibited categories, missing prize terms, missing dates, or incompatible policy selections. Optional sponsor approval chain can require marketing, legal, or campaign owner sign-off before go-live. Preview page and share-safe preview links are generated.',
    outputs: ['Approved draft state', 'Scheduled publish state', 'Preview URL generated', 'Compliance signoff captured']
  },
  {
    num: '04', name: 'Public Discovery',
    badge: 'Campaign',
    objective: 'Expose contest page before entries open and collect pre-launch traffic.',
    detail: 'Contest page becomes visible before submissions open, allowing traffic acquisition and campaign promotion. Visitors can register, subscribe for reminders, or save the contest. Tracking pixels, referral links, and source attribution begin collecting campaign data.',
    outputs: ['Public landing page live', 'Waitlist and reminder capture', 'Tracking analytics active', 'Referral attribution running']
  },
  {
    num: '05', name: 'Submission Intake',
    badge: 'Processing',
    objective: 'Accept uploads and run technical validation, moderation, and pre-scoring.',
    detail: 'Photographer uploads file and provides required declarations, category choice, captions, and consent statements. System runs virus scan, checksum, EXIF extraction, format validation, resolution checks, duplicate and perceptual-hash checks, and content moderation. Eligible entries are queued for AI scoring.',
    outputs: ['Submission record created', 'Derivative assets generated', 'Metadata extracted and stored', 'Intake status and rule-check results']
  },
  {
    num: '06', name: 'AI Evaluation',
    badge: 'Scoring',
    objective: 'Score entries using contest-specific rubric and rank within category and contest.',
    detail: 'Scoring service applies a contest-specific rubric across technical quality, composition, storytelling, originality, category fit, and policy compliance. Scores are normalized within category and contest, with tie-breaking and confidence rules applied deterministically. Entries receive private or deferred feedback depending on contest settings.',
    outputs: ['Versioned scores logged', 'Explanation artifacts generated', 'Provisional ranking established', 'Confidence levels recorded']
  },
  {
    num: '07', name: 'Verification & Exceptions',
    badge: 'Trust',
    objective: 'Verify finalists and resolve policy flags, originality disputes, or evidence requests.',
    detail: 'Top-ranked entries may be required to upload RAW files or other original evidence within a fixed deadline. Policy engine records disqualifications, missing evidence, suspected plagiarism, ineligible dates, or AI-generated content rule breaches. Rankings are recalculated automatically while preserving a complete audit log of every state change.',
    outputs: ['Cleared finalists verified', 'Disqualifications logged', 'Full audit trail maintained', 'Rankings recalculated and frozen']
  },
  {
    num: '08', name: 'Results Publication',
    badge: 'Announcement',
    objective: 'Freeze winners, publish rankings, badges, and public gallery.',
    detail: 'Sponsor locks results, publishes winners, and optionally exposes full rankings or ranking bands. Winning entries receive badges, certificates, public gallery placement, and social sharing assets. Sponsor receives campaign and participation analytics.',
    outputs: ['Announcement page published', 'Winner assets and badges issued', 'Sponsor reporting delivered', 'Shareable gallery activated']
  },
  {
    num: '09', name: 'Post-Contest Operations',
    badge: 'Archive',
    objective: 'Handle appeals, takedowns, rights requests, retention, and analytics exports.',
    detail: 'Participants may file appeals within the configured window. Rights claims, privacy removals, or sponsor reporting exports are handled through governed workflows. Archived data is retained, downsampled, or deleted according to policy and contract settings.',
    outputs: ['Archived contest record', 'Retention clocks started', 'Sponsor summary exported', 'Product learning inputs captured']
  }
];

/* ── Radar Chart Config ───────────────────────────── */
const RADAR_DIMS = [
  { label: 'Technical Quality', value: 0.92 },
  { label: 'Composition',       value: 0.87 },
  { label: 'Storytelling',      value: 0.95 },
  { label: 'Originality',       value: 0.81 },
  { label: 'Category Fit',      value: 0.90 },
  { label: 'Policy Compliance', value: 1.00 }
];

/* ═══════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLoader();
  initParticles();
  initNavbar();
  initScrollReveal();
  initCounters();
  initLifecycle();
  buildRadarChart();
  initNavToggle();
});

/* ── Theme Toggle ─────────────────────────────────── */
function initTheme() {
  const html = document.documentElement;
  const btn = document.getElementById('themeToggle');

  // Load saved preference, fallback to dark
  const saved = localStorage.getItem('pix2pts-theme') || 'dark';
  html.setAttribute('data-theme', saved);

  btn?.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('pix2pts-theme', next);

    // Brief spin animation on toggle
    if (btn) {
      btn.style.transform = 'rotate(360deg) scale(1.2)';
      setTimeout(() => { btn.style.transform = ''; }, 350);
    }
  });
}

/* ── Loader ───────────────────────────────────────── */
function initLoader() {
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 800);
  });
}

/* ── Particle Canvas ──────────────────────────────── */
function initParticles() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, nodes = [], raf;

  const COLORS = [
    'rgba(0,207,255,0.5)',
    'rgba(139,92,246,0.4)',
    'rgba(16,185,129,0.35)',
    'rgba(245,158,11,0.3)',
  ];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createNodes() {
    nodes = [];
    const count = Math.min(60, Math.floor(W * H / 22000));
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const MAX_DIST = 140;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > W) n.vx *= -1;
      if (n.y < 0 || n.y > H) n.vy *= -1;

      // Draw node
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = n.color;
      ctx.fill();

      // Draw connections
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x, dy = n.y - m.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.3;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(0,207,255,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(draw);
  }

  window.addEventListener('resize', () => { resize(); createNodes(); });
  resize();
  createNodes();
  draw();
}

/* ── Navigation ───────────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const progress = document.getElementById('navProgress');
  const links = document.querySelectorAll('.nav-links a[data-section]');
  const sections = document.querySelectorAll('section[id]');

  // Scroll progress bar
  window.addEventListener('scroll', () => {
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / maxScroll) * 100;
    if (progress) progress.style.width = scrolled + '%';

    // Active section highlight
    let currentId = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 80;
      if (window.scrollY >= top) currentId = sec.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.dataset.section === currentId);
    });
  });

  // Smooth scroll on link click
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        // Close mobile menu
        document.getElementById('navLinks')?.classList.remove('open');
      }
    });
  });
}

function initNavToggle() {
  const btn = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  btn?.addEventListener('click', () => links?.classList.toggle('open'));
}

/* ── Scroll Reveal (IntersectionObserver) ─────────── */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Reveal children with stagger
        if (entry.target.classList.contains('reveal')) {
          entry.target.querySelectorAll('.reveal-child').forEach((child, i) => {
            setTimeout(() => child.classList.add('visible'), i * 80);
          });
          // Trigger counters if hero stats
          entry.target.querySelectorAll('[data-count]').forEach(el => {
            animateCounter(el);
          });
        }
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-child').forEach(el => observer.observe(el));

  // Hero counters (visible on load)
  const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('[data-count]').forEach(el => animateCounter(el));
        heroObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) heroObserver.observe(heroStats);
}

/* ── Counter Animation ────────────────────────────── */
function initCounters() {}

function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  if (isNaN(target) || el._counted) return;
  el._counted = true;
  const duration = 1400;
  const start = performance.now();

  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    el.textContent = Math.round(easeOut(progress) * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

/* ── Lifecycle Interactive Panel ─────────────────── */
function initLifecycle() {
  let currentPhase = 0;

  function renderPanel(idx) {
    const p = PHASES[idx];
    const panel = document.getElementById('lifecyclePanel');
    if (!panel) return;

    panel.innerHTML = `
      <div class="lc-phase-num">${p.num}</div>
      <div class="lc-phase-main">
        <span class="lc-phase-badge">${p.badge}</span>
        <h3>${p.name}</h3>
        <p class="lc-phase-obj">${p.objective}</p>
        <p class="lc-phase-detail">${p.detail}</p>
      </div>
      <div class="lc-outputs">
        <h4>System Outputs</h4>
        <ul>
          ${p.outputs.map(o => `<li>${o}</li>`).join('')}
        </ul>
      </div>
    `;

    // Animation
    panel.style.opacity = '0';
    panel.style.transform = 'translateY(8px)';
    setTimeout(() => {
      panel.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      panel.style.opacity = '1';
      panel.style.transform = 'translateY(0)';
    }, 10);
  }

  function setPhase(idx) {
    currentPhase = idx;
    renderPanel(idx);

    // Update phase nav buttons
    document.querySelectorAll('.lc-btn').forEach((btn, i) => {
      btn.classList.toggle('active', i === idx);
    });

    // Update grid mini cards
    document.querySelectorAll('.lc-mini').forEach((card, i) => {
      card.classList.toggle('active', i === idx);
    });
  }

  // Phase nav buttons
  document.querySelectorAll('.lc-btn').forEach(btn => {
    btn.addEventListener('click', () => setPhase(parseInt(btn.dataset.phase, 10)));
  });

  // Grid mini cards
  document.querySelectorAll('.lc-mini').forEach(card => {
    card.addEventListener('click', () => setPhase(parseInt(card.dataset.phase, 10)));
  });

  // Auto-cycle every 5 seconds
  let cycleTimer = setInterval(() => {
    setPhase((currentPhase + 1) % PHASES.length);
  }, 5000);

  // Pause on hover
  const panel = document.querySelector('.lifecycle-panel');
  if (panel) {
    panel.addEventListener('mouseenter', () => clearInterval(cycleTimer));
    panel.addEventListener('mouseleave', () => {
      cycleTimer = setInterval(() => {
        setPhase((currentPhase + 1) % PHASES.length);
      }, 5000);
    });
  }

  // Initial render
  setPhase(0);
}

/* ── Radar Chart (SVG) ────────────────────────────── */
function buildRadarChart() {
  const svg = document.getElementById('radarChart');
  if (!svg) return;

  const cx = 200, cy = 195, R = 145;
  const N = RADAR_DIMS.length;
  const rings = 5;

  // ─ Grid rings
  const gridG = svg.querySelector('#radarGrid');
  for (let r = 1; r <= rings; r++) {
    const radius = (R / rings) * r;
    const pts = getPolygonPoints(cx, cy, radius, N);
    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    poly.setAttribute('points', pts);
    poly.setAttribute('fill', 'none');
    poly.setAttribute('stroke', `rgba(255,255,255,${r === rings ? 0.07 : 0.04})`);
    poly.setAttribute('stroke-width', '1');
    gridG.appendChild(poly);
  }

  // ─ Axes
  const axesG = svg.querySelector('#radarAxes');
  for (let i = 0; i < N; i++) {
    const angle = (Math.PI * 2 * i / N) - Math.PI / 2;
    const x = cx + R * Math.cos(angle);
    const y = cy + R * Math.sin(angle);
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', cx); line.setAttribute('y1', cy);
    line.setAttribute('x2', x); line.setAttribute('y2', y);
    line.setAttribute('stroke', 'rgba(255,255,255,0.06)');
    line.setAttribute('stroke-width', '1');
    axesG.appendChild(line);
  }

  // ─ Labels
  const labelsG = svg.querySelector('#radarLabels');
  RADAR_DIMS.forEach((dim, i) => {
    const angle = (Math.PI * 2 * i / N) - Math.PI / 2;
    const labelR = R + 26;
    const x = cx + labelR * Math.cos(angle);
    const y = cy + labelR * Math.sin(angle);

    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', x);
    text.setAttribute('y', y);
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'middle');
    text.setAttribute('fill', 'rgba(148,163,184,0.9)');
    text.setAttribute('font-size', '10.5');
    text.setAttribute('font-family', 'Inter, sans-serif');
    text.setAttribute('font-weight', '500');

    // Multi-line for long labels
    const words = dim.label.split(' ');
    if (words.length === 1) {
      text.textContent = dim.label;
    } else {
      const mid = Math.ceil(words.length / 2);
      const line1 = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      const line2 = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
      line1.setAttribute('x', x); line1.setAttribute('dy', '-7');
      line2.setAttribute('x', x); line2.setAttribute('dy', '14');
      line1.textContent = words.slice(0, mid).join(' ');
      line2.textContent = words.slice(mid).join(' ');
      text.appendChild(line1); text.appendChild(line2);
    }
    labelsG.appendChild(text);
  });

  // ─ Data polygon (animated)
  const dataG = svg.querySelector('#radarData');
  const dataPoints = RADAR_DIMS.map((dim, i) => {
    const angle = (Math.PI * 2 * i / N) - Math.PI / 2;
    return [
      cx + R * dim.value * Math.cos(angle),
      cy + R * dim.value * Math.sin(angle)
    ];
  });

  // Start from zero
  const zeroPoints = RADAR_DIMS.map((_, i) => {
    const angle = (Math.PI * 2 * i / N) - Math.PI / 2;
    return [
      cx + 0.01 * Math.cos(angle),
      cy + 0.01 * Math.sin(angle)
    ];
  });

  dataG.setAttribute('points', zeroPoints.map(p => p.join(',')).join(' '));

  // Animate polygon with IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animatePolygon(dataG, zeroPoints, dataPoints, 1200);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  const radarWrap = document.querySelector('.radar-wrap');
  if (radarWrap) observer.observe(radarWrap);

  // ─ Dots on axes
  const dotsG = svg.querySelector('#radarDots');
  dataPoints.forEach((pt) => {
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', pt[0]);
    circle.setAttribute('cy', pt[1]);
    circle.setAttribute('r', '4');
    circle.setAttribute('fill', 'rgba(0,207,255,0.9)');
    circle.setAttribute('stroke', 'rgba(0,207,255,0.3)');
    circle.setAttribute('stroke-width', '3');
    dotsG.appendChild(circle);
  });
}

function getPolygonPoints(cx, cy, r, n) {
  return Array.from({ length: n }, (_, i) => {
    const angle = (Math.PI * 2 * i / n) - Math.PI / 2;
    return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
  }).join(' ');
}

function animatePolygon(poly, from, to, duration) {
  const start = performance.now();
  function step(now) {
    const t = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    const pts = from.map((f, i) => {
      const tx = f[0] + (to[i][0] - f[0]) * ease;
      const ty = f[1] + (to[i][1] - f[1]) * ease;
      return `${tx},${ty}`;
    }).join(' ');
    poly.setAttribute('points', pts);
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ── Smooth hover glow on cards ───────────────────── */
document.addEventListener('mousemove', (e) => {
  const cards = document.querySelectorAll('.bento-card, .role-card, .module-card, .trust-card');
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
    const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
  });
});

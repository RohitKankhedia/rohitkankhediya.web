/* ==========================================================================
   ROHIT KANKHEDIA — 2027 "SYSTEMS IN MOTION" CAREER & CREATOR ENGINE
   ========================================================================== */
(function () {
  'use strict';

  var PROFILE = {
    email: 'rohit_kankhedia@hotmail.com',
    formEndpoint: '', // Optional: add Formspree / Web3Forms endpoint URL for instant HTTP delivery
    bookingUrl: '',   // Optional: add Cal.com / Calendly link
    youtubeChannelId: 'UCMzSsYlStL_3QzDQJHFbx3g',
    youtubeApiKey: '', // Optional: YouTube Data API v3 key for millisecond-live sub/view counters
    linkedinPostUrl: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7491005869900529664?collapsed=1',
    endorsements: [
      { skill: 'Generative AI', count: 20 },
      { skill: 'Cloud Architecture', count: 18 },
      { skill: 'System Design', count: 15 },
      { skill: 'Process Automation', count: 14 },
      { skill: 'Enterprise Architecture', count: 12 },
      { skill: 'Leadership', count: 12 },
      { skill: 'AI Strategy', count: 10 },
      { skill: 'Content Creation', count: 9 }
    ],
    weeklyKm: [
      { week: 'W1', km: 32.5, note: 'Base aerobic block · 5 KM weekdays + 7.5 KM Sunday' },
      { week: 'W2', km: 35.0, note: 'Consistent 5 KM daily cadence' },
      { week: 'W3', km: 38.2, note: 'Tempo intervals + mobility recovery' },
      { week: 'W4', km: 34.0, note: 'Deload & yoga recovery focus' },
      { week: 'W5', km: 39.5, note: 'Long Sunday endurance run (12 KM)' },
      { week: 'W6', km: 41.0, note: 'Peak marathon conditioning week' },
      { week: 'W7', km: 40.4, note: 'Sustained cadence + 5 AM starts' },
      { week: 'W8', km: 42.5, note: 'Strongest 8-week endurance output' }
    ]
  };

  var ytLive = {
    videos: 121,
    subs: 117,
    views: 12450
  };

  var LENS_COPY = {
    all: {
      ribbon: 'AI ARCHITECT · 5 KM RUNNER · MOTOVLOGGER',
      title: 'Built to <span class="serif-italic">scale</span>. Trained to <span class="serif-italic accent-word">endure</span>.',
      get lead() { return '<strong>Rohit Kankhedia</strong> — 50+ AI automations shipped. 5 KM run every morning. <span class="yt-video-count">' + ytLive.videos + '</span> videos on <em>Tejas</em>.'; },
      cta: 'Scope a Build →',
      lane: 'AI Architecture Advisory',
      heroCard: 'ai',
      comicImg: 'assets/comic-hero.jpg',
      comicTag: '00 // SYSTEMS IN MOTION'
    },
    ai: {
      ribbon: 'AI ARCHITECTURE MODE · CTO & ENTERPRISE ADVISORY',
      title: 'Enterprise <span class="serif-italic">AI systems</span> built for SLAs, not demos.',
      lead: '<strong>50+ automations</strong>, <strong>30+ prod launches</strong>, and <strong>15+ companies advised</strong>.',
      cta: 'Book AI Advisory →',
      lane: 'AI Architecture Advisory',
      heroCard: 'ai',
      comicImg: 'assets/comic-architect.jpg',
      comicTag: '01 // PRODUCTION GEN-AI'
    },
    moto: {
      ribbon: 'CREATOR & SPONSOR MODE · @ROHITRIDESTEJAS',
      title: 'Stories on <span class="serif-italic accent-word">Tejas</span> — Ladakh &amp; beyond.',
      get lead() { return '<strong><span class="yt-video-count">' + ytLive.videos + '</span> videos</strong> &amp; <strong><span class="yt-sub-count">' + ytLive.subs + '</span> subscribers</strong> in 4K on a <strong>Suzuki V-Strom 250 SX</strong>.'; },
      cta: 'Request Media Kit →',
      lane: 'Brand & Moto Sponsorship',
      heroCard: 'moto',
      comicImg: 'assets/comic-tejas.jpg',
      comicTag: '03 // ROHIT RIDES TEJAS'
    },
    endurance: {
      ribbon: 'ENDURANCE OS · 5 KM DAILY BASELINE',
      title: 'Daily <span class="serif-italic">5 KM</span> runs, yoga, and <span class="serif-italic accent-word">stillness.</span>',
      lead: '<strong>2-hour daily discipline</strong> — 5 KM run, marathon conditioning, and <strong>100+ meditations</strong>.',
      cta: 'Invite for Speaking →',
      lane: 'Speaking / Podcast',
      heroCard: 'ai',
      comicImg: 'assets/comic-endurance.jpg',
      comicTag: '02 // ENDURANCE & STILLNESS'
    }
  };

  var BLUEPRINTS = {
    agentic: {
      tag: 'BLUEPRINT 01 // GENERATIVE AI',
      title: 'Autonomous Enterprise Agentic Ops',
      summary: 'Designed for high-volume enterprise support and internal operations where hallucination-prone chat wrappers failed SLAs.',
      flow: ['Enterprise Knowledge + APIs', 'Hybrid Vector + Keyword RAG', 'Policy & Guardrail Router', 'Deterministic Tool Execution', 'Human-in-the-Loop Audit'],
      outcomes: [
        '68% faster ticket & workflow resolution in production',
        'Strict schema validation and citation grounding on every action',
        'Full observability with fallback routing on latency spikes'
      ],
      stack: 'Generative AI · Multi-Agent Orchestration · Hybrid RAG · Cloud Observability',
      lane: 'AI Architecture Advisory'
    },
    automation: {
      tag: 'BLUEPRINT 02 // PROCESS AUTOMATION',
      title: 'Zero-Touch Workflow & Ops Mesh',
      summary: 'Replaced manual spreadsheet handoffs across CRM, invoicing, approvals, and reporting with resilient event-driven pipelines.',
      flow: ['CRM / Webhook Triggers', 'Idempotent Event Queue', 'Business Rules Engine', 'Automated Enrichment & Sync', 'Slack / Email Exception Alerts'],
      outcomes: [
        '50+ end-to-end automation pipelines deployed for real business teams',
        'Eliminated repetitive cross-tool manual reconciliation',
        'Automatic retries & dead-letter handling prevent silent failures'
      ],
      stack: 'Process Automation · Event-Driven Queues · REST/Webhook Integrations · Audit Logs',
      lane: 'End-to-End Automation Build'
    },
    cloud: {
      tag: 'BLUEPRINT 03 // CLOUD & SYSTEM DESIGN',
      title: 'Cloud-Native Scale & AI Gateway',
      summary: 'Unified multi-model AI gateway and microservices backbone engineered for predictable cost, low latency, and enterprise security.',
      flow: ['Edge Auth & Rate Limit', 'Semantic Response Cache', 'Model Cost/Latency Router', 'Microservices Core', 'Real-Time Telemetry & SLA'],
      outcomes: [
        '30+ enterprise systems & AI solutions delivered in production',
        'Significant token/compute savings via semantic caching & smart routing',
        'Clean modular boundaries enabling rapid team onboarding'
      ],
      stack: 'Cloud Architecture · System Design · Enterprise Architecture · API Gateways',
      lane: 'AI Architecture Advisory'
    }
  };

  var FIELD_NOTES = {
    'rag-production': {
      tag: 'FIELD NOTE 01 // GEN-AI ARCHITECTURE',
      title: 'Why 80% of Enterprise RAG Pipelines Fail After the Demo',
      body: [
        'Most RAG prototypes look magical on 20 clean PDFs and collapse the moment real enterprise data hits production: tables break across chunks, permissions leak, and latency spikes above 4 seconds.',
        'Across enterprise deployments, three architectural shifts separate a demo from a dependable production system:'
      ],
      bullets: [
        '<strong>Hybrid Retrieval + Reranking:</strong> Dense embeddings alone miss exact SKUs, policy IDs, and error codes. Combining BM25 lexical search with vector similarity and a fast cross-encoder reranker immediately lifts precision.',
        '<strong>Schema-First Guardrails & Citations:</strong> Never trust raw prose from an LLM for operational actions. Enforce typed JSON schemas, explicit citation spans, and confidence thresholds that escalate to deterministic workflows when uncertain.',
        '<strong>Semantic Caching & Tiered Routing:</strong> Route 60–70% of recurring queries through an edge semantic cache or compact fast model before escalating complex reasoning to frontier models.'
      ],
      lane: 'AI Architecture Advisory'
    },
    'event-automation': {
      tag: 'FIELD NOTE 02 // PROCESS AUTOMATION',
      title: 'Idempotent Automation: Lessons from 50+ Production Workflows',
      body: [
        'The fastest way to break trust in business automation is silent failure — a webhook drops during a deploy, or a retry triggers duplicate invoices.',
        'Every workflow in a zero-touch ops mesh should obey three non-negotiable rules:'
      ],
      bullets: [
        '<strong>Idempotency Keys Everywhere:</strong> Every incoming trigger carries a deterministic event key so retries never create duplicate records.',
        '<strong>Dead-Letter Visibility:</strong> Failed events land in an inspectable dead-letter queue with human-readable Slack/email diagnostics rather than vanishing in logs.',
        '<strong>Decoupled State Machines:</strong> Keep business rules separate from vendor API adapters so swapping a CRM or billing provider takes hours, not quarters.'
      ],
      lane: 'End-to-End Automation Build'
    },
    'ladakh-systems': {
      tag: 'FIELD NOTE 03 // SYSTEMS & ROAD',
      title: 'Systems Thinking: From Ladakh Passes on Tejas to Production LLMs',
      body: [
        'People often ask how riding a Suzuki V-Strom 250 SX across high-altitude mountain passes connects to architecting enterprise AI systems. In reality, both are exercises in failure-mode engineering.',
        'At 14,000 feet near Pangong Lake in a storm — or at 5:30 AM on a daily 5 KM run — there are no shortcuts for preparation:'
      ],
      bullets: [
        '<strong>Redundancy Before You Need It:</strong> Dual camera rigs, isolated audio, and spare fuses on Tejas follow the exact same mindset as multi-region fallbacks and model routers in cloud systems.',
        '<strong>Observability Over Guesswork:</strong> Watch your telemetry (pace, fuel range, P95 latency, token burn) continuously rather than reacting after an outage.',
        '<strong>Calm Execution Under Pressure:</strong> Daily running and 100+ mindfulness sessions train the stillness required when production traffic surges or weather turns.'
      ],
      lane: 'Speaking / Podcast'
    }
  };

  var ASK_ANSWERS = {
    ai: '<strong>AI & Architecture Stack:</strong> Rohit specializes in Generative AI systems, Enterprise & Cloud Architecture, System Design, and Process Automation — having shipped <strong>50+ automation projects</strong>, <strong>30+ production solutions</strong>, and advised <strong>15+ companies</strong>. Top peer-endorsed strengths include Generative AI (20), Cloud Architecture (18), and System Design (15).',
    hire: '<strong>Working Together:</strong> Available for AI Architecture Advisory sprints, End-to-End Automation builds, and Technical Leadership consulting. Use the <strong>Collaboration Concierge</strong> at the bottom of the page or email <strong>rohit_kankhedia@hotmail.com</strong> (typical response within 48 hours).',
    get tejas() { return '<strong>Rohit Rides Tejas & Brand Collabs:</strong> Shot on <em>Tejas</em> (Suzuki V-Strom 250 SX) with 4K action cameras and a dedicated field audio rig across ' + ytLive.videos + ' videos and ' + ytLive.subs + ' subscribers. Open to riding gear teardowns, tech-on-the-road integrations, and expedition sponsorships.'; },
    routine: '<strong>Endurance & Mindfulness OS:</strong> Every morning begins with a structured 2-hour block: a non-negotiable <strong>5 KM daily run</strong> (~35–42.5 KM/week), yoga & mobility recovery, and mindfulness meditation (100+ sessions completed).'
  };

  /* ------------------------------------------------------------------------
     THEME TOGGLE
     ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById('themeToggle');
  var savedTheme = localStorage.getItem('rk_theme_2027');
  if (savedTheme === 'paper' || savedTheme === 'obsidian') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'paper' ? 'obsidian' : 'paper';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('rk_theme_2027', next);
    });
  }

  /* ------------------------------------------------------------------------
     SMART URL LENS SWITCHER (?mode=ai | ?mode=moto | ?mode=endurance)
     ------------------------------------------------------------------------ */
  var currentLens = 'all';
  var lensPills = document.querySelectorAll('.lens-pill');
  var heroRibbon = document.getElementById('heroRibbon');
  var heroTitle = document.getElementById('heroTitle');
  var heroLead = document.getElementById('heroLead');
  var heroPrimaryCta = document.getElementById('heroPrimaryCta');
  var heroComicImg = document.getElementById('heroComicImg');
  var heroComicTag = document.getElementById('heroComicTag');
  var copyModeLinkBtn = document.getElementById('copyModeLinkBtn');

  function applyLens(lens, syncUrl) {
    if (!LENS_COPY[lens]) lens = 'all';
    currentLens = lens;
    var cfg = LENS_COPY[lens];
    document.documentElement.setAttribute('data-lens', lens);

    lensPills.forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lens') === lens);
    });

    if (heroRibbon) heroRibbon.textContent = cfg.ribbon;
    if (heroTitle) heroTitle.innerHTML = cfg.title;
    if (heroLead) heroLead.innerHTML = cfg.lead;
    if (heroPrimaryCta) heroPrimaryCta.textContent = cfg.cta;
    if (heroComicImg && cfg.comicImg) heroComicImg.setAttribute('src', cfg.comicImg);
    if (heroComicTag && cfg.comicTag) heroComicTag.textContent = cfg.comicTag;

    if (cfg.lane) selectConciergeLane(cfg.lane);

    if (syncUrl && window.history && window.history.replaceState) {
      var url = new URL(window.location.href);
      if (lens === 'all') url.searchParams.delete('mode');
      else url.searchParams.set('mode', lens);
      window.history.replaceState({}, '', url.toString());
    }
  }

  lensPills.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLens(btn.getAttribute('data-lens'), true);
    });
  });

  if (copyModeLinkBtn) {
    copyModeLinkBtn.addEventListener('click', function () {
      var url = new URL(window.location.href);
      if (currentLens === 'all') url.searchParams.delete('mode');
      else url.searchParams.set('mode', currentLens);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url.toString()).then(function () {
          var prev = copyModeLinkBtn.textContent;
          copyModeLinkBtn.textContent = 'Copied URL ✓';
          setTimeout(function () { copyModeLinkBtn.textContent = prev; }, 1800);
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE AI SYSTEM SIZER (IN HERO EXEC CARD)
     ------------------------------------------------------------------------ */
  var simPattern = 'rag';
  var simVolume = document.getElementById('simVolume');
  var simVolVal = document.getElementById('simVolVal');
  var simPatternTag = document.getElementById('simPatternTag');
  var simLatency = document.getElementById('simLatency');
  var simSavings = document.getElementById('simSavings');
  var simStack = document.getElementById('simStack');

  var SIM_PROFILES = {
    rag: {
      tag: 'Hybrid RAG + Guardrails',
      baseMs: 390,
      savings: '-44%',
      stack: 'Vector + BM25 + Router'
    },
    agent: {
      tag: 'Multi-Agent Tool Ops',
      baseMs: 780,
      savings: '-38%',
      stack: 'Orchestrator + Audit Queue'
    },
    gateway: {
      tag: 'Semantic Cached Gateway',
      baseMs: 165,
      savings: '-62%',
      stack: 'Edge Cache + Tiered LLM'
    }
  };

  function updateSimulator() {
    if (!simVolume) return;
    var kPerDay = Number(simVolume.value);
    var p = SIM_PROFILES[simPattern] || SIM_PROFILES.rag;
    var scalePenalty = Math.round((kPerDay - 25) * 1.4);
    var estMs = Math.max(95, p.baseMs + scalePenalty);

    if (simVolVal) simVolVal.textContent = (kPerDay * 1000).toLocaleString() + ' / day';
    if (simPatternTag) simPatternTag.textContent = p.tag;
    if (simLatency) simLatency.textContent = '~' + estMs + ' ms';
    if (simSavings) simSavings.textContent = p.savings;
    if (simStack) simStack.textContent = p.stack;
  }

  if (simVolume) {
    simVolume.addEventListener('input', updateSimulator);
  }
  document.querySelectorAll('.sim-pill').forEach(function (pill) {
    pill.addEventListener('click', function () {
      simPattern = pill.getAttribute('data-pattern');
      document.querySelectorAll('.sim-pill').forEach(function (b) { b.classList.toggle('active', b === pill); });
      updateSimulator();
    });
  });
  updateSimulator();

  /* ------------------------------------------------------------------------
     MOBILE DRAWER
     ------------------------------------------------------------------------ */
  var mobileMenuBtn = document.getElementById('mobileMenuBtn');
  var mobileDrawer = document.getElementById('mobileDrawer');
  var drawerClose = document.getElementById('drawerClose');

  function setDrawer(open) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', function () { setDrawer(true); });
  if (drawerClose) drawerClose.addEventListener('click', function () { setDrawer(false); });
  document.querySelectorAll('.drawer-link').forEach(function (link) {
    link.addEventListener('click', function () { setDrawer(false); });
  });

  /* ------------------------------------------------------------------------
     LIVE YOUTUBE SYNC (PUBLIC METRICS + LIVE RSS + OPTIONAL YT DATA API V3)
     ------------------------------------------------------------------------ */
  function fmtStat(n) {
    n = Number(n);
    if (!isFinite(n)) return '—';
    if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
    if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
    return String(n);
  }

  function applyYouTubeStats(yt) {
    if (!yt) return;
    if (yt.total_videos) ytLive.videos = Number(yt.total_videos);
    if (yt.subscribers) ytLive.subs = Number(yt.subscribers);
    if (yt.total_views) ytLive.views = Number(yt.total_views);

    var vEl = document.getElementById('bentoVideos');
    var sEl = document.getElementById('bentoSubs');
    var vwEl = document.getElementById('bentoViews');
    if (vEl) vEl.textContent = fmtStat(ytLive.videos);
    if (sEl) sEl.textContent = fmtStat(ytLive.subs);
    if (vwEl) vwEl.textContent = fmtStat(ytLive.views);

    document.querySelectorAll('.yt-video-count').forEach(function (el) { el.textContent = ytLive.videos; });
    document.querySelectorAll('.yt-sub-count').forEach(function (el) { el.textContent = ytLive.subs; });

    if (yt.latest_video) {
      updateLatestVideoUI(yt.latest_video.title, yt.latest_video.published, yt.latest_video.id, yt.latest_video.url);
    }
  }

  function updateLatestVideoUI(title, isoDate, videoId, url) {
    var tEl = document.getElementById('featuredEpTitle');
    var mEl = document.getElementById('featuredEpMeta');
    var thumbEl = document.getElementById('latestEpThumb');
    var linkEl = document.getElementById('featuredEpLink');

    if (tEl && title) tEl.textContent = title;
    if (mEl && isoDate) {
      var d = new Date(isoDate);
      var dateStr = isNaN(d.getTime()) ? '' : d.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
      mEl.textContent = (dateStr ? dateStr + ' · ' : '') + '@RohitRidesTejas';
    }
    if (thumbEl && videoId) {
      thumbEl.src = 'https://i.ytimg.com/vi/' + videoId + '/mqdefault.jpg';
    }
    if (linkEl && (url || videoId)) {
      linkEl.href = url || ('https://www.youtube.com/watch?v=' + videoId);
    }
  }

  function syncYouTubeLive() {
    var syncBadge = document.getElementById('ytSyncBadge');

    // 1. Fresh baseline from pre-synced JSON (updated via GitHub Action every 2h)
    fetch('data/public_metrics.json', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && data.youtube) applyYouTubeStats(data.youtube);
      })
      .catch(function () { /* keep HTML defaults */ });

    // 2. Live newest video + thumbnail via CORS-enabled RSS-to-JSON feed on every page open
    var rssUrl = 'https://www.youtube.com/feeds/videos.xml?channel_id=' + PROFILE.youtubeChannelId;
    fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(rssUrl))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || d.status !== 'ok' || !d.items || !d.items.length) return;
        var item = d.items[0];
        var match = (item.link || item.guid || '').match(/[?&]v=([\w-]{6,})/);
        var vid = match ? match[1] : '';
        updateLatestVideoUI(item.title, item.pubDate, vid, item.link);
        if (syncBadge) syncBadge.textContent = 'LIVE RSS SYNCED';
      })
      .catch(function () { /* silent fallback to public_metrics.json */ });

    // 3. Optional real-time subscriber & video counts via YouTube Data API v3
    if (PROFILE.youtubeApiKey) {
      fetch('https://www.googleapis.com/youtube/v3/channels?part=statistics&id=' + PROFILE.youtubeChannelId + '&key=' + encodeURIComponent(PROFILE.youtubeApiKey))
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          var s = d && d.items && d.items[0] && d.items[0].statistics;
          if (!s) return;
          applyYouTubeStats({
            subscribers: Number(s.subscriberCount),
            total_videos: Number(s.videoCount),
            total_views: Number(s.viewCount)
          });
          if (syncBadge) syncBadge.textContent = 'LIVE API SYNCED';
        })
        .catch(function () { /* keep synced baseline */ });
    }
  }
  syncYouTubeLive();

  /* ------------------------------------------------------------------------
     INTERACTIVE ENDURANCE SVG CHART
     ------------------------------------------------------------------------ */
  function renderEnduranceSvg() {
    var wrap = document.getElementById('runSvgWrap');
    var readout = document.getElementById('chartReadout');
    if (!wrap) return;

    var data = PROFILE.weeklyKm;
    var w = 440, h = 190, padL = 28, padR = 16, padT = 20, padB = 28;
    var min = 28, max = 46;
    var innerW = w - padL - padR;
    var innerH = h - padT - padB;

    var pts = data.map(function (d, i) {
      var x = padL + (i * innerW) / (data.length - 1);
      var y = padT + innerH - ((d.km - min) / (max - min)) * innerH;
      return { x: x, y: y, d: d };
    });

    var linePath = pts.map(function (p, i) { return (i === 0 ? 'M' : 'L') + p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
    var areaPath = linePath + ' L' + pts[pts.length - 1].x.toFixed(1) + ',' + (h - padB) + ' L' + pts[0].x.toFixed(1) + ',' + (h - padB) + ' Z';

    var gridLines = [30, 36, 42].map(function (val) {
      var gy = padT + innerH - ((val - min) / (max - min)) * innerH;
      return '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) + '" stroke="currentColor" stroke-opacity="0.12" stroke-dasharray="3 3" />' +
             '<text x="2" y="' + (gy + 4).toFixed(1) + '" font-size="10" fill="currentColor" opacity="0.55" font-family="JetBrains Mono, monospace">' + val + '</text>';
    }).join('');

    var xLabels = pts.map(function (p) {
      return '<text x="' + p.x.toFixed(1) + '" y="' + (h - 6) + '" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="JetBrains Mono, monospace">' + p.d.week + '</text>';
    }).join('');

    var dots = pts.map(function (p, idx) {
      return '<circle class="chart-dot" data-idx="' + idx + '" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="5" fill="var(--accent)" stroke="var(--surface)" stroke-width="2" style="cursor:pointer" />';
    }).join('');

    wrap.innerHTML =
      '<svg viewBox="0 0 ' + w + ' ' + h + '" width="100%" height="190" role="img" aria-label="Weekly running kilometers chart">' +
      '<defs><linearGradient id="runGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="var(--accent)" stop-opacity="0.32" />' +
      '<stop offset="100%" stop-color="var(--accent)" stop-opacity="0.0" />' +
      '</linearGradient></defs>' +
      gridLines +
      '<path d="' + areaPath + '" fill="url(#runGrad)" />' +
      '<path d="' + linePath + '" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />' +
      xLabels + dots +
      '</svg>';

    wrap.querySelectorAll('.chart-dot').forEach(function (dot) {
      dot.addEventListener('mouseenter', function () {
        var item = data[Number(dot.getAttribute('data-idx'))];
        if (readout && item) {
          readout.innerHTML = '<span class="mono-label">' + item.week + ' // ' + item.km + ' KM</span><strong>' + item.note + '</strong>';
        }
      });
    });
  }
  renderEnduranceSvg();

  var volPanel = document.getElementById('telemetryVolume');
  var protoPanel = document.getElementById('telemetryProtocol');
  var telemetryTitle = document.getElementById('telemetryTitle');
  document.querySelectorAll('.seg-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-chart');
      document.querySelectorAll('.seg-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
      if (volPanel && protoPanel) {
        volPanel.classList.toggle('hidden', mode !== 'volume');
        protoPanel.classList.toggle('hidden', mode !== 'protocol');
      }
      if (telemetryTitle) {
        telemetryTitle.textContent = mode === 'volume' ? '8-Week Run Volume' : 'Daily 2-Hr Protocol';
      }
    });
  });

  /* ------------------------------------------------------------------------
     SKILLS ENDORSEMENTS & LINKEDIN EMBED TOGGLE
     ------------------------------------------------------------------------ */
  var skillsBars = document.getElementById('skillsBars');
  if (skillsBars) {
    var maxCount = Math.max.apply(null, PROFILE.endorsements.map(function (e) { return e.count; }));
    skillsBars.innerHTML = PROFILE.endorsements.map(function (item) {
      var pct = Math.round((item.count / maxCount) * 100);
      return '<div class="skill-bar-row">' +
        '<span>' + item.skill + '</span>' +
        '<div class="skill-track"><div class="skill-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="skill-count">' + item.count + '</span>' +
      '</div>';
    }).join('');
  }

  var toggleLiBtn = document.getElementById('toggleLiEmbedBtn');
  var liEmbedBox = document.getElementById('liEmbedBox');
  var liIframe = document.getElementById('liIframe');
  var liLoaded = false;

  if (toggleLiBtn && liEmbedBox && liIframe) {
    toggleLiBtn.addEventListener('click', function () {
      var willShow = liEmbedBox.classList.contains('hidden');
      if (willShow && !liLoaded) {
        liIframe.src = PROFILE.linkedinPostUrl;
        liLoaded = true;
      }
      liEmbedBox.classList.toggle('hidden', !willShow);
      toggleLiBtn.textContent = willShow ? 'Hide Live Embed' : 'Load Live Embed';
    });
  }

  /* ------------------------------------------------------------------------
     MODALS (BLUEPRINTS + FIELD NOTES + COMMAND CENTER ⌘K)
     ------------------------------------------------------------------------ */
  function openModal(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.classList.add('hidden');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-close-modal]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      closeModal(btn.getAttribute('data-close-modal'));
    });
  });
  document.querySelectorAll('.modal-backdrop').forEach(function (backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  /* Blueprint Drawer */
  function showBlueprint(key) {
    var bp = BLUEPRINTS[key];
    if (!bp) return;
    document.getElementById('bpModalTag').textContent = bp.tag;
    document.getElementById('bpModalTitle').textContent = bp.title;
    var flowHtml = bp.flow.map(function (node) { return '<span class="bp-node">' + node + '</span>'; }).join('');
    var outcomesHtml = bp.outcomes.map(function (o) { return '<li>' + o + '</li>'; }).join('');

    document.getElementById('bpModalBody').innerHTML =
      '<p style="margin-top:0;color:var(--text-muted)">' + bp.summary + '</p>' +
      '<div class="mono-label">SYSTEM ARCHITECTURE FLOW</div>' +
      '<div class="bp-detail-flow">' + flowHtml + '</div>' +
      '<div class="mono-label">MEASURABLE OUTCOMES</div>' +
      '<ul style="margin:8px 0 16px;padding-left:18px">' + outcomesHtml + '</ul>' +
      '<p class="mono-label" style="margin-bottom:18px">STACK // ' + bp.stack + '</p>' +
      '<button type="button" class="btn btn-accent" id="bpScopeBtn">Scope a similar system →</button>';

    document.getElementById('bpScopeBtn').addEventListener('click', function () {
      closeModal('blueprintModal');
      selectConciergeLane(bp.lane);
      document.getElementById('connect').scrollIntoView({ behavior: 'smooth' });
    });
    openModal('blueprintModal');
  }

  document.querySelectorAll('.blueprint-card').forEach(function (card) {
    card.addEventListener('click', function () { showBlueprint(card.getAttribute('data-blueprint')); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showBlueprint(card.getAttribute('data-blueprint'));
      }
    });
  });

  /* Field Note Reader Modal */
  function showFieldNote(noteId) {
    var note = FIELD_NOTES[noteId];
    if (!note) return;
    document.getElementById('bpModalTag').textContent = note.tag;
    document.getElementById('bpModalTitle').textContent = note.title;
    var paras = note.body.map(function (p) { return '<p>' + p + '</p>'; }).join('');
    var bullets = note.bullets.map(function (b) { return '<li>' + b + '</li>'; }).join('');

    document.getElementById('bpModalBody').innerHTML =
      '<div class="article-body">' + paras + '<ul>' + bullets + '</ul></div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px;">' +
        '<button type="button" class="btn btn-accent" id="noteScopeBtn">Discuss This Architecture →</button>' +
        '<button type="button" class="btn btn-outline" id="copyNoteUrlBtn">Copy Direct Article Link</button>' +
      '</div>';

    document.getElementById('noteScopeBtn').addEventListener('click', function () {
      closeModal('blueprintModal');
      selectConciergeLane(note.lane);
      document.getElementById('connect').scrollIntoView({ behavior: 'smooth' });
    });

    var copyBtn = document.getElementById('copyNoteUrlBtn');
    copyBtn.addEventListener('click', function () {
      var u = new URL(window.location.href);
      u.searchParams.set('note', noteId);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(u.toString()).then(function () {
          copyBtn.textContent = 'Article Link Copied ✓';
        });
      }
    });
    openModal('blueprintModal');
  }

  document.querySelectorAll('.note-card, .compact-note-row').forEach(function (card) {
    card.addEventListener('click', function () { showFieldNote(card.getAttribute('data-note')); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showFieldNote(card.getAttribute('data-note'));
      }
    });
  });

  /* Command Center / Resume Tabs */
  function switchCmdTab(tabName) {
    document.querySelectorAll('.cmd-tab').forEach(function (t) {
      var active = t.getAttribute('data-tab') === tabName;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.cmd-panel').forEach(function (p) {
      p.classList.toggle('hidden', p.id !== 'tab-' + tabName);
    });
  }

  document.querySelectorAll('.cmd-tab').forEach(function (tab) {
    tab.addEventListener('click', function () { switchCmdTab(tab.getAttribute('data-tab')); });
  });

  function openCmdCenter(initialTab) {
    switchCmdTab(initialTab || 'ask');
    openModal('cmdModal');
    if (initialTab === 'ask' || !initialTab) {
      setTimeout(function () {
        var inp = document.getElementById('askInput');
        if (inp) inp.focus();
      }, 60);
    }
  }

  var openCmdBtn = document.getElementById('openCmdBtn');
  var heroResumeBtn = document.getElementById('heroResumeBtn');
  var footerResumeBtn = document.getElementById('footerResumeBtn');
  var mobileOpenResume = document.getElementById('mobileOpenResume');
  var openMediaKitBtn = document.getElementById('openMediaKitBtn');

  if (openCmdBtn) openCmdBtn.addEventListener('click', function () { openCmdCenter('ask'); });
  if (heroResumeBtn) heroResumeBtn.addEventListener('click', function () { openCmdCenter('resume'); });
  if (footerResumeBtn) footerResumeBtn.addEventListener('click', function () { openCmdCenter('resume'); });
  if (mobileOpenResume) mobileOpenResume.addEventListener('click', function () { setDrawer(false); openCmdCenter('resume'); });
  if (openMediaKitBtn) openMediaKitBtn.addEventListener('click', function () { openCmdCenter('mediakit'); });

  var scopeSponsorBtn = document.getElementById('scopeSponsorBtn');
  if (scopeSponsorBtn) {
    scopeSponsorBtn.addEventListener('click', function () {
      closeModal('cmdModal');
      selectConciergeLane('Brand & Moto Sponsorship');
      document.getElementById('connect').scrollIntoView({ behavior: 'smooth' });
    });
  }

  var printResumeBtn = document.getElementById('printResumeBtn');
  if (printResumeBtn) {
    printResumeBtn.addEventListener('click', function () { window.print(); });
  }

  /* Ask Profile Q&A Engine */
  var askAnswer = document.getElementById('askAnswer');
  var askInput = document.getElementById('askInput');
  if (askAnswer) askAnswer.innerHTML = ASK_ANSWERS.ai;

  document.querySelectorAll('#askChips button').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var q = chip.getAttribute('data-q');
      if (askAnswer && ASK_ANSWERS[q]) askAnswer.innerHTML = ASK_ANSWERS[q];
    });
  });

  if (askInput && askAnswer) {
    askInput.addEventListener('input', function () {
      var v = askInput.value.toLowerCase();
      if (!v.trim()) { askAnswer.innerHTML = ASK_ANSWERS.ai; return; }
      if (v.includes('bike') || v.includes('tejas') || v.includes('moto') || v.includes('youtube') || v.includes('sponsor')) {
        askAnswer.innerHTML = ASK_ANSWERS.tejas;
      } else if (v.includes('run') || v.includes('yoga') || v.includes('medit') || v.includes('routine') || v.includes('fitness')) {
        askAnswer.innerHTML = ASK_ANSWERS.routine;
      } else if (v.includes('hire') || v.includes('contact') || v.includes('consult') || v.includes('email') || v.includes('price')) {
        askAnswer.innerHTML = ASK_ANSWERS.hire;
      } else {
        askAnswer.innerHTML = ASK_ANSWERS.ai;
      }
    });
  }

  /* Keyboard shortcuts */
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCmdCenter('ask');
    } else if (e.key === 'Escape') {
      closeModal('blueprintModal');
      closeModal('cmdModal');
      closeModal('toolsModal');
      setDrawer(false);
    }
  });

  /* ------------------------------------------------------------------------
     SMART COLLABORATION CONCIERGE
     ------------------------------------------------------------------------ */
  var state = {
    lane: 'AI Architecture Advisory',
    format: '2-Week Architecture Sprint'
  };

  function selectConciergeLane(laneName) {
    state.lane = laneName;
    document.querySelectorAll('#laneChoices .choice-chip').forEach(function (c) {
      c.classList.toggle('active', c.getAttribute('data-lane') === laneName);
    });
    updateBriefPreview();
  }

  function updateBriefPreview() {
    var preview = document.getElementById('briefPreview');
    if (!preview) return;
    var name = (document.getElementById('cName') && document.getElementById('cName').value.trim()) || '[Your Name]';
    var email = (document.getElementById('cEmail') && document.getElementById('cEmail').value.trim()) || '[your@email.com]';
    var note = (document.getElementById('cNote') && document.getElementById('cNote').value.trim()) || '[Project context or collaboration idea]';

    preview.textContent =
      'TRACK   : ' + state.lane + '\n' +
      'FORMAT  : ' + state.format + '\n' +
      'FROM    : ' + name + ' (' + email + ')\n' +
      'BRIEF   : ' + note;
  }

  document.querySelectorAll('#laneChoices .choice-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      selectConciergeLane(chip.getAttribute('data-lane'));
    });
  });

  document.querySelectorAll('#formatChoices .choice-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      state.format = chip.getAttribute('data-format');
      document.querySelectorAll('#formatChoices .choice-chip').forEach(function (c) {
        c.classList.toggle('active', c === chip);
      });
      updateBriefPreview();
    });
  });

  ['cName', 'cEmail', 'cNote'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', updateBriefPreview);
  });
  updateBriefPreview();

  var conciergeForm = document.getElementById('conciergeForm');
  var feedback = document.getElementById('conciergeFeedback');

  if (conciergeForm) {
    conciergeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('cName').value.trim();
      var email = document.getElementById('cEmail').value.trim();
      var note = document.getElementById('cNote').value.trim();

      if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !note) {
        feedback.style.color = 'var(--accent)';
        feedback.textContent = 'Please enter your name, a valid email address, and brief context.';
        return;
      }

      if (PROFILE.formEndpoint) {
        feedback.style.color = 'var(--text-muted)';
        feedback.textContent = 'Sending brief...';
        fetch(PROFILE.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ track: state.lane, format: state.format, name: name, email: email, message: note })
        })
          .then(function (res) {
            if (!res.ok) throw new Error('Request failed');
            feedback.style.color = 'var(--emerald)';
            feedback.textContent = 'Brief delivered cleanly — thank you!';
            conciergeForm.reset();
            updateBriefPreview();
          })
          .catch(function () {
            feedback.style.color = 'var(--accent)';
            feedback.textContent = 'Direct send failed — use Copy Brief or Email link instead.';
          });
        return;
      }

      var subject = encodeURIComponent('[' + state.lane + '] Inquiry from ' + name);
      var body = encodeURIComponent(
        'Track: ' + state.lane + '\nFormat: ' + state.format + '\nFrom: ' + name + ' (' + email + ')\n\n' + note
      );
      feedback.style.color = 'var(--emerald)';
      feedback.textContent = 'Opening your email client with the structured brief pre-filled...';
      window.location.href = 'mailto:' + PROFILE.email + '?subject=' + subject + '&body=' + body;
    });
  }

  var copyBriefBtn = document.getElementById('copyBriefBtn');
  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', function () {
      var text = document.getElementById('briefPreview').textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          feedback.style.color = 'var(--emerald)';
          feedback.textContent = 'Structured brief copied to clipboard — ready to paste into email or LinkedIn.';
        });
      }
    });
  }

  /* ------------------------------------------------------------------------
     TELEMETRY COUNT-UP (SMOOTH 650MS EASE-OUT ON LOAD)
     ------------------------------------------------------------------------ */
  function animateTelemetryCounters() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var nodes = document.querySelectorAll('.exec-metric strong');
    if (!nodes.length) return;

    var specs = Array.prototype.map.call(nodes, function (el) {
      var raw = el.textContent.trim();
      var match = raw.match(/^(\d+)(.*)$/);
      return match ? { el: el, target: Number(match[1]), suffix: match[2] } : null;
    }).filter(Boolean);

    var duration = 650;
    var start = performance.now();

    function tick(now) {
      var t = Math.min(1, (now - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      specs.forEach(function (s) {
        var val = Math.round(s.target * eased);
        s.el.textContent = val + s.suffix;
      });
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  animateTelemetryCounters();

  /* ------------------------------------------------------------------------
     FREE TOOLS LAB (ATS RESUME OPTIMIZER + LLM PLANNER + RIDE CHECKLIST)
     ------------------------------------------------------------------------ */
  function openToolsModal(tabName) {
    switchToolTab(tabName || 'ats');
    openModal('toolsModal');
  }

  function switchToolTab(tabName) {
    document.querySelectorAll('[data-tool-tab]').forEach(function (t) {
      var active = t.getAttribute('data-tool-tab') === tabName;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.tool-panel').forEach(function (p) {
      p.classList.toggle('hidden', p.id !== 'tool-panel-' + tabName);
    });
  }

  document.querySelectorAll('[data-tool-tab]').forEach(function (tab) {
    tab.addEventListener('click', function () {
      switchToolTab(tab.getAttribute('data-tool-tab'));
    });
  });

  document.querySelectorAll('.tool-launch-card').forEach(function (card) {
    card.addEventListener('click', function () {
      openToolsModal(card.getAttribute('data-tool'));
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openToolsModal(card.getAttribute('data-tool'));
      }
    });
  });

  /* --- TOOL 1: 100% CLIENT-SIDE ATS RESUME SCORER & REFORMATTER --- */
  var atsFileInput = document.getElementById('atsFileInput');
  var atsFileStatus = document.getElementById('atsFileStatus');
  var atsResumeText = document.getElementById('atsResumeText');
  var atsJdText = document.getElementById('atsJdText');
  var atsSampleBtn = document.getElementById('atsSampleBtn');
  var atsAnalyzeBtn = document.getElementById('atsAnalyzeBtn');
  var atsCopyPromptBtn = document.getElementById('atsCopyPromptBtn');
  var atsFormattedWrap = document.getElementById('atsFormattedWrap');
  var atsFormattedSheet = document.getElementById('atsFormattedSheet');

  var SAMPLE_RESUME =
    'Aarav Mehta\n' +
    'aarav.mehta@email.com | +91 98100 12345 | linkedin.com/in/aaravmehta | Bengaluru, India\n\n' +
    'Summary\n' +
    'Senior Software Engineer with 6 years building cloud backends and Python APIs. Responsible for microservices and team deployments.\n\n' +
    'Experience\n' +
    'Senior Backend Engineer — FinScale Labs (2022 - Present)\n' +
    '- Architected event-driven payment workflows reducing settlement latency by 42% across 1.2M monthly transactions.\n' +
    '- Worked on internal RAG search assistant using Python, FastAPI, and PostgreSQL.\n' +
    '- Automated CI/CD deployment pipelines cutting release time from 45 minutes to 8 minutes.\n\n' +
    'Software Engineer — CloudOps Studio (2020 - 2022)\n' +
    '- Helped with migrating legacy monolith services to AWS ECS and Docker containers.\n\n' +
    'Skills\n' +
    'Python, FastAPI, AWS, Docker, PostgreSQL, Redis, System Design\n\n' +
    'Education\n' +
    'B.Tech Computer Science — NIT Surathkal (2020)';

  var SAMPLE_JD =
    'Looking for a Solutions Architect / AI Engineer experienced in Generative AI, RAG pipelines, Python, AWS, Kubernetes, System Design, Docker, CI/CD, and observability.';

  if (atsSampleBtn) {
    atsSampleBtn.addEventListener('click', function () {
      if (atsResumeText) atsResumeText.value = SAMPLE_RESUME;
      if (atsJdText) atsJdText.value = SAMPLE_JD;
      if (atsFileStatus) atsFileStatus.textContent = 'Sample loaded — click Analyze & Format ATS';
      runAtsAnalysis();
    });
  }

  function extractPdfTextClientSide(arrayBuffer) {
    return new Promise(function (resolve, reject) {
      function parseWithPdfJs() {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
        window.pdfjsLib.getDocument({ data: arrayBuffer }).promise.then(function (pdf) {
          var pages = [];
          for (var p = 1; p <= pdf.numPages; p++) pages.push(p);
          return Promise.all(pages.map(function (num) {
            return pdf.getPage(num).then(function (page) {
              return page.getTextContent().then(function (tc) {
                return tc.items.map(function (i) { return i.str; }).join(' ');
              });
            });
          }));
        }).then(function (texts) {
          resolve(texts.join('\n\n'));
        }).catch(reject);
      }

      if (window.pdfjsLib) { parseWithPdfJs(); return; }
      var script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
      script.onload = parseWithPdfJs;
      script.onerror = function () { reject(new Error('Could not load PDF parser. Paste resume text directly or upload .txt/.md.')); };
      document.head.appendChild(script);
    });
  }

  if (atsFileInput) {
    atsFileInput.addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      if (atsFileStatus) atsFileStatus.textContent = 'Reading ' + file.name + ' locally...';

      if (file.name.toLowerCase().endsWith('.pdf')) {
        var reader = new FileReader();
        reader.onload = function () {
          extractPdfTextClientSide(reader.result)
            .then(function (txt) {
              if (atsResumeText) atsResumeText.value = txt.trim();
              if (atsFileStatus) atsFileStatus.textContent = 'Parsed ' + file.name + ' locally ✓';
              runAtsAnalysis();
            })
            .catch(function (err) {
              if (atsFileStatus) atsFileStatus.textContent = err.message;
            });
        };
        reader.readAsArrayBuffer(file);
      } else {
        var txtReader = new FileReader();
        txtReader.onload = function () {
          if (atsResumeText) atsResumeText.value = String(txtReader.result || '').trim();
          if (atsFileStatus) atsFileStatus.textContent = 'Loaded ' + file.name + ' locally ✓';
          runAtsAnalysis();
        };
        txtReader.readAsText(file);
      }
    });
  }

  function extractKeywords(text) {
    var stop = {
      about:1, above:1, across:1, after:1, against:1, along:1, also:1, among:1, and:1, any:1, are:1, around:1,
      based:1, because:1, been:1, before:1, being:1, between:1, both:1, build:1, building:1, built:1, but:1,
      can:1, company:1, could:1, create:1, daily:1, data:1, deliver:1, design:1, develop:1, each:1, end:1,
      engineer:1, experience:1, experienced:1, fast:1, for:1, from:1, full:1, good:1, great:1, have:1, having:1,
      help:1, high:1, hiring:1, ideal:1, into:1, job:1, join:1, knowledge:1, lead:1, looking:1, make:1, manage:1,
      more:1, most:1, must:1, need:1, new:1, not:1, our:1, out:1, over:1, own:1, per:1, platform:1, position:1,
      role:1, role1:1, scale:1, see:1, senior:1, should:1, skills:1, solutions:1, strong:1, team:1, teams:1,
      than:1, that:1, the:1, their:1, them:1, then:1, there:1, these:1, they:1, this:1, those:1, through:1,
      time:1, tools:1, under:1, use:1, using:1, very:1, want:1, was:1, way:1, well:1, were:1, what:1, when:1,
      where:1, which:1, while:1, who:1, will:1, with:1, within:1, work:1, working:1, years:1, you:1, your:1
    };
    var tokens = (text.toLowerCase().match(/[a-z0-9+#.-]{3,}/g) || []);
    var freq = {};
    tokens.forEach(function (w) {
      w = w.replace(/^[.-]+|[.-]+$/g, '');
      if (w.length < 3 || stop[w] || /^\d+$/.test(w)) return;
      freq[w] = (freq[w] || 0) + 1;
    });
    return Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a]; }).slice(0, 18);
  }

  function formatCleanAts(raw) {
    var lines = raw.replace(/\r\n/g, '\n').split('\n').map(function (l) {
      return l.replace(/[•●▪▸►★✦]/g, '- ').replace(/\t+/g, ' ').replace(/\s{2,}/g, ' ').trim();
    }).filter(Boolean);

    var sectionNames = /^(summary|professional summary|profile|experience|work experience|projects|skills|technical skills|education|certifications|achievements)$/i;
    var out = [];
    lines.forEach(function (line, idx) {
      var cleanHeader = line.replace(/:$/, '');
      if (idx === 0) {
        out.push(line.toUpperCase());
      } else if (sectionNames.test(cleanHeader)) {
        out.push('');
        out.push('=== ' + cleanHeader.toUpperCase() + ' ===');
      } else if (/^[-*]\s*/.test(line)) {
        out.push('- ' + line.replace(/^[-*]\s*/, ''));
      } else {
        out.push(line);
      }
    });
    return out.join('\n').trim();
  }

  function runAtsAnalysis() {
    var raw = (atsResumeText && atsResumeText.value.trim()) || '';
    var jd = (atsJdText && atsJdText.value.trim()) || '';
    var findingsEl = document.getElementById('atsFindings');
    if (!raw) {
      if (findingsEl) findingsEl.innerHTML = '<p style="color:var(--accent);margin:0;">Paste your resume text or upload a file first.</p>';
      return;
    }

    var lower = raw.toLowerCase();
    var hasEmail = /[^\s@]+@[^\s@]+\.[^\s@]+/.test(raw);
    var hasPhone = /(?:\+?\d[\d\s-]{7,}\d)/.test(raw);
    var sectionsFound = ['summary', 'experience', 'skills', 'education'].filter(function (s) {
      return new RegExp('\\b' + s + '\\b', 'i').test(lower);
    });
    var secScore = Math.min(25, (hasEmail ? 6 : 0) + (hasPhone ? 4 : 0) + sectionsFound.length * 4);

    var metricHits = (raw.match(/\b\d+(?:\.\d+)?%|\$\d+|\b\d+\+|\b\d+x\b|\b\d{2,}\s*(?:ms|sec|min|hours|users|clients|projects|transactions)/gi) || []).length;
    var metScore = Math.min(25, metricHits * 5);

    var strongVerbs = ['architected','built','designed','engineered','led','automated','reduced','increased','delivered','launched','optimized','migrated','scaled','implemented'];
    var verbHits = strongVerbs.filter(function (v) { return new RegExp('\\b' + v + '\\b', 'i').test(lower); }).length;
    var weakHits = (lower.match(/\b(responsible for|helped with|worked on|assisted in)\b/g) || []).length;
    var verbScore = Math.max(5, Math.min(25, verbHits * 4 - weakHits * 3));

    var missingKw = [];
    var jdScore = 20;
    if (jd.length > 20) {
      var kws = extractKeywords(jd);
      var matched = kws.filter(function (k) { return lower.indexOf(k) !== -1; });
      missingKw = kws.filter(function (k) { return lower.indexOf(k) === -1; });
      jdScore = kws.length ? Math.round((matched.length / kws.length) * 25) : 20;
    }

    var total = Math.min(100, secScore + metScore + verbScore + jdScore);

    document.getElementById('atsScoreVal').textContent = total;
    document.getElementById('atsSecScore').textContent = secScore + '/25';
    document.getElementById('atsMetScore').textContent = metScore + '/25';
    document.getElementById('atsVerbScore').textContent = verbScore + '/25';
    document.getElementById('atsJdScore').textContent = jd.length > 20 ? jdScore + '/25' : 'No JD';

    var tips = [];
    if (!hasEmail || !hasPhone) tips.push('Add both a clickable email address and phone number in the top header.');
    if (sectionsFound.length < 4) tips.push('Add standard ATS section headings: Summary, Experience, Skills, Education.');
    if (metricHits < 4) tips.push('Quantify more bullets with %, $, time saved, or scale (detected ' + metricHits + ' quantified metrics).');
    if (weakHits > 0) tips.push('Replace passive phrases ("responsible for", "worked on", "helped with") with strong action verbs like Architected, Automated, Reduced.');
    if (missingKw.length) tips.push('Missing target JD keywords to weave in truthfully: <strong>' + missingKw.slice(0, 8).join(', ') + '</strong>.');
    if (!tips.length) tips.push('Strong ATS structure, quantified impact, and keyword alignment.');

    if (findingsEl) {
      findingsEl.innerHTML = '<strong>ATS Diagnostic Summary (' + total + '/100)</strong><ul>' +
        tips.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
    }

    if (atsFormattedSheet && atsFormattedWrap) {
      atsFormattedSheet.textContent = formatCleanAts(raw);
      atsFormattedWrap.classList.remove('hidden');
    }
  }

  if (atsAnalyzeBtn) atsAnalyzeBtn.addEventListener('click', runAtsAnalysis);

  var atsCopyCleanBtn = document.getElementById('atsCopyCleanBtn');
  if (atsCopyCleanBtn) {
    atsCopyCleanBtn.addEventListener('click', function () {
      if (atsFormattedSheet && navigator.clipboard) {
        navigator.clipboard.writeText(atsFormattedSheet.textContent).then(function () {
          atsCopyCleanBtn.textContent = 'Copied ✓';
          setTimeout(function () { atsCopyCleanBtn.textContent = 'Copy Text'; }, 1600);
        });
      }
    });
  }

  var atsDownloadTxtBtn = document.getElementById('atsDownloadTxtBtn');
  if (atsDownloadTxtBtn) {
    atsDownloadTxtBtn.addEventListener('click', function () {
      if (!atsFormattedSheet) return;
      var blob = new Blob([atsFormattedSheet.textContent], { type: 'text/plain;charset=utf-8' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'ats-formatted-resume.txt';
      a.click();
    });
  }

  var atsPrintPdfBtn = document.getElementById('atsPrintPdfBtn');
  if (atsPrintPdfBtn) {
    atsPrintPdfBtn.addEventListener('click', function () {
      document.body.classList.add('printing-ats');
      window.print();
      setTimeout(function () { document.body.classList.remove('printing-ats'); }, 500);
    });
  }

  if (atsCopyPromptBtn) {
    atsCopyPromptBtn.addEventListener('click', function () {
      var raw = (atsResumeText && atsResumeText.value.trim()) || '[Paste resume]';
      var jd = (atsJdText && atsJdText.value.trim()) || '[Optional JD]';
      var promptText =
        'Rewrite my resume bullets to be ATS-friendly using strong action verbs and quantified outcomes (without inventing facts), aligned to this JD:\n\n' +
        'TARGET JD:\n' + jd + '\n\nMY RESUME:\n' + raw;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(promptText).then(function () {
          var prev = atsCopyPromptBtn.textContent;
          atsCopyPromptBtn.textContent = 'Prompt Copied ✓';
          setTimeout(function () { atsCopyPromptBtn.textContent = prev; }, 1800);
        });
      }
    });
  }

  /* --- TOOL 2: ENTERPRISE RAG & LLM COST / LATENCY PLANNER --- */
  var ragState = { tier: 'hybrid', ret: 'hybrid' };
  var ragDailyQ = document.getElementById('ragDailyQ');
  var ragTokens = document.getElementById('ragTokens');

  function updateRagPlanner() {
    if (!ragDailyQ || !ragTokens) return;
    var kDay = Number(ragDailyQ.value);
    var tokPerQ = Number(ragTokens.value);
    var monthlyQ = kDay * 1000 * 30;
    var totalM = (monthlyQ * tokPerQ) / 1000000;

    var ratePer1M = ragState.tier === 'frontier' ? 2.8 : (ragState.tier === 'hybrid' ? 1.15 : 0.42);
    var naiveRate = 2.8;
    var monthlyCost = Math.round(totalM * ratePer1M);
    var naiveCost = Math.round(totalM * naiveRate);
    var savings = Math.max(0, naiveCost - monthlyCost);
    var savePct = naiveCost > 0 ? Math.round((savings / naiveCost) * 100) : 0;

    var baseLat = ragState.tier === 'frontier' ? 1150 : (ragState.tier === 'hybrid' ? 410 : 210);
    if (ragState.ret === 'rerank') baseLat += 95;

    document.getElementById('ragDailyQVal').textContent = (kDay * 1000).toLocaleString() + ' / day';
    document.getElementById('ragTokensVal').textContent = tokPerQ.toLocaleString() + ' tokens';
    document.getElementById('ragMonthlyCost').textContent = '$' + monthlyCost.toLocaleString();
    document.getElementById('ragMonthlySave').textContent = savings > 0 ? '-$' + savings.toLocaleString() + ' (' + savePct + '%)' : '$0 (Baseline)';
    document.getElementById('ragP95').textContent = '~' + baseLat + ' ms';
    document.getElementById('ragVolTotal').textContent = (totalM / 1000).toFixed(1) + 'B tokens';

    var summaryEl = document.getElementById('ragArchSummary');
    if (summaryEl) {
      summaryEl.textContent =
        'WORKLOAD : ' + (kDay * 1000).toLocaleString() + ' req/day @ ' + tokPerQ + ' tok/req\n' +
        'ROUTER   : ' + (ragState.tier === 'hybrid' ? 'Edge Semantic Cache + Fast/Pro Router' : ragState.tier.toUpperCase()) + '\n' +
        'RETRIEVAL: ' + (ragState.ret === 'rerank' ? 'BM25 + Vector + Cross-Encoder Rerank' : 'Hybrid BM25 + Vector') + '\n' +
        'ESTIMATE : $' + monthlyCost.toLocaleString() + '/mo · ~' + baseLat + ' ms P95';
    }
  }

  if (ragDailyQ) ragDailyQ.addEventListener('input', updateRagPlanner);
  if (ragTokens) ragTokens.addEventListener('input', updateRagPlanner);
  document.querySelectorAll('#ragTierChoices .choice-chip').forEach(function (c) {
    c.addEventListener('click', function () {
      ragState.tier = c.getAttribute('data-tier');
      document.querySelectorAll('#ragTierChoices .choice-chip').forEach(function (x) { x.classList.toggle('active', x === c); });
      updateRagPlanner();
    });
  });
  document.querySelectorAll('#ragRetChoices .choice-chip').forEach(function (c) {
    c.addEventListener('click', function () {
      ragState.ret = c.getAttribute('data-ret');
      document.querySelectorAll('#ragRetChoices .choice-chip').forEach(function (x) { x.classList.toggle('active', x === c); });
      updateRagPlanner();
    });
  });
  updateRagPlanner();

  var ragScopeBtn = document.getElementById('ragScopeBtn');
  if (ragScopeBtn) {
    ragScopeBtn.addEventListener('click', function () {
      closeModal('toolsModal');
      selectConciergeLane('AI Architecture Advisory');
      var cNote = document.getElementById('cNote');
      if (cNote) cNote.value = document.getElementById('ragArchSummary').textContent;
      updateBriefPreview();
      document.getElementById('connect').scrollIntoView({ behavior: 'smooth' });
    });
  }
  var ragCopySpecBtn = document.getElementById('ragCopySpecBtn');
  if (ragCopySpecBtn) {
    ragCopySpecBtn.addEventListener('click', function () {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(document.getElementById('ragArchSummary').textContent).then(function () {
          ragCopySpecBtn.textContent = 'Spec Copied ✓';
          setTimeout(function () { ragCopySpecBtn.textContent = 'Copy Spec'; }, 1600);
        });
      }
    });
  }

  /* --- TOOL 3: HIGH-ALTITUDE MOTO & 4K RIG CHECKLIST --- */
  var RIDE_GROUPS = [
    {
      title: 'Motorcycle (Tejas)',
      items: ['Chain lube + tension check', 'Aux fuel / jerry can mounts', 'Portable tire inflator + puncture kit', 'Spare clutch cable & fuses']
    },
    {
      title: '4K Rig & Audio',
      items: ['Helmet 4K cam + 3 spare batteries', 'Handlebar secondary cam + ND filter', 'Wind-deadcat dedicated mic rig', 'Dual 256GB U3 microSD + power bank']
    },
    {
      title: 'High-Altitude Gear',
      items: ['Thermal base + waterproof rain shell', 'Hydration bladder + electrolytes', 'First-aid + AMS pulse oximeter', 'Offline maps + permit copies']
    }
  ];

  var rideState = {};
  try { rideState = JSON.parse(localStorage.getItem('rk_ride_check_2027') || '{}'); } catch (e) { rideState = {}; }

  function renderRideChecklist() {
    var grid = document.getElementById('rideChecklistGrid');
    var prog = document.getElementById('rideCheckProgress');
    if (!grid) return;

    var total = 0, done = 0;
    grid.innerHTML = RIDE_GROUPS.map(function (g, gi) {
      var rows = g.items.map(function (label, ii) {
        var id = gi + '_' + ii;
        total++;
        var checked = !!rideState[id];
        if (checked) done++;
        return '<label class="ride-item' + (checked ? ' checked' : '') + '">' +
          '<input type="checkbox" data-cid="' + id + '"' + (checked ? ' checked' : '') + ' />' +
          '<span>' + label + '</span></label>';
      }).join('');
      return '<div class="ride-group"><h4>' + g.title + '</h4>' + rows + '</div>';
    }).join('');

    if (prog) prog.textContent = done + ' / ' + total + ' Ready';

    grid.querySelectorAll('input[type="checkbox"]').forEach(function (cb) {
      cb.addEventListener('change', function () {
        rideState[cb.getAttribute('data-cid')] = cb.checked;
        try { localStorage.setItem('rk_ride_check_2027', JSON.stringify(rideState)); } catch (e) {}
        renderRideChecklist();
      });
    });
  }
  renderRideChecklist();

  var rideCheckReset = document.getElementById('rideCheckReset');
  if (rideCheckReset) {
    rideCheckReset.addEventListener('click', function () {
      rideState = {};
      try { localStorage.removeItem('rk_ride_check_2027'); } catch (e) {}
      renderRideChecklist();
    });
  }
  var rideSponsorCta = document.getElementById('rideSponsorCta');
  if (rideSponsorCta) {
    rideSponsorCta.addEventListener('click', function () {
      closeModal('toolsModal');
      selectConciergeLane('Brand & Moto Sponsorship');
      document.getElementById('connect').scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     INITIALIZE FROM URL PARAMETERS (?mode=ai|moto|endurance & ?note=... & ?tool=...)
     ------------------------------------------------------------------------ */
  var params = new URLSearchParams(window.location.search);
  var urlMode = params.get('mode');
  if (urlMode && LENS_COPY[urlMode]) {
    applyLens(urlMode, false);
  }
  var urlNote = params.get('note');
  if (urlNote && FIELD_NOTES[urlNote]) {
    showFieldNote(urlNote);
  }
  var urlTool = params.get('tool');
  if (urlTool && (urlTool === 'ats' || urlTool === 'rag' || urlTool === 'ride')) {
    openToolsModal(urlTool);
  }

  /* ------------------------------------------------------------------------
     PUBLIC BRIDGE FOR FLOATING AI COPILOT & #contact HASH ALIAS
     ------------------------------------------------------------------------ */
  window.RK_PORTFOLIO = {
    openResume: function () { openCmdCenter('resume'); },
    openAsk: function () { openCmdCenter('ask'); },
    openMediaKit: function () { openCmdCenter('mediakit'); },
    openBlueprint: function (id) { showBlueprint(id); },
    openFieldNote: function (id) { showFieldNote(id); },
    openTool: function (name) { openToolsModal(name); },
    getLiveMetrics: function () {
      return { videos: ytLive.videos, subs: ytLive.subs, views: ytLive.views };
    },
    prefillContact: function (opts) {
      opts = opts || {};
      if (opts.lane) selectConciergeLane(opts.lane);
      var cNote = document.getElementById('cNote');
      if (cNote && opts.note) cNote.value = opts.note;
      updateBriefPreview();
      var connectEl = document.getElementById('connect');
      if (connectEl) connectEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (window.location.hash === '#contact') {
    var connectSection = document.getElementById('connect');
    if (connectSection) {
      setTimeout(function () { connectSection.scrollIntoView({ behavior: 'smooth' }); }, 80);
    }
  }
})();

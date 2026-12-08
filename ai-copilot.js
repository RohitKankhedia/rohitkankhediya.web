/* ==========================================================================
   ROHIT KANKHEDIA — ZERO-COST CLIENT-SIDE HYBRID RAG AI COPILOT
   Architecture:
     1. Instant Layer (0 ms, $0): BM25 + Synonym Concept Graph + Intent Router
     2. Neural Layer (Optional, $0): In-Browser ONNX Embeddings via Transformers.js
        (Xenova/all-MiniLM-L6-v2) + Reciprocal Rank Fusion (RRF)
   Zero backend servers. Zero API keys. 100% static-host compatible (GitHub Pages).
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. STRUCTURED KNOWLEDGE CORPUS (RESUME + AI SOLUTIONS + SITE ACTIONS)
     ------------------------------------------------------------------------ */
  var CORPUS = [
    {
      id: 'resume-summary',
      category: 'Resume',
      title: 'Executive Profile & Core Impact',
      sourceLabel: 'Resume · Core Impact',
      action: { type: 'resume', label: 'Open Interactive Resume →' },
      keywords: 'resume cv profile who is rohit kankhedia experience career summary background architect lead role impact',
      summary:
        'Rohit Kankhedia is a Solutions Architect & AI Lead specializing in Generative AI, Enterprise & Cloud Architecture, System Design, and Process Automation. He has shipped 50+ automation projects, delivered 30+ production systems, and consulted for 15+ enterprises.',
      bullets: [
        'Role: Solutions Architect & AI Lead (Remote / India)',
        'Delivery Track Record: 50+ end-to-end automation pipelines shipped, 30+ production systems in live operation, 15+ companies consulted',
        'Core Philosophy: Production SLAs, deterministic guardrails, and failure-mode engineering over fragile demos'
      ]
    },
    {
      id: 'resume-skills',
      category: 'Resume',
      title: 'Technical Stack & Endorsed Skills',
      sourceLabel: 'Peer Proof · Endorsements',
      action: { type: 'resume', label: 'View Endorsed Skills →' },
      keywords: 'skills tech stack endorsement generative ai cloud architecture system design process automation enterprise leadership python rpa',
      summary:
        'Rohit combines hands-on Python & RPA automation roots with enterprise-scale Generative AI, Cloud Architecture, and System Design.',
      bullets: [
        'Top Peer-Endorsed Skills: Generative AI (20), Cloud Architecture (18), System Design (15), Process Automation (14), Enterprise Architecture (12), Leadership (12), AI Strategy (10)',
        'AI & Data Engineering: Hybrid RAG (Vector + BM25), Multi-Agent Orchestration, Cross-Encoder Reranking, Schema Guardrails, Semantic Caching, Model Routing',
        'Automation & Backend: Python, Event-Driven Queues, REST/Webhook Integrations, Idempotent State Machines, Dead-Letter Recovery, SLA Telemetry'
      ]
    },
    {
      id: 'resume-projects',
      category: 'Resume',
      title: 'Production Blueprints & AI Projects',
      sourceLabel: 'System Blueprints',
      action: { type: 'blueprint', target: 'agentic', label: 'Inspect Agentic Blueprint →' },
      keywords: 'projects portfolio case studies work built shipped agentic ops workflow mesh cloud gateway deadzone sentinel sop oad data miner',
      summary:
        'Key production architectures and engineering builds spanning enterprise agentic AI, zero-touch workflow automation, and resilient edge systems.',
      bullets: [
        'Autonomous Enterprise Agentic Ops: Hybrid Vector + BM25 RAG with policy guardrails and audited tool execution — 68% faster ticket & workflow resolution',
        'Zero-Touch Workflow & Ops Mesh: Idempotent event queues, CRM/webhook sync, and dead-letter recovery across 50+ deployed business automations',
        'Cloud-Native Scale & AI Gateway: Edge auth, semantic response caching, and cost/latency model router across 30+ production systems',
        'Applied AI & Python Builds: Agentic SOP Assistant, Deadzone Sentinel AI (predictive edge caching + SMS fallback), Data Miner Python, and OAD automation'
      ]
    },
    {
      id: 'resume-engagement',
      category: 'Contact',
      title: 'Hiring, Consulting & Collaboration Formats',
      sourceLabel: 'Collaboration Concierge',
      action: { type: 'contact', lane: 'AI Architecture Advisory', label: 'Scope a Build in Contact →' },
      keywords: 'hire consulting advisory freelance contract book call contact email linkedin pricing sprint retainer collaborate work together scope',
      summary:
        'Rohit is available for AI Architecture Advisory sprints, End-to-End Automation builds, technical leadership consulting, speaking, and Moto/Tech brand collaborations.',
      bullets: [
        'Engagement Tracks: 2-Week Architecture Sprint, Monthly Advisory Retainer, End-to-End Automation Build, Speaking / Podcast, Brand & Moto Sponsorship',
        'Direct Email: rohit_kankhedia@hotmail.com (typical response within 48 hours)',
        'LinkedIn: linkedin.com/in/rohitkankhedia (1,240+ followers) · Use the Collaboration Concierge below to generate a structured brief'
      ]
    },
    {
      id: 'ai-rag-architecture',
      category: 'AI Solution',
      title: 'Production Enterprise RAG Architecture',
      sourceLabel: 'Field Note 01 · RAG',
      action: { type: 'note', target: 'rag-production', label: 'Read RAG Field Note →' },
      keywords: 'rag retrieval augmented generation vector database chunking bm25 rerank hallucination enterprise knowledge base search chatbot pdf docs',
      summary:
        'Most RAG prototypes fail in production because naive dense-vector chunking misses exact IDs, leaks permissions, and suffers from high latency. A resilient production RAG stack uses hybrid retrieval, reranking, and strict grounding.',
      bullets: [
        '1. Ingestion & Chunking: Structure-aware parsing (tables/headers preserved), metadata tagging, and document-level RBAC ACL filters',
        '2. Hybrid Retrieval + Fusion: Combine dense vector embeddings with BM25 lexical search via Reciprocal Rank Fusion (RRF), plus a fast cross-encoder reranker',
        '3. Grounding & Eval: Enforce typed JSON schemas, inline source citations, confidence thresholds for escalation, and automated faithfulness/recall evals'
      ]
    },
    {
      id: 'ai-agentic-ops',
      category: 'AI Solution',
      title: 'Agentic AI & Multi-Agent Tool Orchestration',
      sourceLabel: 'Blueprint 01 · Agentic Ops',
      action: { type: 'blueprint', target: 'agentic', label: 'Open Agentic Diagram →' },
      keywords: 'agent agents agentic ai multi-agent tool calling function calling orchestration workflow langgraph autonomous hitl human in the loop',
      summary:
        'Reliable agentic AI avoids unconstrained autonomous loops in favor of bounded state machines, deterministic tool contracts, and human-in-the-loop checkpoints for high-risk actions.',
      bullets: [
        'Router / Supervisor Pattern: Classify intent first; execute deterministic workflows where possible and reserve LLM reasoning for ambiguous steps',
        'Deterministic Tool Contracts: Strict JSON schema validation, idempotency keys on write actions, and sandboxed API permissions',
        'Human-in-the-Loop (HITL): Confidence-gated approval queues and full audit trails for financial, CRM, or customer-facing mutations'
      ]
    },
    {
      id: 'ai-cost-latency',
      category: 'AI Solution',
      title: 'LLM Cost Optimization, Semantic Caching & Latency Routing',
      sourceLabel: 'Tool 02 · LLM Cost Planner',
      action: { type: 'tool', target: 'rag', label: 'Launch LLM Cost Planner →' },
      keywords: 'cost pricing budget token tokens latency speed slow fast cache caching router routing optimize reduce llm api spend gateway',
      summary:
        'You can typically cut LLM API spend by 40–65% and drop P95 latency below 450 ms without sacrificing quality by introducing semantic caching and tiered model routing.',
      bullets: [
        'Edge Semantic Cache: Serve recurring or high-similarity queries from cache in <80 ms with zero token spend',
        'Tiered Model Router: Route 60–75% of classification, extraction, and simple Q&A to compact fast models; escalate only complex reasoning to frontier models',
        'Context Hygiene: Trim retrieved context to top-k reranked chunks and enforce max output schemas'
      ]
    },
    {
      id: 'ai-rpa-automation',
      category: 'AI Solution',
      title: 'AI-Powered RPA & Zero-Touch Workflow Automation',
      sourceLabel: 'Field Note 02 · Automation',
      action: { type: 'blueprint', target: 'automation', label: 'Open Automation Mesh →' },
      keywords: 'rpa automation workflow pipeline webhook queue invoice email document extraction ocr crm erp zero touch idempotent',
      summary:
        'Combining deterministic event-driven pipelines with LLM structured extraction unlocks reliable automation across messy emails, PDFs, invoices, and legacy CRMs.',
      bullets: [
        'Ingestion & Extraction: Parse unstructured PDFs/emails into validated JSON schemas with confidence scoring',
        'Idempotent Event Queues: Deduplicate triggers using deterministic event keys so retries never duplicate invoices or CRM records',
        'Dead-Letter Recovery: Route failed or low-confidence items to Slack/email exception queues with actionable diagnostics'
      ]
    },
    {
      id: 'ai-zero-cost-browser',
      category: 'AI Solution',
      title: '100% Free & Privacy-First Browser AI Architecture',
      sourceLabel: 'Zero-Cost Client AI',
      action: { type: 'neural', label: 'Try Neural Vector Mode →' },
      keywords: 'free zero cost client side browser transformers webgpu webassembly local privacy offline static github pages no api key chatbot',
      summary:
        'For static sites, internal tools, or privacy-sensitive workflows, you can run real AI directly in the visitor’s browser at $0 marginal cost with zero backend servers or exposed API keys.',
      bullets: [
        'Tier 1 (0 ms): Hybrid BM25 + concept-graph retrieval over curated JSON knowledge chunks — works offline on every phone and laptop',
        'Tier 2 (Optional WASM/WebGPU): Run quantized embedding models (like all-MiniLM-L6-v2 via Transformers.js) or WebLLM models locally in browser cache',
        'Live Proof: This portfolio’s ATS Scorer, LLM Cost Planner, and this AI Copilot itself all run 100% client-side with $0 hosting cost'
      ]
    },
    {
      id: 'ai-security-governance',
      category: 'AI Solution',
      title: 'AI Security, Guardrails & Enterprise Governance',
      sourceLabel: 'Blueprint 03 · Gateway',
      action: { type: 'blueprint', target: 'cloud', label: 'Open AI Gateway Flow →' },
      keywords: 'security privacy pii prompt injection guardrail guardrails compliance rbac acl governance audit observability monitoring sla',
      summary:
        'Enterprise AI readiness depends on defense-in-depth: pre-retrieval access control, PII scrubbing, output validation, and continuous telemetry.',
      bullets: [
        'Access Control: Enforce user/role permissions before chunks enter the LLM context window — never rely on prompt instructions for security',
        'Input/Output Guardrails: PII redaction, prompt-injection heuristics, and strict schema validation before downstream tool calls',
        'Observability: Track P95 latency, token cost per tenant, retrieval recall, and fallback rates with automated SLA alerts'
      ]
    },
    {
      id: 'free-tools-lab',
      category: 'Site Tools',
      title: 'Free In-Browser Tools Lab (ATS, LLM Planner, Ride Rig)',
      sourceLabel: 'Section 05 · Free Tools',
      action: { type: 'tool', target: 'ats', label: 'Launch ATS Resume Scorer →' },
      keywords: 'tools free ats resume scorer reformatter optimizer pdf jd match llm cost planner checklist',
      summary:
        'This site includes three 100% private, zero-upload browser utilities built by Rohit:',
      bullets: [
        'ATS Resume Scorer & Reformatter: Upload PDF/TXT or paste a resume + JD to get instant scoring and a clean single-column export',
        'RAG & LLM Cost / Latency Planner: Estimate monthly token spend, cache savings, and P95 latency across routing strategies',
        'High-Altitude Moto & 4K Rig Checklist: Field-tested Ladakh packing and dual-cam rig checklist saved locally in browser'
      ]
    },
    {
      id: 'endurance-tejas',
      category: 'Personal OS',
      title: '5 KM Daily Endurance & Rohit Rides Tejas',
      sourceLabel: 'Endurance & Motovlogging',
      action: { type: 'mediakit', label: 'Open Tejas Media Kit →' },
      keywords: 'tejas bike motorcycle suzuki v-strom ladakh youtube motovlog run running 5km yoga meditation endurance routine discipline sponsor',
      summary:
        'Beyond enterprise AI, Rohit applies systems thinking to a non-negotiable 2-hour morning endurance block and his YouTube motovlogging channel @RohitRidesTejas.',
      bullets: [
        'Endurance OS: 5 KM daily run (~35–42.5 KM/week), daily yoga & mobility, and 100+ meditation sessions',
        'Rohit Rides Tejas: Suzuki V-Strom 250 SX ("Tejas") with a 4K action camera + dedicated field audio rig across Himalayan expeditions',
        'Brand Collabs: Open to riding gear teardowns, tech-on-the-road integrations, and expedition sponsorships'
      ]
    },
    {
      id: 'delhi-3d-simulation',
      category: 'Spatial Lab',
      title: 'Delhi 3D Spatial Simulation (1930 → 2026)',
      sourceLabel: 'Section 03B · Delhi 3D',
      action: { type: 'scroll', target: 'delhi3d', label: 'Explore Delhi 3D Map →' },
      keywords: 'delhi 3d map 1930 2026 satellite blender three.js maplibre traffic yamuna aravalli metro population seismic bawana najafgarh simulation webgl',
      summary:
        'Section 03B features a zero-cost 3D WebGL spatial simulation of Delhi-NCR (including outer hubs like Najafgarh, Jharoda, Bawana & Narela) evolving from 1930 to 2026 with BIS Seismic Zone IV micro-zonation.',
      bullets: [
        'Free 360° Camera & Dual Renderers: Satellite 3D and Blender Clay 3D across Central & Outer Delhi (Connaught Place, Yamuna, Aravalli Ridge, Najafgarh, Bawana) with Click-Any-Building Floor & Window inspection',
        '1930 → 2026 Time-Lapse & Seismic Zone IV: Scrub building heights, 1930 green agricultural farmland vs. modern sprawl, population (0.64M → 34.6M), and Seismic Zone IV soil amplification (0.20g–0.28g) + structural sway test',
        '2026 Live IST Traffic & Physics: Car-following braking physics, Metro trains, striding pedestrians, flowing Yamuna wave currents, and sculpted wing-flapping 3D pigeons'
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     2. DOMAIN SYNONYMS & INTENT CLASSIFIER
     ------------------------------------------------------------------------ */
  var SYNONYMS = {
    cv: ['resume', 'experience', 'career', 'profile', 'background'],
    resume: ['cv', 'experience', 'skills', 'projects', 'impact'],
    bio: ['resume', 'profile', 'summary', 'who'],
    chatbot: ['rag', 'ai', 'agent', 'assistant', 'llm'],
    bot: ['chatbot', 'agent', 'rag', 'automation'],
    rag: ['retrieval', 'vector', 'bm25', 'search', 'knowledge', 'hallucination'],
    llm: ['ai', 'model', 'token', 'latency', 'cost', 'rag'],
    cost: ['pricing', 'budget', 'spend', 'token', 'cache', 'savings'],
    cheap: ['free', 'cost', 'zero', 'cache'],
    free: ['zero', 'cost', 'client', 'browser', 'static'],
    hire: ['consulting', 'advisory', 'contact', 'sprint', 'retainer', 'job', 'role'],
    job: ['resume', 'hire', 'skills', 'experience'],
    contact: ['email', 'linkedin', 'hire', 'concierge', 'collaborate'],
    rpa: ['automation', 'workflow', 'pipeline', 'queue', 'webhook'],
    automation: ['rpa', 'workflow', 'pipeline', 'idempotent'],
    agent: ['agentic', 'multi-agent', 'orchestration', 'tool'],
    bike: ['tejas', 'motorcycle', 'youtube', 'ladakh'],
    moto: ['tejas', 'motorcycle', 'youtube', 'sponsor'],
    run: ['endurance', '5km', 'routine', 'yoga', 'meditation'],
    fitness: ['endurance', 'run', 'yoga', 'routine'],
    ats: ['tools', 'resume', 'scorer', 'pdf']
  };

  var STOP_WORDS = {
    a:1, an:1, and:1, are:1, as:1, at:1, be:1, by:1, can:1, could:1, do:1, does:1,
    for:1, from:1, get:1, have:1, he:1, her:1, his:1, how:1, i:1, if:1, in:1, is:1,
    it:1, its:1, me:1, my:1, of:1, on:1, or:1, our:1, please:1, she:1, should:1,
    so:1, some:1, tell:1, that:1, the:1, their:1, them:1, there:1, they:1, this:1,
    to:1, us:1, want:1, was:1, we:1, what:1, when:1, where:1, which:1, who:1, why:1,
    will:1, with:1, would:1, you:1, your:1
  };

  function tokenize(text, expandSynonyms) {
    var raw = String(text || '').toLowerCase().match(/[a-z0-9+#.-]{2,}/g) || [];
    var tokens = [];
    var seen = {};
    raw.forEach(function (w) {
      w = w.replace(/^[.-]+|[.-]+$/g, '');
      if (w.length < 2 || STOP_WORDS[w]) return;
      if (!seen[w]) {
        seen[w] = true;
        tokens.push(w);
      }
      if (expandSynonyms && SYNONYMS[w]) {
        SYNONYMS[w].forEach(function (syn) {
          if (!seen[syn]) {
            seen[syn] = true;
            tokens.push(syn);
          }
        });
      }
    });
    return tokens;
  }

  /* Precompute BM25 index over CORPUS */
  var DOC_TEXTS = CORPUS.map(function (doc) {
    var combined = [doc.title, doc.category, doc.keywords, doc.summary].concat(doc.bullets).join(' ');
    var toks = tokenize(combined, false);
    var tf = {};
    toks.forEach(function (t) { tf[t] = (tf[t] || 0) + 1; });
    return { doc: doc, toks: toks, tf: tf, len: toks.length };
  });

  var AVG_DOC_LEN = DOC_TEXTS.reduce(function (s, d) { return s + d.len; }, 0) / Math.max(1, DOC_TEXTS.length);
  var IDF = {};
  DOC_TEXTS.forEach(function (d) {
    Object.keys(d.tf).forEach(function (term) {
      IDF[term] = (IDF[term] || 0) + 1;
    });
  });
  Object.keys(IDF).forEach(function (term) {
    var df = IDF[term];
    IDF[term] = Math.log(1 + (DOC_TEXTS.length - df + 0.5) / (df + 0.5));
  });

  function scoreBM25(query) {
    var qTokens = tokenize(query, true);
    var rawQueryTokens = tokenize(query, false);
    var k1 = 1.5;
    var b = 0.75;

    return DOC_TEXTS.map(function (entry, idx) {
      var score = 0;
      qTokens.forEach(function (term) {
        var tf = entry.tf[term] || 0;
        if (!tf) return;
        var idf = IDF[term] || 0.5;
        var weight = rawQueryTokens.indexOf(term) !== -1 ? 1.4 : 0.75;
        score += weight * idf * ((tf * (k1 + 1)) / (tf + k1 * (1 - b + b * (entry.len / AVG_DOC_LEN))));
      });

      /* Title & keyword substring bonus for crisp intent matching */
      var titleLower = entry.doc.title.toLowerCase();
      var kwLower = entry.doc.keywords.toLowerCase();
      rawQueryTokens.forEach(function (term) {
        if (titleLower.indexOf(term) !== -1) score += 1.25;
        if (kwLower.indexOf(term) !== -1) score += 0.55;
      });

      return { idx: idx, doc: entry.doc, bm25: score };
    }).sort(function (a, b2) { return b2.bm25 - a.bm25; });
  }

  /* ------------------------------------------------------------------------
     3. OPTIONAL IN-BROWSER NEURAL VECTOR ENGINE (TRANSFORMERS.JS + RRF)
     ------------------------------------------------------------------------ */
  var neuralState = {
    enabled: false,
    loading: false,
    ready: false,
    error: '',
    extractor: null,
    docVectors: null
  };

  function cosineSim(a, b) {
    if (!a || !b || a.length !== b.length) return 0;
    var dot = 0;
    for (var i = 0; i < a.length; i++) dot += a[i] * b[i];
    return dot;
  }

  function updateTelemetryBar(text, mode) {
    var bar = document.getElementById('rkRagTelemetry');
    var btn = document.getElementById('rkNeuralToggle');
    if (bar) {
      bar.textContent = text;
      bar.setAttribute('data-mode', mode || 'lexical');
    }
    if (btn) {
      if (neuralState.loading) {
        btn.textContent = 'Loading ONNX...';
        btn.disabled = true;
      } else if (neuralState.ready && neuralState.enabled) {
        btn.textContent = 'Neural ON ✓';
        btn.classList.add('active');
        btn.disabled = false;
      } else {
        btn.textContent = '⚡ Neural Vector';
        btn.classList.remove('active');
        btn.disabled = false;
      }
    }
  }

  async function loadNeuralEngine() {
    if (neuralState.ready) {
      neuralState.enabled = true;
      try { localStorage.setItem('rk_neural_enabled', '1'); } catch (e) {}
      updateTelemetryBar('ENGINE: Hybrid RRF (MiniLM-L6-v2 384d + BM25) · $0 local', 'neural');
      return true;
    }
    if (neuralState.loading) return false;

    neuralState.loading = true;
    neuralState.error = '';
    updateTelemetryBar('LOADING: Downloading Xenova/all-MiniLM-L6-v2 (cached locally)...', 'loading');

    try {
      var mod = await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/dist/transformers.min.js');
      if (mod.env) {
        mod.env.allowLocalModels = false;
        mod.env.useBrowserCache = true;
      }

      var extractor = await mod.pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2', {
        quantized: true,
        progress_callback: function (p) {
          if (p && p.status === 'progress' && typeof p.progress === 'number') {
            updateTelemetryBar('LOADING ONNX MiniLM-L6-v2: ' + Math.round(p.progress) + '% (cached after 1st load)', 'loading');
          }
        }
      });

      updateTelemetryBar('INDEXING: Computing 384-dim vectors for knowledge base...', 'loading');
      var vecs = [];
      for (var i = 0; i < CORPUS.length; i++) {
        var c = CORPUS[i];
        var txt = c.title + '. ' + c.summary + ' ' + c.bullets.join(' ');
        var out = await extractor(txt, { pooling: 'mean', normalize: true });
        vecs.push(out.data);
      }

      neuralState.extractor = extractor;
      neuralState.docVectors = vecs;
      neuralState.ready = true;
      neuralState.enabled = true;
      neuralState.loading = false;
      try { localStorage.setItem('rk_neural_enabled', '1'); } catch (e) {}
      updateTelemetryBar('ENGINE: Hybrid RRF (MiniLM-L6-v2 384d + BM25) · $0 local', 'neural');
      return true;
    } catch (err) {
      neuralState.loading = false;
      neuralState.enabled = false;
      neuralState.error = err && err.message ? err.message : 'Network unavailable';
      updateTelemetryBar('ENGINE: BM25 + Concept Graph (Neural fallback: offline/blocked)', 'lexical');
      return false;
    }
  }

  async function retrieveHybrid(query) {
    var t0 = performance.now();
    var lexicalRanked = scoreBM25(query);

    if (neuralState.enabled && neuralState.ready && neuralState.extractor && neuralState.docVectors) {
      var qOut = await neuralState.extractor(query, { pooling: 'mean', normalize: true });
      var qVec = qOut.data;

      var denseRanked = CORPUS.map(function (doc, idx) {
        return { idx: idx, sim: cosineSim(qVec, neuralState.docVectors[idx]) };
      }).sort(function (a, b) { return b.sim - a.sim; });

      /* Reciprocal Rank Fusion (k = 40) */
      var rrfMap = {};
      lexicalRanked.forEach(function (item, rank) {
        rrfMap[item.idx] = (rrfMap[item.idx] || 0) + (item.bm25 > 0 ? 1 / (40 + rank + 1) : 0);
      });
      denseRanked.forEach(function (item, rank) {
        rrfMap[item.idx] = (rrfMap[item.idx] || 0) + 1.25 * (1 / (40 + rank + 1));
      });

      var fused = CORPUS.map(function (doc, idx) {
        var denseItem = denseRanked.find(function (d) { return d.idx === idx; });
        var lexItem = lexicalRanked.find(function (l) { return l.idx === idx; });
        return {
          doc: doc,
          score: rrfMap[idx] || 0,
          cosine: denseItem ? denseItem.sim : 0,
          bm25: lexItem ? lexItem.bm25 : 0
        };
      }).sort(function (a, b) { return b.score - a.score; });

      var elapsed = (performance.now() - t0).toFixed(1);
      return {
        mode: 'Hybrid RRF (MiniLM-L6-v2 + BM25)',
        latencyMs: elapsed,
        hits: fused.slice(0, 3)
      };
    }

    var elapsedLex = (performance.now() - t0).toFixed(1);
    return {
      mode: 'BM25 + Concept Graph',
      latencyMs: elapsedLex,
      hits: lexicalRanked.slice(0, 3).map(function (h) {
        return { doc: h.doc, score: h.bm25, cosine: 0, bm25: h.bm25 };
      })
    };
  }

  /* ------------------------------------------------------------------------
     4. CONVERSATIONAL SYNTHESIZER (RESUME Q&A + AI SOLUTION ARCHITECT)
     ------------------------------------------------------------------------ */
  var lastTopicId = '';

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatConfidence(hit, topScore) {
    if (hit.cosine > 0) {
      return Math.min(99, Math.max(58, Math.round(hit.cosine * 100 + 22))) + '%';
    }
    if (!topScore || hit.score <= 0) return '72%';
    return Math.min(98, Math.max(62, Math.round(64 + (hit.score / Math.max(topScore, 1)) * 33))) + '%';
  }

  function detectSolutionIntent(qLower) {
    return /\b(design|build|create|architect|solution|recommend|how to|how can i|help me|stack|pipeline|system|bot|chatbot|assistant|rag|agent|cost|latency|automate|automation|rpa|security)\b/.test(qLower);
  }

  function detectResumeIntent(qLower) {
    return /\b(resume|cv|rohit|experience|skills|endorse|projects|background|who|work|hire|hiring|consult|contact|email|linkedin|tejas|run|5km|fit)\b/.test(qLower);
  }

  function getLiveTejasNote() {
    var m = window.RK_PORTFOLIO && window.RK_PORTFOLIO.getLiveMetrics ? window.RK_PORTFOLIO.getLiveMetrics() : null;
    if (!m) return '';
    return 'Live synced stats: <strong>' + m.videos + ' videos</strong>, <strong>' + m.subs + ' subscribers</strong>, and <strong>' + Number(m.views).toLocaleString() + '+ views</strong> on @RohitRidesTejas.';
  }

  function buildSolutionBlueprintCard(qLower) {
    var domain = 'Enterprise AI Assistant';
    var ingestion = 'Structure-aware parser + metadata & RBAC ACL filter';
    var engine = 'Hybrid RAG (BM25 + Dense Vector) + Tiered Model Router';
    var guard = 'Schema validation, inline citations & semantic cache';

    if (/\b(invoice|ocr|email|rpa|document|pdf|erp)\b/.test(qLower)) {
      domain = 'AI-Powered Document & RPA Pipeline';
      ingestion = 'Webhook / Email trigger → OCR & layout-aware PDF extraction';
      engine = 'LLM JSON-schema extractor + deterministic validation rules';
      guard = 'Idempotent queue + dead-letter exception alerts';
    } else if (/\b(rag|knowledge|search)\b/.test(qLower) && /\b(support|customer|chatbot|assistant|ticket)\b/.test(qLower)) {
      domain = 'Enterprise RAG Support Copilot';
      ingestion = 'Help-center docs + ticket history + RBAC ACL filter';
      engine = 'Hybrid BM25 + Vector RRF + Cross-Encoder Rerank + Router';
      guard = 'Citation grounding, confidence escalation & semantic cache';
    } else if (/\b(agent|agents|agentic|multi-agent|ticket|support|workflow|ops)\b/.test(qLower)) {
      domain = 'Autonomous Agentic Ops System';
      ingestion = 'Knowledge base + live CRM/ticketing APIs';
      engine = 'Intent router + Hybrid RAG + bounded tool orchestrator';
      guard = 'Confidence threshold → Human-in-the-loop (HITL) approval';
    } else if (/\b(free|zero|static|github|browser|website|chatbot)\b/.test(qLower)) {
      domain = 'Zero-Cost Static / Browser AI Architecture';
      ingestion = 'Curated JSON knowledge chunks compiled at build time';
      engine = '0 ms BM25 + optional in-browser ONNX embeddings (Transformers.js)';
      guard = 'Zero backend servers, zero exposed API keys, $0/month hosting';
    } else if (/\b(cost|latency|token|tokens|slow|cache|scale)\b/.test(qLower)) {
      domain = 'Cost-Optimized AI Gateway';
      ingestion = 'Edge rate limiter + semantic similarity lookup';
      engine = 'Semantic cache (<80 ms) + fast/frontier tiered model router';
      guard = 'Per-tenant token budgets + P95 SLA telemetry';
    }

    return (
      '<div class="rk-arch-card">' +
        '<div class="rk-arch-head">RECOMMENDED ARCHITECTURE // ' + escapeHtml(domain.toUpperCase()) + '</div>' +
        '<div class="rk-arch-row"><span>1. Ingest</span><strong>' + escapeHtml(ingestion) + '</strong></div>' +
        '<div class="rk-arch-row"><span>2. Core AI</span><strong>' + escapeHtml(engine) + '</strong></div>' +
        '<div class="rk-arch-row"><span>3. Control</span><strong>' + escapeHtml(guard) + '</strong></div>' +
      '</div>'
    );
  }

  function synthesizeReply(query, retrieval) {
    var qLower = query.toLowerCase().trim();
    var hits = retrieval.hits;
    var top = hits[0];
    var second = hits[1];
    var topScore = top ? top.score : 0;

    /* Handle short greeting gracefully */
    if (/^(hi|hello|hey|namaste|yo|hola|good morning|good evening)[!.? ]*$/.test(qLower)) {
      return {
        html:
          '<p>Hey! I’m <strong>Rohit’s Zero-Cost AI Copilot</strong> running locally in your browser.</p>' +
          '<p>Ask me anything about <strong>Rohit’s resume, skills &amp; projects</strong>, or describe an <strong>AI / automation problem</strong> and I’ll map out a production architecture for it.</p>',
        citations: [],
        actions: [
          { type: 'resume', label: 'View Resume / CV →' },
          { type: 'tool', target: 'rag', label: 'LLM Cost Planner →' }
        ],
        followUps: [
          'Summarize Rohit’s resume & impact',
          'Design a free RAG chatbot architecture',
          'How does Rohit cut LLM cost by 40%+?'
        ]
      };
    }

    /* Follow-up context resolution for pronouns */
    if (lastTopicId && qLower.split(/\s+/).length <= 5 && /\b(it|that|this|more|stack|cost|contact|how)\b/.test(qLower) && topScore < 0.8) {
      var prevDoc = CORPUS.find(function (c) { return c.id === lastTopicId; });
      if (prevDoc) {
        top = { doc: prevDoc, score: 1, cosine: 0, bm25: 1 };
      }
    }

    if (!top || (top.score <= 0.01 && top.cosine <= 0.15)) {
      return {
        html:
          '<p>I searched Rohit’s knowledge base for <em>“' + escapeHtml(query) + '”</em>. Here is how I can help best:</p>' +
          '<ul>' +
            '<li><strong>Resume &amp; Fit:</strong> Experience across Generative AI, Cloud Architecture, Python &amp; RPA (50+ automations, 30+ prod systems).</li>' +
            '<li><strong>AI Solution Design:</strong> RAG pipelines, Agentic workflows, LLM cost/latency routing, or zero-cost browser AI.</li>' +
            '<li><strong>Direct Collaboration:</strong> Scope a sprint or send a brief at <strong>rohit_kankhedia@hotmail.com</strong>.</li>' +
          '</ul>',
        citations: [],
        actions: [
          { type: 'resume', label: 'Open Resume →' },
          { type: 'contact', lane: 'AI Architecture Advisory', label: 'Go to Contact Concierge →' }
        ],
        followUps: [
          'What AI & automation projects has Rohit shipped?',
          'Design an enterprise RAG pipeline',
          'How can we work with Rohit?'
        ]
      };
    }

    var doc = top.doc;
    lastTopicId = doc.id;

    var parts = [];
    parts.push('<p><strong>' + escapeHtml(doc.title) + ':</strong> ' + escapeHtml(doc.summary) + '</p>');

    if (doc.id === 'endurance-tejas') {
      var liveNote = getLiveTejasNote();
      if (liveNote) parts.push('<p>' + liveNote + '</p>');
    }

    parts.push('<ul>' + doc.bullets.map(function (b) { return '<li>' + escapeHtml(b) + '</li>'; }).join('') + '</ul>');

    /* If user asked an AI-solution/design question, include a tailored visual architecture block */
    var isSolutionQuery = detectSolutionIntent(qLower) && (doc.category === 'AI Solution' || !detectResumeIntent(qLower));
    if (isSolutionQuery) {
      parts.push(buildSolutionBlueprintCard(qLower));
    } else if (second && second.score > 0.35 * Math.max(topScore, 0.01) && second.doc.id !== doc.id) {
      parts.push(
        '<p class="rk-secondary-note"><strong>Related (' + escapeHtml(second.doc.title) + '):</strong> ' +
        escapeHtml(second.doc.summary) + '</p>'
      );
    }

    /* Build citations & actions */
    var citations = hits.filter(function (h, i) {
      return i === 0 || h.score > 0.25 * Math.max(topScore, 0.01);
    }).slice(0, 2).map(function (h) {
      return {
        label: h.doc.sourceLabel,
        score: formatConfidence(h, topScore),
        action: h.doc.action
      };
    });

    var actions = [];
    if (doc.action) actions.push(doc.action);
    if (isSolutionQuery) {
      actions.push({
        type: 'contact',
        lane: /rpa|automation|workflow/.test(qLower) ? 'End-to-End Automation Build' : 'AI Architecture Advisory',
        note: 'AI Solution Inquiry: ' + query,
        label: 'Scope This With Rohit →'
      });
    } else if (doc.category === 'Resume' && doc.id !== 'resume-engagement') {
      actions.push({
        type: 'contact',
        lane: 'AI Architecture Advisory',
        label: 'Contact / Hire Rohit →'
      });
    }

    var followUps = buildFollowUps(doc, isSolutionQuery);

    return {
      html: parts.join(''),
      citations: citations,
      actions: actions,
      followUps: followUps
    };
  }

  function buildFollowUps(doc, isSolutionQuery) {
    if (doc.category === 'Resume') {
      return [
        'Show production AI & RPA projects',
        'How does Rohit architect RAG systems?',
        'How to hire or book a sprint?'
      ];
    }
    if (isSolutionQuery || doc.category === 'AI Solution') {
      return [
        'How to cut LLM API costs by 40%+?',
        'What guardrails prevent hallucinations?',
        'Scope this architecture with Rohit'
      ];
    }
    return [
      'Summarize Rohit’s resume',
      'Design a zero-cost AI chatbot',
      'What free tools are on this site?'
    ];
  }

  /* ------------------------------------------------------------------------
     5. ACTION DISPATCHER (LINKS CHATBOT TO SITE MODALS & #CONNECT)
     ------------------------------------------------------------------------ */
  function dispatchAction(action) {
    if (!action) return;
    var api = window.RK_PORTFOLIO;

    if (action.type === 'neural') {
      loadNeuralEngine();
      return;
    }
    if (!api) return;

    if (action.type === 'resume') api.openResume();
    else if (action.type === 'mediakit') api.openMediaKit();
    else if (action.type === 'blueprint') api.openBlueprint(action.target);
    else if (action.type === 'note') api.openFieldNote(action.target);
    else if (action.type === 'tool') api.openTool(action.target);
    else if (action.type === 'scroll') {
      var targetEl = document.getElementById(action.target);
      if (targetEl) targetEl.scrollIntoView({ behavior: 'smooth' });
      if (window.innerWidth <= 640) setOpen(false);
    }
    else if (action.type === 'contact') {
      api.prefillContact({
        lane: action.lane || 'AI Architecture Advisory',
        note: action.note || ''
      });
      if (window.innerWidth <= 640) setOpen(false);
    }
  }

  /* ------------------------------------------------------------------------
     6. UI CONTROLLER (BOTTOM-RIGHT AUTO-OPENING WIDGET)
     ------------------------------------------------------------------------ */
  var launcher = document.getElementById('rkChatLauncher');
  var panel = document.getElementById('rkChatPanel');
  var peekToast = document.getElementById('rkChatPeek');
  var messagesEl = document.getElementById('rkChatMessages');
  var formEl = document.getElementById('rkChatForm');
  var inputEl = document.getElementById('rkChatInput');
  var minimizeBtn = document.getElementById('rkChatMinimize');
  var resetBtn = document.getElementById('rkChatReset');
  var neuralBtn = document.getElementById('rkNeuralToggle');
  var peekCloseBtn = document.getElementById('rkPeekClose');
  var peekOpenBtn = document.getElementById('rkPeekOpen');

  if (!launcher || !panel || !messagesEl) return;

  var isOpen = false;
  var isBusy = false;
  var activeStreamCancel = null;

  function setOpen(open) {
    isOpen = open;
    panel.classList.toggle('hidden', !open);
    launcher.classList.toggle('hidden', open);
    if (peekToast) peekToast.classList.add('hidden');
    launcher.setAttribute('aria-expanded', open ? 'true' : 'false');

    try {
      sessionStorage.setItem('rk_chat_minimized', open ? '0' : '1');
    } catch (e) {}

    if (open && inputEl && window.innerWidth > 640) {
      setTimeout(function () {
        try { inputEl.focus({ preventScroll: true }); } catch (e) { inputEl.focus(); }
      }, 120);
    }
  }

  function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  /* Keep the start of the active bot reply in view — never scroll its top edge off-screen */
  function keepTurnAnchored(botRow, userScrolledUp) {
    if (userScrolledUp || !botRow) return;
    var maxScrollTop = Math.max(0, botRow.offsetTop - 10);
    var desiredBottom = Math.max(0, messagesEl.scrollHeight - messagesEl.clientHeight);
    var target = Math.min(desiredBottom, maxScrollTop);
    if (target > messagesEl.scrollTop) {
      messagesEl.scrollTop = target;
    }
  }

  function appendUserBubble(text) {
    var row = document.createElement('div');
    row.className = 'rk-msg rk-msg-user';
    var bubble = document.createElement('div');
    bubble.className = 'rk-bubble';
    bubble.textContent = text;
    row.appendChild(bubble);
    messagesEl.appendChild(row);
    scrollToBottom();
  }

  function appendTypingBubble() {
    var row = document.createElement('div');
    row.className = 'rk-msg rk-msg-bot rk-typing-row';
    row.innerHTML =
      '<div class="rk-bubble rk-typing">' +
        '<span></span><span></span><span></span>' +
        '<em class="mono-label">Thinking...</em>' +
      '</div>';
    messagesEl.appendChild(row);
    scrollToBottom();
    return row;
  }

  function appendBotFooter(bubble, reply, retrievalMeta, animateFooter) {
    /* Contextual action buttons */
    if (reply.actions && reply.actions.length) {
      var actWrap = document.createElement('div');
      actWrap.className = 'rk-msg-actions' + (animateFooter ? ' rk-fade-in' : '');
      reply.actions.forEach(function (act) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'rk-act-btn';
        b.textContent = act.label;
        b.addEventListener('click', function () { dispatchAction(act); });
        actWrap.appendChild(b);
      });
      bubble.appendChild(actWrap);
    }

    /* RAG Citations + Telemetry */
    if (retrievalMeta) {
      var meta = document.createElement('div');
      meta.className = 'rk-rag-meta' + (animateFooter ? ' rk-fade-in' : '');

      if (reply.citations && reply.citations.length) {
        var cites = document.createElement('div');
        cites.className = 'rk-cite-row';
        reply.citations.forEach(function (c) {
          var cb = document.createElement('button');
          cb.type = 'button';
          cb.className = 'rk-cite-chip';
          cb.textContent = c.label + ' · ' + c.score;
          cb.title = 'Open source section';
          cb.addEventListener('click', function () { dispatchAction(c.action); });
          cites.appendChild(cb);
        });
        meta.appendChild(cites);
      }

      var stats = document.createElement('div');
      stats.className = 'rk-rag-stats mono-label';
      stats.textContent = retrievalMeta.mode + ' · ' + retrievalMeta.latencyMs + ' ms · $0.00';
      meta.appendChild(stats);

      bubble.appendChild(meta);
    }

    /* Follow-up prompt chips */
    if (reply.followUps && reply.followUps.length) {
      var fWrap = document.createElement('div');
      fWrap.className = 'rk-followup-row' + (animateFooter ? ' rk-fade-in' : '');
      reply.followUps.forEach(function (qText) {
        var fb = document.createElement('button');
        fb.type = 'button';
        fb.className = 'rk-chip';
        fb.textContent = qText;
        fb.addEventListener('click', function () { handleUserQuery(qText); });
        fWrap.appendChild(fb);
      });
      bubble.appendChild(fWrap);
    }
  }

  /* Flatten rich HTML into safe DOM enter/text/exit operations for ChatGPT-like streaming */
  function buildStreamOps(html) {
    var sandbox = document.createElement('div');
    sandbox.innerHTML = html;
    var ops = [];

    function walk(node) {
      if (node.nodeType === 3) {
        var raw = node.nodeValue || '';
        if (!raw) return;
        var chunks = raw.match(/\S+\s*|\s+/g) || [raw];
        chunks.forEach(function (c) {
          ops.push({ type: 'text', value: c });
        });
        return;
      }
      if (node.nodeType === 1) {
        var attrs = [];
        for (var i = 0; i < node.attributes.length; i++) {
          attrs.push({ name: node.attributes[i].name, value: node.attributes[i].value });
        }
        ops.push({ type: 'enter', tag: node.tagName.toLowerCase(), attrs: attrs });
        for (var j = 0; j < node.childNodes.length; j++) {
          walk(node.childNodes[j]);
        }
        ops.push({ type: 'exit' });
      }
    }

    for (var k = 0; k < sandbox.childNodes.length; k++) {
      walk(sandbox.childNodes[k]);
    }
    return ops;
  }

  function appendBotBubbleInstant(reply, retrievalMeta) {
    var row = document.createElement('div');
    row.className = 'rk-msg rk-msg-bot';
    var bubble = document.createElement('div');
    bubble.className = 'rk-bubble';
    bubble.innerHTML = reply.html;
    appendBotFooter(bubble, reply, retrievalMeta, false);
    row.appendChild(bubble);
    messagesEl.appendChild(row);
    scrollToBottom();
  }

  function streamBotBubble(reply, retrievalMeta, onDone) {
    if (activeStreamCancel) {
      activeStreamCancel();
      activeStreamCancel = null;
    }

    var row = document.createElement('div');
    row.className = 'rk-msg rk-msg-bot';

    var bubble = document.createElement('div');
    bubble.className = 'rk-bubble';
    var contentRoot = document.createElement('div');
    contentRoot.className = 'rk-stream-content';
    bubble.appendChild(contentRoot);
    row.appendChild(bubble);
    messagesEl.appendChild(row);

    var cursor = document.createElement('span');
    cursor.className = 'rk-stream-cursor';
    cursor.setAttribute('aria-hidden', 'true');

    var ops = buildStreamOps(reply.html);
    var stack = [contentRoot];
    var currentTextNode = null;
    var opIdx = 0;
    var timerId = null;
    var cancelled = false;
    var userScrolledUp = false;

    function onUserScroll() {
      var distFromMax = Math.max(0, (row.offsetTop - 10) - messagesEl.scrollTop);
      if (distFromMax > 24 && messagesEl.scrollTop < (messagesEl.scrollHeight - messagesEl.clientHeight - 36)) {
        userScrolledUp = true;
      }
    }
    messagesEl.addEventListener('wheel', function () { userScrolledUp = true; }, { passive: true });
    messagesEl.addEventListener('touchmove', function () { userScrolledUp = true; }, { passive: true });
    messagesEl.addEventListener('scroll', onUserScroll, { passive: true });

    function placeCursor(parent) {
      if (cursor.parentNode !== parent) {
        parent.appendChild(cursor);
      } else if (parent.lastChild !== cursor) {
        parent.appendChild(cursor);
      }
    }

    function cleanup(finishImmediately) {
      cancelled = true;
      if (timerId) clearTimeout(timerId);
      messagesEl.removeEventListener('scroll', onUserScroll);
      if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
      if (finishImmediately) {
        contentRoot.innerHTML = reply.html;
        appendBotFooter(bubble, reply, retrievalMeta, true);
        keepTurnAnchored(row, userScrolledUp);
      }
    }

    activeStreamCancel = function () {
      cleanup(false);
    };

    /* Respect prefers-reduced-motion: render immediately */
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cleanup(true);
      activeStreamCancel = null;
      if (onDone) onDone();
      return;
    }

    /* Anchor top of bot reply into view before streaming */
    keepTurnAnchored(row, false);

    function step() {
      if (cancelled) return;

      /* Advance past structural enter/exit ops immediately until we emit a text token */
      var emittedText = false;
      while (opIdx < ops.length && !emittedText) {
        var op = ops[opIdx++];
        var parent = stack[stack.length - 1];

        if (op.type === 'enter') {
          var el = document.createElement(op.tag);
          op.attrs.forEach(function (a) { el.setAttribute(a.name, a.value); });
          if (cursor.parentNode === parent) parent.removeChild(cursor);
          parent.appendChild(el);
          stack.push(el);
          currentTextNode = null;
          placeCursor(el);
        } else if (op.type === 'exit') {
          if (stack.length > 1) {
            var closing = stack.pop();
            if (cursor.parentNode === closing) closing.removeChild(cursor);
            placeCursor(stack[stack.length - 1]);
          }
          currentTextNode = null;
        } else if (op.type === 'text') {
          if (!currentTextNode || currentTextNode.parentNode !== parent) {
            currentTextNode = document.createTextNode('');
            if (cursor.parentNode === parent) {
              parent.insertBefore(currentTextNode, cursor);
            } else {
              parent.appendChild(currentTextNode);
              parent.appendChild(cursor);
            }
          }
          currentTextNode.nodeValue += op.value;
          placeCursor(parent);
          emittedText = true;
        }
      }

      keepTurnAnchored(row, userScrolledUp);

      if (opIdx < ops.length) {
        timerId = setTimeout(step, 22);
      } else {
        if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
        messagesEl.removeEventListener('scroll', onUserScroll);
        appendBotFooter(bubble, reply, retrievalMeta, true);
        keepTurnAnchored(row, userScrolledUp);
        activeStreamCancel = null;
        if (onDone) onDone();
      }
    }

    step();
  }

  function renderWelcomeMessage() {
    if (activeStreamCancel) {
      activeStreamCancel();
      activeStreamCancel = null;
    }
    isBusy = false;
    messagesEl.innerHTML = '';
    appendBotBubbleInstant({
      html:
        '<p><strong>Hi! I’m Rohit’s AI Architecture &amp; Resume Copilot.</strong></p>' +
        '<p>I run <strong>100% free in your browser</strong> (Client-Side Hybrid RAG, zero paid APIs). Ask about Rohit’s experience, or ask me to architect any AI/automation solution:</p>',
      citations: [],
      actions: [
        { type: 'resume', label: 'Open Resume / CV →' },
        { type: 'contact', lane: 'AI Architecture Advisory', label: 'Contact Rohit →' }
      ],
      followUps: [
        'Summarize Rohit’s resume & AI skills',
        'Design a RAG + Guardrails system',
        'How to cut LLM cost & latency?',
        'Explain RPA & automation projects'
      ]
    }, {
      mode: neuralState.ready && neuralState.enabled ? 'Hybrid RRF (MiniLM-L6-v2 + BM25)' : 'BM25 + Concept Graph Ready',
      latencyMs: '0.0'
    });
  }

  async function handleUserQuery(rawText) {
    var query = String(rawText || '').trim();
    if (!query || isBusy) return;
    isBusy = true;

    if (!isOpen) setOpen(true);
    appendUserBubble(query);
    if (inputEl) inputEl.value = '';

    var typingRow = appendTypingBubble();

    try {
      var retrieval = await retrieveHybrid(query);
      var reply = synthesizeReply(query, retrieval);

      setTimeout(function () {
        if (typingRow && typingRow.parentNode) typingRow.parentNode.removeChild(typingRow);
        streamBotBubble(reply, { mode: retrieval.mode, latencyMs: retrieval.latencyMs }, function () {
          isBusy = false;
        });
      }, 150);
    } catch (err) {
      if (typingRow && typingRow.parentNode) typingRow.parentNode.removeChild(typingRow);
      streamBotBubble({
        html: '<p>Something tripped the local retriever. Try asking about <strong>Rohit’s resume</strong>, <strong>RAG architecture</strong>, or <strong>contact options</strong>.</p>',
        citations: [],
        actions: [{ type: 'contact', lane: 'AI Architecture Advisory', label: 'Go to Contact →' }],
        followUps: ['Summarize Rohit’s resume', 'Design a RAG system']
      }, null, function () {
        isBusy = false;
      });
    }
  }

  if (formEl) {
    formEl.addEventListener('submit', function (e) {
      e.preventDefault();
      if (inputEl) handleUserQuery(inputEl.value);
    });
  }

  launcher.addEventListener('click', function () { setOpen(true); });
  if (minimizeBtn) minimizeBtn.addEventListener('click', function () { setOpen(false); });
  if (resetBtn) resetBtn.addEventListener('click', function () {
    lastTopicId = '';
    renderWelcomeMessage();
  });
  if (neuralBtn) {
    neuralBtn.addEventListener('click', function () {
      if (neuralState.ready) {
        neuralState.enabled = !neuralState.enabled;
        try { localStorage.setItem('rk_neural_enabled', neuralState.enabled ? '1' : '0'); } catch (e) {}
        updateTelemetryBar(
          neuralState.enabled
            ? 'ENGINE: Hybrid RRF (MiniLM-L6-v2 384d + BM25) · $0 local'
            : 'ENGINE: BM25 + Concept Graph · $0 local',
          neuralState.enabled ? 'neural' : 'lexical'
        );
      } else {
        loadNeuralEngine();
      }
    });
  }

  if (peekOpenBtn) peekOpenBtn.addEventListener('click', function () { setOpen(true); });
  if (peekCloseBtn && peekToast) {
    peekCloseBtn.addEventListener('click', function () {
      peekToast.classList.add('hidden');
      try { sessionStorage.setItem('rk_chat_minimized', '1'); } catch (e) {}
    });
  }

  /* Escape key minimizes open chat panel cleanly when no modal is open */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen && !document.querySelector('.modal-backdrop:not(.hidden)')) {
      setOpen(false);
    }
  });

  /* Initialize welcome conversation & auto-open on landing */
  renderWelcomeMessage();

  var wasMinimized = false;
  try { wasMinimized = sessionStorage.getItem('rk_chat_minimized') === '1'; } catch (e) {}

  /* If user previously opted into Neural Vector mode, warm it from browser cache */
  var neuralPref = false;
  try { neuralPref = localStorage.getItem('rk_neural_enabled') === '1'; } catch (e) {}
  if (neuralPref) {
    setTimeout(function () { loadNeuralEngine(); }, 900);
  }

  /* Auto-open on page load so visitors immediately see the AI Copilot in bottom-right */
  if (!wasMinimized) {
    setTimeout(function () {
      if (window.innerWidth > 640) {
        setOpen(true);
      } else if (peekToast) {
        peekToast.classList.remove('hidden');
      }
    }, 550);
  }

  /* Expose lightweight helper for testing / external triggers */
  window.RK_COPILOT = {
    open: function () { setOpen(true); },
    minimize: function () { setOpen(false); },
    ask: function (q) { handleUserQuery(q); }
  };
})();

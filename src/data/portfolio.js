export const PROFILE = {
  name: 'Devang Singh',
  brandMark: 'DEVANG | SINGH',
  role: 'Full-Stack & Applied AI Engineer',
  headlineLead: 'Build systems',
  headlineTail: 'that hold up under load.',
  eyebrow: 'B.Tech CSE · Class of 2027 · AKGEC',
  summary:
    'I architect production-grade full-stack applications, distributed backend pipelines, and applied AI systems — focused on deterministic behavior, concurrency safety, and measurable latency.',
  location: 'India · Open to Remote Software Engineering Internships',
  email: 'devangsingh3007@gmail.com',
  phone: '+91 79854 36588',
  phoneHref: 'tel:+917985436588',
  links: {
    github: 'https://github.com/ybuisbuevap',
    linkedin: 'https://www.linkedin.com/in/devang-singh-',
    leetcode: 'https://leetcode.com/u/ybuisbuevap',
    portfolio: 'https://portfolio-devang-singh.vercel.app',
  },
};

export const EMAILJS_CONFIG = {
  publicKey: 'kVt2914g02TS91zPd',
  serviceId: 'service_6qbhmka',
  templateId: 'template_febmn4f',
};

export const HERO_METRICS = [
  { label: 'DSA SOLVED', value: '500+', detail: 'Java · LeetCode & GFG' },
  { label: 'FLAGSHIP BUILDS', value: '03', detail: 'Distributed, AI & Real-Time' },
  { label: 'HACKATHON FINALS', value: '02', detail: 'EY Hackathon · HackCrux' },
];

export const FLAGSHIP_PROJECTS = [
  {
    id: 'flagdeck',
    index: '01',
    name: 'FlagDeck',
    subtitle: 'Real-Time Feature Flag Management Platform',
    period: 'Jul 2026 – Oct 2026',
    domain: 'INFRASTRUCTURE / SDK',
    summary:
      'Deterministic 0–100% rollout platform with zero-network-call Node.js SDK evaluation, 3 isolated environments, and optimistic concurrency control.',
    stack: ['React', 'Node.js', 'Express', 'GraphQL', 'PostgreSQL', 'Socket.IO', 'Docker', 'Vitest'],
    github: 'https://github.com/ybuisbuevap/FlagDeck',
    demo: 'https://flagdeck-app.vercel.app',
    highlights: [
      'Deterministic 0–100% percentage rollouts via SHA-256 hashing, user allowlists, and emergency kill switches without redeployment.',
      'Custom Node.js SDK performs 0 network calls per evaluation after init using versioned in-memory snapshots, Socket.IO sync, ETag polling, and cached fallback.',
      'Multi-project isolation across development, staging, and production with environment-scoped SDK keys and paginated audit logs.',
      'GraphQL admin API + REST SDK API backed by PostgreSQL transactions and version-based optimistic locking, verified by 25 Vitest tests and GitHub Actions CI.',
    ],
    traceTitle: 'SDK Evaluation & Sync Trace',
    traceMetricLabel: 'PER-FLAG NETWORK CALLS',
    traceMetricValue: '0 calls',
    traceSteps: [
      {
        level: '1',
        title: 'Client SDK Evaluate',
        subtitle: 'In-memory snapshot lookup',
        value: '0 network calls',
        meta: [
          { k: 'HASHING', v: 'SHA-256 deterministic' },
          { k: 'ROLLOUT', v: '0–100% + allowlists' },
          { k: 'OVERRIDE', v: 'Emergency kill switch' },
          { k: 'FALLBACK', v: 'Cached config on outage' },
          { k: 'ENVIRONMENTS', v: 'Dev / Staging / Prod' },
          { k: 'TESTS', v: '25 Vitest suites' },
        ],
      },
      {
        level: '2',
        title: 'Realtime Sync Layer',
        subtitle: 'Socket.IO + ETag polling',
        value: 'Versioned',
        meta: [
          { k: 'PUSH', v: 'Socket.IO delta events' },
          { k: 'POLLING', v: 'Conditional ETag 304' },
          { k: 'AUTH', v: 'Env-specific SDK keys' },
          { k: 'API', v: 'REST SDK + GraphQL admin' },
          { k: 'CI', v: 'GitHub Actions workflow' },
          { k: 'RUNTIME', v: 'Dockerized Node.js' },
        ],
      },
      {
        level: '3',
        title: 'PostgreSQL Ledger',
        subtitle: 'Transactions & optimistic lock',
        value: 'ACID safe',
        meta: [
          { k: 'CONCURRENCY', v: 'Version optimistic lock' },
          { k: 'AUDIT TRAIL', v: 'Prev / new value + actor' },
          { k: 'PAGINATION', v: 'Paginated audit log query' },
          { k: 'ISOLATION', v: '3 project environments' },
          { k: 'SCHEMA', v: 'Transactional mutations' },
          { k: 'STATUS', v: 'Zero lost updates' },
        ],
      },
    ],
  },
  {
    id: 'talk-trace',
    index: '02',
    name: 'Talk-Trace',
    subtitle: 'AI Knowledge Agent for Audio/Video Content',
    period: 'Apr 2026 – Jun 2026',
    domain: 'APPLIED AI / RAG',
    summary:
      'Speaker-aware RAG pipeline transforming uploaded audio and video into a queryable knowledge base with local ONNX embeddings and SSE streaming.',
    stack: ['Node.js', 'Express', 'MongoDB', 'LangChain', 'Mistral AI', 'ONNX', 'Deepgram', 'SSE'],
    github: 'https://github.com/ybuisbuevap/Talk-Trace',
    demo: 'https://talk-trace-phi.vercel.app',
    highlights: [
      'Speaker-aware transcript chunking with 384-dimensional local ONNX embeddings (@xenova/transformers) and top-5 similarity retrieval.',
      'Async MongoDB-backed Agenda job pipeline embedding batches of 32 outside API requests while streaming multi-tab progress over SSE.',
      'Hash-based caching across 3 LLM output categories (summaries, action items, decisions) with atomic MongoDB updates to prevent version conflicts.',
      'Persistent conversation memory storing up to 100 messages and passing the latest 10 to the LLM (up to 90% history reduction), supporting English and Hindi via Deepgram + Mistral AI.',
    ],
    traceTitle: 'Media-to-RAG Pipeline Trace',
    traceMetricLabel: 'CONTEXT REDUCTION',
    traceMetricValue: '90% smaller',
    traceSteps: [
      {
        level: '1',
        title: 'Transcription & Chunking',
        subtitle: 'Deepgram + speaker turns',
        value: 'EN / HI',
        meta: [
          { k: 'ASR', v: 'Deepgram speech-to-text' },
          { k: 'CHUNKING', v: 'Speaker-aware boundaries' },
          { k: 'LANGUAGES', v: 'English & Hindi chat' },
          { k: 'STREAMING', v: 'Multi-tab SSE progress' },
          { k: 'SCHEDULER', v: 'MongoDB Agenda worker' },
          { k: 'CACHE', v: 'Hash-keyed LLM outputs' },
        ],
      },
      {
        level: '2',
        title: 'ONNX Vector Indexing',
        subtitle: 'Local Node.js embeddings',
        value: '384-dim',
        meta: [
          { k: 'MODEL', v: '@xenova/transformers ONNX' },
          { k: 'BATCH SIZE', v: '32 chunks per batch' },
          { k: 'RETRIEVAL', v: 'Top-5 cosine similarity' },
          { k: 'EXECUTION', v: 'Offloaded async pipeline' },
          { k: 'CONCURRENCY', v: 'Atomic MongoDB updates' },
          { k: 'CATEGORIES', v: 'Summary / Actions / Decisions' },
        ],
      },
      {
        level: '3',
        title: 'Grounded Memory Chat',
        subtitle: 'LangChain + Mistral AI',
        value: '10 / 100 msgs',
        meta: [
          { k: 'STORED', v: 'Up to 100 messages' },
          { k: 'WINDOW', v: 'Latest 10 sent to LLM' },
          { k: 'REDUCTION', v: '90% by message count' },
          { k: 'ORCHESTRATION', v: 'LangChain.js' },
          { k: 'LLM', v: 'Mistral AI' },
          { k: 'DATABASE', v: 'MongoDB Atlas' },
        ],
      },
    ],
  },
  {
    id: 'tarang',
    index: '03',
    name: 'Tarang',
    subtitle: 'Distributed Dev Hiring Board & Aggregation Engine',
    period: 'Jan 2026 – Mar 2026',
    domain: 'DISTRIBUTED SYSTEMS',
    summary:
      '4-source job aggregation engine orchestrated with BullMQ and Redis, featuring a 7-state failure escalation taxonomy and GIN-indexed PostgreSQL search.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Redis', 'BullMQ', 'Puppeteer', 'Docker'],
    github: 'https://github.com/ybuisbuevap/Tarang-Dev_Hiring_Board',
    demo: 'https://tarang-dev-hiring-board.vercel.app/',
    highlights: [
      'Aggregates 4 external sources via REST APIs, RSS feeds, and Puppeteer through BullMQ and Redis at 2 concurrent jobs/worker and 72 scheduled runs/day.',
      '7-state scraping status system escalating alerts only after 3 consecutive degraded runs — cutting alert volume by 80% over a 5-run degraded streak.',
      'Normalized 5-table PostgreSQL schema with 7 explicit indexes, GIN full-text search, composite indexes, and SHA-256 URL hashing for deduplication.',
      'Parameterized SQL job search across 6 filter dimensions (text, tag, source, type, experience, date range) with server-side pagination (20/page).',
    ],
    traceTitle: 'Ingestion & Escalation Trace',
    traceMetricLabel: 'ALERT NOISE REDUCTION',
    traceMetricValue: '-80% alerts',
    traceSteps: [
      {
        level: '1',
        title: 'BullMQ Worker Pool',
        subtitle: '4 sources · REST / RSS / Headless',
        value: '72 runs/day',
        meta: [
          { k: 'SOURCES', v: '4 configured integrations' },
          { k: 'CONCURRENCY', v: '2 jobs per worker' },
          { k: 'QUEUE', v: 'BullMQ + Redis' },
          { k: 'DEDUP', v: 'SHA-256 URL hash' },
          { k: 'CRAWLER', v: 'REST + RSS + Puppeteer' },
          { k: 'RUNTIME', v: 'Docker containers' },
        ],
      },
      {
        level: '2',
        title: '7-State Health Monitor',
        subtitle: 'Escalation state machine',
        value: '3-run threshold',
        meta: [
          { k: 'STATES', v: '7-state status taxonomy' },
          { k: 'ESCALATION', v: 'After 3 degraded runs' },
          { k: 'SAVINGS', v: '80% fewer alerts (5-run)' },
          { k: 'OBSERVABILITY', v: 'Per-source run logs' },
          { k: 'RESILIENCE', v: 'Isolated source failures' },
          { k: 'DEPLOY', v: 'Render + Vercel' },
        ],
      },
      {
        level: '3',
        title: 'PostgreSQL Search Index',
        subtitle: 'GIN full-text + 6 filters',
        value: '20 rows/page',
        meta: [
          { k: 'SCHEMA', v: '5 tables · 7 explicit indexes' },
          { k: 'FTS', v: 'GIN-indexed full-text' },
          { k: 'FILTERS', v: '6 parameterized categories' },
          { k: 'PAGINATION', v: 'Server-side (20/page)' },
          { k: 'SAFETY', v: 'Parameterized SQL queries' },
          { k: 'INDEXES', v: 'Composite + hash unique' },
        ],
      },
    ],
  },
];

export const EARLIER_PROJECTS = [
  {
    name: 'Callify',
    period: '2025 – 2026',
    summary:
      'WebRTC video conferencing with Socket.IO signaling and STUN/TURN traversal — hardened with httpOnly cookie auth, Vercel reverse proxy, NoSQL-injection & IDOR fixes, and rate limiting.',
    stack: ['React', 'WebRTC', 'Socket.IO', 'MongoDB'],
    github: 'https://github.com/ybuisbuevap/callify',
    demo: 'https://callify-connect.vercel.app',
  },
  {
    name: 'Link-Shrink',
    period: '2026',
    summary:
      'Full-stack URL shortener with analytics dashboard, collision-safe Base62 encoding, Redis sliding-window rate limiter, and batched click writes.',
    stack: ['React', 'Express', 'MongoDB', 'Redis', 'Docker'],
    github: 'https://github.com/ybuisbuevap/Link-Shrink',
    demo: 'https://shawty-link.vercel.app',
  },
  {
    name: 'EverSolace',
    period: '2025',
    summary:
      'MVC property rental platform with Passport.js authentication, bcrypt hashing, Cloudinary image storage, and referenced MongoDB schemas for listings and reviews.',
    stack: ['Node.js', 'EJS', 'Passport.js', 'Cloudinary'],
    github: 'https://github.com/ybuisbuevap/EverSolace',
    demo: 'https://eversolace.onrender.com/',
  },
];

export const SKILL_LAYERS = [
  {
    index: '01',
    category: 'Languages',
    items: ['Java', 'JavaScript', 'C', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    index: '02',
    category: 'Frontend',
    items: ['React.js', 'Vite', 'React Router', 'Tailwind CSS', 'Material-UI', 'Axios', 'Fabric.js'],
  },
  {
    index: '03',
    category: 'Backend & APIs',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'GraphQL',
      'Apollo Server',
      'SDK Development',
      'Mongoose',
      'JWT',
      'OAuth 2.0',
      'Passport.js',
      'Helmet.js',
      'Puppeteer',
    ],
  },
  {
    index: '04',
    category: 'Databases & Caching',
    items: [
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Firebase',
      'Database Indexing',
      'Transactions',
      'Full-Text Search',
    ],
  },
  {
    index: '05',
    category: 'AI / ML Engineering',
    items: ['LangChain.js', 'Mistral AI', 'RAG', 'ONNX (@xenova/transformers)', 'Deepgram', 'Vector Embeddings'],
  },
  {
    index: '06',
    category: 'Real-Time & Distributed',
    items: ['WebRTC', 'Socket.IO', 'WebSockets', 'Server-Sent Events', 'BullMQ', 'Agenda'],
  },
  {
    index: '07',
    category: 'DevOps, Testing & Tooling',
    items: [
      'Git',
      'Docker',
      'Docker Compose',
      'GitHub Actions (CI)',
      'Vitest',
      'pino',
      'Postman',
      'Vercel',
      'Render',
      'MongoDB Atlas',
    ],
  },
  {
    index: '08',
    category: 'CS Coursework',
    items: ['Data Structures & Algorithms', 'Object-Oriented Programming', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
];

export const ACHIEVEMENTS = [
  {
    index: '01',
    metric: '500+',
    label: 'DSA & Algorithmic Problems',
    detail: 'Solved in Java across LeetCode and GeeksforGeeks with focus on time/space complexity and edge-case analysis.',
  },
  {
    index: '02',
    metric: 'FINALIST',
    label: 'EY Hackathon & HackCrux',
    detail: 'Qualified for final rounds building end-to-end full-stack prototypes under strict hackathon constraints.',
  },
  {
    index: '03',
    metric: 'SIH',
    label: 'Smart India Hackathon',
    detail: 'Participated in Smart India Hackathon and competitive programming on Codeforces and CodeChef.',
  },
];

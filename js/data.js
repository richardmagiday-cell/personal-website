// All site content lives here so it can be updated without touching the layout code.

const GITHUB_USER = 'richardmagiday-cell';
const repo = (name) => `https://github.com/${GITHUB_USER}/${name}`;
const pages = (name) => `https://${GITHUB_USER}.github.io/${name}/`;

export const profile = {
  githubUser: GITHUB_USER,
  roles: ['web apps', 'browser games', 'data analyses', 'embedded systems', 'full-stack tools'],
};

// Leave a value empty ('') to hide that link on the site.
export const contact = [
  { label: 'GitHub', icon: '🐙', url: `https://github.com/${GITHUB_USER}` },
  { label: 'LinkedIn', icon: '💼', url: '' },
  { label: 'Email', icon: '✉️', url: '' }, // e.g. 'mailto:you@example.com'
  { label: 'Résumé', icon: '📄', url: '' }, // e.g. 'assets/resume.pdf'
];

export const skills = [
  { title: 'Languages', items: ['C', 'Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'SQL'] },
  { title: 'Frontend', items: ['React', 'Next.js', 'React Native', 'JavaFX', 'HTML', 'CSS', 'Canvas API'] },
  { title: 'Backend & Data', items: ['Node.js', 'Spring Boot', 'FastAPI', 'PostgreSQL', 'SQLite', 'Firebase', 'pandas', 'NumPy', 'WebSockets', 'REST APIs'] },
  { title: 'Tools', items: ['Git', 'GitHub Actions', 'Docker', 'Linux', 'Arduino', 'Maven', 'Vite', 'TensorFlow.js', 'pytest'] },
];

export const projects = [
  {
    title: 'Air Juggler',
    emoji: '🤹',
    description: 'A webcam-controlled juggling game. TensorFlow.js + MediaPipe track your hands in real time and you keep glowing orbs in the air with your palms.',
    tags: ['JavaScript', 'TensorFlow.js', 'Canvas API'],
    repo: repo('air-juggler'),
    demo: pages('air-juggler'),
    featured: true,
  },
  {
    title: 'Habit Garden',
    emoji: '🌱',
    description: 'A habit tracker where every completed habit grows a virtual garden. Streaks, unlockable plants and daily goals, backed by PostgreSQL.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
    repo: repo('habit-garden'),
    featured: true,
  },
  {
    title: 'Study Spot Finder',
    emoji: '📚',
    description: 'Find the best places on campus to study, rated on noise, Wi-Fi, outlets and how busy they are, with a map and student photos.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Google Maps'],
    repo: repo('study-spot-finder'),
    featured: true,
  },
  {
    title: 'AI Travel Planner',
    emoji: '✈️',
    description: 'Pick a destination and budget and get a day-by-day itinerary with places to visit and restaurants, plotted on a map. Save trips for later.',
    tags: ['Next.js', 'TypeScript', 'OpenAI', 'Google Maps'],
    repo: repo('ai-travel-planner'),
    featured: true,
  },
  {
    title: 'Live Sports Tracker',
    emoji: '🏟️',
    description: 'Follow your favorite teams with scores, schedules, standings and rosters. Accounts with saved teams, built on a sports API and PostgreSQL.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'REST APIs'],
    repo: repo('live-sports-tracker'),
  },
  {
    title: 'Movie Night Matcher',
    emoji: '🍿',
    description: 'Swipe through movies with friends in a shared room until everyone matches, then see where the winner is streaming.',
    tags: ['React', 'Firebase', 'REST APIs'],
    repo: repo('movie-night-matcher'),
  },
  {
    title: 'CodeChekr',
    emoji: '🧪',
    description: 'Upload code files and get static-analysis feedback before submitting assignments.',
    tags: ['React', 'Python', 'FastAPI'],
    repo: repo('codechekr'),
  },
  {
    title: 'KnightPlan',
    emoji: '🗓️',
    description: 'Plans future semesters for UCF students based on prerequisites, graduation target and course load.',
    tags: ['Next.js', 'Python', 'FastAPI', 'PostgreSQL'],
    repo: repo('knightplan'),
  },
  {
    title: 'FitTrackr',
    emoji: '🏋️',
    description: 'A mobile gym tracker built around a real 6-day push/pull/legs program, with editable templates and workout history stored on-device.',
    tags: ['React Native', 'TypeScript', 'SQLite'],
    repo: repo('Gym-tracker'),
  },
  {
    title: 'Amazon Bestsellers Analysis',
    emoji: '📊',
    description: 'Exploratory analysis of 11 years of Amazon Top 50 bestsellers: data cleaning, tested analysis functions and a generated report with charts.',
    tags: ['Python', 'pandas', 'pytest'],
    repo: repo('amazon-bestsellers-analysis'),
  },
  {
    title: 'Web Scraper',
    emoji: '🕷️',
    description: 'A polite async scraper: honours robots.txt, rate limits and retries with caching, and exports to CSV, JSON or SQLite.',
    tags: ['Python', 'asyncio', 'SQLite'],
    repo: repo('web-scraper'),
  },
  {
    title: 'Sentiment Analyzer',
    emoji: '💭',
    description: 'Sentiment analysis from scratch in NumPy: a negation-aware tokenizer, Naive Bayes and logistic regression, with explanations of each prediction.',
    tags: ['Python', 'NumPy', 'Machine Learning'],
    repo: repo('sentiment-analyzer'),
  },
  {
    title: 'Doc Scanner',
    emoji: '📄',
    description: 'Turns phone photos of documents into clean scans: page detection, perspective correction, shadow removal and PDF export with OpenCV.',
    tags: ['Python', 'OpenCV', 'Computer Vision'],
    repo: repo('doc-scanner'),
  },
  {
    title: 'Voice Assistant',
    emoji: '🎙️',
    description: 'A voice assistant using ElevenLabs speech-to-text and text-to-speech, voice activity detection in NumPy and an intent router for weather, Wikipedia, timers and notes.',
    tags: ['Python', 'NumPy', 'Speech APIs'],
    repo: repo('voice-assistant'),
  },
  {
    title: 'Pixel Art Maker',
    emoji: '🎨',
    description: 'A browser pixel-art editor with fill, eyedropper, mirror mode, undo/redo, autosave and PNG export. No frameworks.',
    tags: ['JavaScript', 'Canvas API', 'HTML', 'CSS'],
    repo: repo('pixel-art-maker'),
    demo: pages('pixel-art-maker'),
  },
  {
    title: 'Markdown Editor',
    emoji: '📝',
    description: 'A Markdown editor with live preview and scroll sync, built on a hand-written CommonMark-style parser with XSS-safe rendering, multiple documents and HTML export.',
    tags: ['TypeScript', 'Parsing', 'Vite'],
    repo: repo('markdown-editor'),
    demo: pages('markdown-editor'),
    featured: true,
  },
  {
    title: 'Keyframe Studio',
    emoji: '🎞️',
    description: 'A visual editor for CSS @keyframes: drag keyframes on a timeline, shape easing with a bezier curve editor, scrub the preview and import existing CSS.',
    tags: ['TypeScript', 'CSS', 'Web Animations API'],
    repo: repo('keyframe-studio'),
    demo: pages('keyframe-studio'),
  },
  {
    title: 'Realtime Chat',
    emoji: '💬',
    description: 'Multi-room WebSocket chat with presence, typing indicators, an offline queue and reconnects that never lose or duplicate a message.',
    tags: ['Node.js', 'TypeScript', 'WebSockets', 'Docker'],
    repo: repo('realtime-chat'),
    featured: true,
  },
  {
    title: 'File Backup',
    emoji: '🗄️',
    description: 'A deduplicating, incremental backup tool: content-defined chunking with a Gear rolling hash, SHA-256 content-addressed storage, snapshots, diff, verify and prune.',
    tags: ['C++', 'CMake', 'Algorithms'],
    repo: repo('file-backup'),
    featured: true,
  },
  {
    title: 'Port Scanner',
    emoji: '📡',
    description: 'A concurrent TCP connect port scanner on raw Winsock/BSD sockets with select() multiplexing, banner grabbing and JSON output.',
    tags: ['C++', 'CMake', 'Networking'],
    repo: repo('port-scanner'),
  },
  {
    title: 'Password Toolkit',
    emoji: '🔐',
    description: 'Password and diceware passphrase generator on the OS CSPRNG, plus a zxcvbn-style strength checker that segments passwords into patterns with dynamic programming.',
    tags: ['C++', 'CMake', 'Security'],
    repo: repo('password-toolkit'),
  },
  {
    title: 'Huffman Compressor',
    emoji: '🗜️',
    description: 'A lossless file compressor using canonical Huffman codes, with a documented archive format and CRC-32 integrity checks.',
    tags: ['C++', 'CMake', 'Algorithms'],
    repo: repo('huffman-compressor'),
  },
  {
    title: 'Sudoku Solver',
    emoji: '🔢',
    description: 'Bitmask backtracking solver, unique-solution puzzle generator and a human-style logic engine that rates difficulty and explains hints.',
    tags: ['C++', 'CMake', 'Algorithms'],
    repo: repo('sudoku-solver'),
  },
  {
    title: 'Text RPG',
    emoji: '🗡️',
    description: 'A data-driven text adventure engine with turn-based combat, leveling and save slots, shipping with an original lighthouse mystery.',
    tags: ['C++', 'CMake', 'Games'],
    repo: repo('text-rpg'),
  },
  {
    title: 'URL Shortener',
    emoji: '🔗',
    description: 'A Spring Boot URL shortener with Feistel-permuted Base62 codes, click analytics, custom aliases, expiry and token-bucket rate limiting.',
    tags: ['Java', 'Spring Boot', 'REST APIs'],
    repo: repo('url-shortener'),
  },
  {
    title: 'Student Management System',
    emoji: '🎓',
    description: 'A JavaFX desktop app for students, courses and grades on SQLite: GPA with grade replacement, academic standing, transcripts and CSV import/export.',
    tags: ['Java', 'JavaFX', 'SQLite'],
    repo: repo('student-management-system'),
  },
  {
    title: 'System Monitor',
    emoji: '🖥️',
    description: 'A terminal dashboard for CPU, memory, disks, network and processes, with alert rules like "cpu > 90% for 30s" and JSON/CSV output. Runs on Windows, Linux and macOS.',
    tags: ['Java', 'OSHI', 'CLI'],
    repo: repo('system-monitor'),
  },
  {
    title: 'RSS Reader',
    emoji: '📰',
    description: 'An RSS/Atom reader with XXE-safe parsing and conditional GET caching, publishing a merged reading page that GitHub Actions rebuilds every hour.',
    tags: ['Java', 'XML', 'GitHub Actions'],
    repo: repo('rss-reader'),
    demo: pages('rss-reader'),
  },
  {
    title: 'Pocket Rave',
    emoji: '🎶',
    description: 'An Arduino light and sound show: beat-synced NeoPixel patterns, a piezo bassline and a sound-reactive mode, with host-side unit tests.',
    tags: ['C++', 'Arduino'],
    repo: repo('pocket-rave'),
  },
  {
    title: 'Trading Strategies',
    emoji: '📈',
    description: 'Pine Script strategies for TradingView: SMA crossover, EMA/VWAP scalping and VWAP trend-following.',
    tags: ['Pine Script'],
    repo: repo('Portfolia-trader-bot'),
  },
];

import thumbInterviewX from '../assets/thumb_interviewx.jpg';
import thumbAero from '../assets/thumb_aero.jpg';
import thumbAgent from '../assets/thumb_agent.jpg';
import thumbBlockchain from '../assets/thumb_blockchain.jpg';

export const portfolioInfo = {
  name: 'Nitinkumar Hiremath',
  fullName: 'Nitinkumar Hiremath',
  tagline: 'FULL-STACK DEVELOPER • CSE STUDENT • GENAI ENTHUSIAST',
  role: 'Full-Stack Developer & GenAI Enthusiast',
  college: 'Nagarjuna College of Engineering and Technology (NCET), Bengaluru',
  degree: 'B.E. Computer Science & Engineering, 2024–2028',
  location: 'Bengaluru, Karnataka, India',
  phone: '+91 84968 43611',
  email: 'nitinkumarnitin3767@gmail.com',
  website: 'https://nitinkumar.me',
  github: 'https://github.com/1nc24cs146-cmyk',
  linkedin: 'https://www.linkedin.com/in/nitinkumar-h-701157381/',
  leetcode: 'https://leetcode.com/u/Nitin_810',
  quote:
    'Building innovative and scalable applications with a passion for Generative AI and Intelligent Systems.',
  bio:
    'CSE undergraduate at Nagarjuna College of Engineering and Technology (NCET), Bengaluru (2024–2028), building resilient full-stack web apps, intelligent autonomous systems and scalable backends. Stack: Java, Python, TypeScript, React.js, Node.js, FastAPI, SQL/NoSQL (MySQL, MongoDB, Supabase). Focus: Generative AI, multimodal agents, workflow automation. 500+ algorithmic problems solved across CodeChef and LeetCode. 10+ verified certifications from Microsoft, Oracle, Cisco, Red Hat, MongoDB.',
  stats: [
    {
      value: '500+',
      label: 'Problems Solved',
      sub: 'CodeChef & LeetCode'
    },
    {
      value: '10+',
      label: 'Industry Certifications',
      sub: 'Microsoft, Oracle, Cisco, Red Hat, MongoDB'
    },
    {
      value: '12',
      label: 'Projects Built',
      sub: 'AI, 3D geospatial, hackathon winner'
    }
  ]
};

export const journeySteps = [
  {
    step: '01',
    category: 'SCHOOL',
    position: 'top',
    color: '#F97316',
    bgColor: '#FFF7ED',
    badgeBg: '#FFEDD5',
    textColor: '#EA580C',
    icon: 'GraduationCap',
    title: 'School Education',
    subtitle: 'Kendriya Vidyalaya, Chikodi',
    badge: '10th: 59% • 2022',
    description:
      'Beginning of my educational journey. Strong foundation in scientific inquiry, mathematics, and disciplined focus.',
    tags: []
  },
  {
    step: '02',
    category: 'PU COLLEGE',
    position: 'bottom',
    color: '#06B6D4',
    bgColor: '#ECFEFF',
    badgeBg: '#CFFAFE',
    textColor: '#0891B2',
    icon: 'BookOpen',
    title: 'Pre-University Education',
    subtitle: 'Benakatti PU College, Vijayapura',
    badge: 'PUC: 94% • 2022–2024',
    description:
      'Mastered core sciences and mathematics, developing analytical rigor and problem-solving foundations.',
    tags: []
  },
  {
    step: '03',
    category: 'COLLEGE',
    position: 'top',
    color: '#3B82F6',
    bgColor: '#EFF6FF',
    badgeBg: '#DBEAFE',
    textColor: '#2563EB',
    icon: 'Building2',
    title: 'Higher Education',
    subtitle: 'Nagarjuna College of Engineering and Technology, Bengaluru',
    badge: 'B.E. CSE • CGPA 6.3',
    description:
      'Deep study of algorithms, software architectures, scalable cloud backends, and artificial intelligence systems.',
    tags: []
  },
  {
    step: '04',
    category: 'INTERESTS',
    position: 'bottom',
    color: '#EC4899',
    bgColor: '#FDF2F8',
    badgeBg: '#FCE7F3',
    textColor: '#DB2777',
    icon: 'Code2',
    title: 'Technical Interests',
    subtitle: 'Full-Stack, GenAI, 3D Geospatial & Agents',
    badge: '500+ DSA Problems',
    description:
      'Passionate about full-stack architectures, Generative AI, multimodal agents, and continuous mastery with modern engineering tools.',
    tags: ['Python', 'Java', 'React', 'Node.js', 'FastAPI', 'CesiumJS']
  },
  {
    step: '05',
    category: 'PROJECTS',
    position: 'top',
    color: '#8B5CF6',
    bgColor: '#F5F3FF',
    badgeBg: '#EDE9FE',
    textColor: '#7C3AED',
    icon: 'Layers',
    title: 'Projects & Practical Learning',
    subtitle: 'InterViewX • LostLink • IPL Auction Arena • HydroShield',
    badge: '1st Place — INNOVATE 2.0',
    description:
      'Built InterViewX, LostLink (1st place, INNOVATE 2.0 Hackathon 2026), IPL Auction Arena and HydroShield — production AI, hackathon-winning and real-time systems.',
    tags: ['InterViewX', 'LostLink', 'IPL Auction Arena', 'HydroShield']
  },
  {
    step: '06',
    category: 'VISION',
    position: 'bottom',
    color: '#84CC16',
    bgColor: '#F7FEE7',
    badgeBg: '#ECFCCB',
    textColor: '#65A30D',
    icon: 'Compass',
    title: 'Goals & Future Vision',
    subtitle: 'Production AI Products & Impact',
    badge: 'Lifelong Learner',
    description:
      'Committed to building production AI products, architecting robust systems, and driving meaningful impact.',
    tags: ['AI Agents', 'GenAI', 'Cloud', 'Full-Stack']
  }
];

export const projects = [
  {
    id: 'interviewx',
    name: 'InterViewX',
    subtitle: 'AI Mock Interview Platform',
    tag: 'Featured AI Platform',
    year: '2025',
    image: thumbInterviewX,
    description:
      'An enterprise-grade, full-stack AI interview preparation platform featuring real-time speech evaluation, Web Speech API & Whisper transcription, ATS resume scoring, 1,200+ engineering colleges dataset, and instant feedback. Built as a cross-platform PWA with automated version sync and native notifications.',
    stack: ['React.js', 'TypeScript', 'Node.js', 'FastAPI', 'Supabase', 'Docker', 'PWA'],
    liveUrl: 'https://aiinterviewcoach-3.onrender.com',
    githubUrl: 'https://github.com/1nc24cs146-cmyk/InterViewX'
  },
  {
    id: 'lostlink',
    name: 'NCET Lost & Found / LostLink',
    subtitle: '1st Place — INNOVATE 2.0 Hackathon 2026',
    tag: 'Hackathon Winner',
    year: '2026',
    image: thumbInterviewX,
    description:
      'Lost-item matching platform for NCET students — report lost items, match found items privately, and get notified on WhatsApp and email when a match or delivery happens. 1st place, INNOVATE 2.0 Hackathon 2026.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Firebase', 'Supabase', 'Brevo'],
    liveUrl: 'https://github.com/1nc24cs146-cmyk/NCET-LOST-AND-FOUND',
    githubUrl: 'https://github.com/1nc24cs146-cmyk/NCET-LOST-AND-FOUND'
  },
  {
    id: 'ipl-auction-arena',
    name: 'IPL Auction Arena',
    subtitle: 'IPL-Style Cricket Auction',
    tag: 'Live Multiplayer Web App',
    year: '2025',
    image: thumbAgent,
    description:
      'IPL-style cricket auction website with live rooms, real-time bidding, an auctioneer with voice announcements, and public rooms with presence. Playable by friends together on the same network.',
    stack: ['Flask', 'Python', 'Socket.IO', 'HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://ipl-auction-arena-npaj.onrender.com',
    githubUrl: 'https://github.com/1nc24cs146-cmyk/ipl-auction-arena'
  },
  {
    id: 'aero',
    name: "Aero's Eye View",
    subtitle: '3D Telemetry',
    tag: 'Real-Time Earth Intelligence',
    year: '2024',
    image: thumbAero,
    description:
      'A real-time planetary monitoring and disaster analytics console built with CesiumJS and Google Photorealistic 3D Tiles. Features live global ADS-B flight telemetry, marine vessel AIS tracking, orbital satellite propagation, NASA FIRMS wildfire detection, and an ML-driven Flash Flood Prediction system (XGBoost, 99.8% recall).',
    stack: ['CesiumJS', 'Google 3D Tiles', 'XGBoost (ML)', 'NASA FIRMS', 'GLSL', 'FastAPI'],
    liveUrl: 'https://github.com/1nc24cs146-cmyk/Aero-s-Eye-View',
    githubUrl: 'https://github.com/1nc24cs146-cmyk/Aero-s-Eye-View'
  },
  {
    id: 'ai-assistant',
    name: 'AI Assistant',
    subtitle: 'Autonomous Multimodal Desktop Agent',
    tag: 'Autonomous AI Agent',
    year: '2024',
    image: thumbAgent,
    description:
      'An autonomous cross-platform personal AI agent featuring real-time visual awareness, proactive context-aware check-ins, and continuous background monitoring. Built with low-latency voice streaming, persistent memory, and multi-step task planning.',
    stack: ['Python', 'Gemini Live API', 'OpenCV', 'Voice AI', 'OS Automation'],
    liveUrl: 'https://github.com/1nc24cs146-cmyk/AIassistant',
    githubUrl: 'https://github.com/1nc24cs146-cmyk/AIassistant'
  },
  {
    id: 'jarvis',
    name: 'JARVIS',
    subtitle: 'Cross-Platform Voice AI Assistant',
    tag: 'Voice AI & Automation',
    year: '2024',
    image: thumbAgent,
    description:
      'An autonomous real-time voice AI assistant powered by Gemini Live API that can hear, see, understand, and automate system tasks across Windows, macOS, and Linux. Built with a zero-friction drop-in plugin architecture, affective tone analysis, proactive noise rejection, and long-session conversational memory.',
    stack: ['Python', 'Gemini Live API', 'Computer Vision', 'OS Automation', 'Audio Streaming'],
    liveUrl: 'https://github.com/1nc24cs146-cmyk/JARVIS2',
    githubUrl: 'https://github.com/1nc24cs146-cmyk/JARVIS2'
  },
  {
    id: 'hydroshield',
    name: 'HydroShield / Flash Flood Prediction',
    subtitle: 'ML Flood Prediction for Hilly Regions',
    tag: 'Machine Learning Research',
    year: '2026',
    image: thumbAero,
    description:
      'Machine-learning flash-flood prediction system for hilly regions, built on 1,600 samples with a Random Forest model (91.88% accuracy) and a live Kodagu / Wayanad test. NCET CSE mini-project, written up as a 5-page IEEE-style student research paper.',
    stack: ['Python', 'Random Forest', 'Scikit-learn', 'Pandas', 'Geospatial Data'],
    liveUrl: 'https://github.com/1nc24cs146-cmyk',
    githubUrl: 'https://github.com/1nc24cs146-cmyk'
  },
  {
    id: 'vyntra',
    name: 'Vyntra',
    subtitle: 'Local-First AI Extension for Antigravity',
    tag: 'AI Developer Tool',
    year: '2025',
    image: thumbAgent,
    description:
      'Local-first AI extension for Antigravity (formerly LocalNest) with Ask / Plan / Agent modes, reviewable proposals, approved commands only, undo, and Ollama running locally by default. All data stays on the user’s device.',
    stack: ['TypeScript', 'VS Code API', 'Ollama', 'Local-First'],
    liveUrl: 'https://github.com/1nc24cs146-cmyk/Vyntra',
    githubUrl: 'https://github.com/1nc24cs146-cmyk/Vyntra'
  },
  {
    id: 'aitestnova',
    name: 'AITestNova',
    subtitle: 'AI Test-Generation Extension',
    tag: 'AI Developer Tool',
    year: '2025',
    image: thumbInterviewX,
    description:
      'AI-powered test-generation extension that writes tests for your code automatically. Live product page with live version and download counts.',
    stack: ['TypeScript', 'VS Code API', 'GenAI', 'Open VSX'],
    liveUrl: 'https://nitinkumar.me/aitestnova',
    githubUrl: 'https://github.com/1nc24cs146-cmyk'
  },
  {
    id: 'apidiya',
    name: 'ApiDiya',
    subtitle: 'API Testing Workspace Extension',
    tag: 'API Developer Tool',
    year: '2025',
    image: thumbBlockchain,
    description:
      'API testing workspace extension — collections, environments, test suites and mocks, with secrets stored only in the OS keychain. All data stays on the user’s device.',
    stack: ['TypeScript', 'VS Code API', 'REST', 'Local-First'],
    liveUrl: 'https://nitinkumar.me/apidiya',
    githubUrl: 'https://github.com/1nc24cs146-cmyk'
  },
  {
    id: 'blockchain-credential',
    name: 'Blockchain Credential Verification',
    subtitle: 'Blockchain Academic Credentials',
    tag: 'Blockchain & Security',
    year: '2024',
    image: thumbBlockchain,
    description:
      'A blockchain-based platform for secure verification of academic and personal credentials, using face and thumb verification for multi-factor authentication, reducing fake certificates and document forgery through immutable decentralized validation.',
    stack: ['Blockchain', 'Database Management', 'Face Verification', 'Thumb Verification'],
    liveUrl: 'https://github.com/1nc24cs146-cmyk',
    githubUrl: 'https://github.com/1nc24cs146-cmyk'
  },
  {
    id: 'certiengine',
    name: 'CertiEngine',
    subtitle: 'Online Certification Platform',
    tag: 'EdTech Web Platform',
    year: '2024',
    image: thumbBlockchain,
    description:
      'A web-based certification platform for Java, Python, and C programming courses with an interactive enrollment/certification UI and a Node.js-powered backend for managing users, courses, and digital records.',
    stack: ['React.js', 'Node.js', 'HTML5', 'CSS3'],
    liveUrl: 'https://github.com/1nc24cs146-cmyk',
    githubUrl: 'https://github.com/1nc24cs146-cmyk'
  }
];

export const certifications = [
  {
    title: 'Microsoft Applied Skills: AI Research Agents',
    issuer: 'Microsoft — Generate Reports with AI Research Agents',
    date: '2025',
    credentialUrl: 'https://learn.microsoft.com/'
  },
  {
    title: 'Microsoft GitHub Copilot',
    issuer: 'Microsoft Learn — GitHub Copilot',
    date: '2025',
    credentialUrl: 'https://learn.microsoft.com/'
  },
  {
    title: 'Oracle Java Fundamentals',
    issuer: 'Oracle Academy — Java Fundamentals',
    date: '2024',
    credentialUrl: 'https://academy.oracle.com/'
  },
  {
    title: 'Red Hat Java EE (AD183)',
    issuer: 'Red Hat Academy — Java EE',
    date: '2024',
    credentialUrl: 'https://www.redhat.com/'
  },
  {
    title: 'Oracle Applied Database Systems 23ai',
    issuer: 'Oracle Academy — Database Systems',
    date: '2024',
    credentialUrl: 'https://academy.oracle.com/'
  },
  {
    title: 'MongoDB CRUD Operations',
    issuer: 'MongoDB Inc — Proof of Completion',
    date: '2024',
    credentialUrl: 'https://university.mongodb.com/'
  },
  {
    title: 'Google Cloud GenAI Studio',
    issuer: 'Simplilearn — Generative AI Studio',
    date: '2024',
    credentialUrl: 'https://cloud.google.com/'
  },
  {
    title: 'Cisco Python Essentials 1',
    issuer: 'Cisco Networking — Python Institute',
    date: '2024',
    credentialUrl: 'https://www.cisco.com/'
  },
  {
    title: 'Red Hat Python (AD141)',
    issuer: 'Red Hat Academy — Python',
    date: '2024',
    credentialUrl: 'https://www.redhat.com/'
  },
  {
    title: 'CodeChef — 500+ Problems Solved',
    issuer: 'CodeChef Pro — 500 Difficulty Rating',
    date: '2024',
    credentialUrl: 'https://www.codechef.com/'
  },
  {
    title: 'LeetCode Problem Solver',
    issuer: 'LeetCode — Data Structures & DSA',
    date: '2024',
    credentialUrl: 'https://leetcode.com/u/Nitin_810'
  }
];

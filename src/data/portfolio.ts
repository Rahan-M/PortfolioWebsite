import {
  Code2,
  Cpu,
  Globe,
  BrainCircuit,
  LayoutTemplate,
  Server,
  Sparkles,
  Compass,
  type LucideIcon,
} from 'lucide-react';

export interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  privateRepo?: boolean;
  stats: string;
}

export interface ServiceItem {
  title: string;
  tag: string;
  icon: LucideIcon;
  description: string;
  deliverables: string[];
}

export interface ShowcaseItem {
  src: string;
  alt: string;
  title: string;
  subtitle: string;
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const projects: Project[] = [
  {
    title: 'Universal Link',
    category: 'Applied ML & Real-Time Systems',
    description:
      'Peer-to-peer WebRTC video communication platform enabling live American Sign Language (ASL) gesture-to-text translation. Developed the AI/ML hand-sign recognition pipeline using MediaPipe hand tracking and a custom K-Nearest Neighbors (KNN) model—winning 3rd Prize at Code.INIT() 2026.',
    tags: ['KNN Classifier', 'MediaPipe', 'WebRTC', 'Socket.IO', 'React 19', 'TypeScript'],
    githubUrl: 'https://github.com/RunTime-Terrors-NITC/Universal-Link',
    liveUrl: 'https://universal-link-frontend.onrender.com/',
    liveLabel: 'Live Website',
    stats: '3rd Prize · Code.INIT()',
  },
  {
    title: 'TEDxNITC',
    category: 'Web Platform & Team Lead',
    description:
      'Official live event website for TEDxNITC at NIT Calicut, built and shipped by an engineering team I led to showcase speakers, event schedule, and attendee registration.',
      tags: ['Team Lead', 'Production Web', 'Event Platform', 'Responsive UI'],
      liveUrl: 'https://tedxnitc.com/',
      privateRepo: true,
      liveLabel: 'Live Website',
    stats: 'Live Event',
  },
  {
    title: 'BlockChain_Prototype',
    category: 'Systems & Distributed Architecture',
    description:
      'Decentralized P2P cryptocurrency blockchain simulation featuring gossip-based peer discovery, asyncio/WebSocket networking, and Proof of Work, Proof of Stake, and Proof of Authority consensus.',
    tags: ['Python', 'Asyncio & WebSockets', 'Cryptography', 'IPFS', 'PoW / PoS / PoA'],
    githubUrl: 'https://github.com/Rahan-M/BlockChain_Prototype',
    stats: 'P2P Systems',
  },
  {
    title: 'eXpOS (Experimental OS)',
    category: 'Operating Systems',
    description:
      'Multi-programming operating system simulation built from scratch on the XSM hardware architecture, supporting virtual memory, paging, process syscalls, semaphores, and the eXpFS file system.',
    tags: ['SPL & ExpL', 'XSM Architecture', 'Virtual Memory', 'eXpFS', 'Multiprogramming'],
    githubUrl: 'https://github.com/Rahan-M/EXPOS',
    liveUrl: 'https://exposnitc.github.io/',
    liveLabel: 'Documentation',
    stats: 'OS Kernel',
  },
  {
    title: 'NITCbase',
    category: 'Database Internals',
    description:
      'Eight-layer relational database management system (RDBMS) simulation in C++ implementing disk buffering, B+ Tree indexing, relation caching, relational algebra queries, and a SQL-like CLI.',
    tags: ['C++', 'B+ Tree Indexing', 'Buffer Manager', 'Relational Algebra', '8-Layer RDBMS'],
    githubUrl: 'https://github.com/Rahan-M/NITCBASE',
    liveUrl: 'https://nitcbase.github.io/',
    liveLabel: 'Documentation',
    stats: '8-Layer RDBMS',
  },
];

export const skills: SkillCategory[] = [
  {
    title: 'Languages & Tooling',
    icon: Code2,
    skills: ['C & C++', 'Python', 'TypeScript & JavaScript', 'SQL', 'Git'],
  },
  {
    title: 'Web Development',
    icon: Globe,
    skills: ['React', 'Next.js', 'MERN Stack', 'Tailwind CSS', 'WebRTC'],
  },
  {
    title: 'Systems & Core CS',
    icon: Cpu,
    skills: ['Data Structures & Algorithms', 'Operating Systems', 'DBMS Internals', 'Distributed Systems', 'Blockchain Networking'],
  },
  {
    title: 'Machine Learning & AI',
    icon: BrainCircuit,
    skills: ['Neural Networks', 'CNNs', 'K-Nearest Neighbors (KNN)', 'Reinforcement Learning (D3QN)', 'RAG & MediaPipe'],
  },
];

export const services: ServiceItem[] = [
  {
    title: 'Custom Websites & Landing Pages',
    tag: 'Web Design & Frontend',
    icon: LayoutTemplate,
    description:
      'High-converting marketing sites, founder portfolios, and event platforms built with Next.js, React, and Tailwind CSS—designed to look sharp and load fast.',
    deliverables: [
      'Responsive UI tailored to your brand',
      'Fast page loads & SEO-ready markup',
      'Interactive motion & modern WebGL polish',
    ],
  },
  {
    title: 'Full-Stack Web Applications',
    tag: 'End-to-End Product',
    icon: Server,
    description:
      'Production-ready web apps, internal tools, and SaaS MVPs engineered from database schema to user interface with TypeScript, Next.js, or the MERN stack.',
    deliverables: [
      'Authentication, dashboards & admin workflows',
      'Clean REST APIs & relational/NoSQL databases',
      'Maintainable, type-safe architecture',
    ],
  },
  {
    title: 'AI & Real-Time Integrations',
    tag: 'Applied ML & Live Media',
    icon: Sparkles,
    description:
      'Practical AI capabilities embedded directly into your web product—from document-grounded RAG chatbots to real-time WebRTC and computer vision features.',
    deliverables: [
      'Custom RAG chatbots over docs & knowledge bases',
      'Low-latency WebSockets & WebRTC streams',
      'Applied ML models & inference pipelines',
    ],
  },
  {
    title: 'Technical Consultation',
    tag: 'Architecture & Advisory',
    icon: Compass,
    description:
      'Hands-on engineering guidance for startups and teams looking to scope an MVP, pick the right stack, or fix performance and architecture bottlenecks.',
    deliverables: [
      'MVP scoping & tech stack selection',
      'Database, API & system architecture reviews',
      'Performance audits & bottleneck resolution',
    ],
  },
];

export const showcaseItems: ShowcaseItem[] = [
  {
    src: '/Carousel/Pasted%20image.png',
    alt: 'TEDxNITC 2026 official website hero section',
    title: 'TEDxNITC 2026',
    subtitle: 'Event Landing Hero',
  },
  {
    src: '/Carousel/gaming_conclave_desktop.jpeg',
    alt: 'Tathva 25 Gaming Conclave GPC Nexus landing page',
    title: "Tathva '25 — GPC Nexus",
    subtitle: 'Gaming Conclave UI',
  },
  {
    src: '/Carousel/Pasted%20image%20(3).png',
    alt: 'CP-HUB admin dashboard for contest scheduling and leaderboards',
    title: 'CP-HUB Portal',
    subtitle: 'Admin & Leaderboard App',
  },
  {
    src: '/Carousel/Pasted%20image%20(4).png',
    alt: 'TEDxNITC 2026 event overview and gallery section',
    title: 'TEDxNITC 2026',
    subtitle: 'Overview & Gallery',
  },
  {
    src: '/Carousel/Pasted%20image%20(2).png',
    alt: 'Universal Link peer-to-peer WebRTC and sign language translation web interface',
    title: 'Universal Link',
    subtitle: 'WebRTC & Sign AI UI',
  },
  {
    src: '/Carousel/event_card.jpeg',
    alt: 'Tathva 25 workshop registration card UI for Sculpting Modeling',
    title: "Tathva '25 — Event Card",
    subtitle: 'Workshop Registration UI',
  },
  {
    src: '/Carousel/Pasted%20image%20(5).png',
    alt: 'TEDxNITC 2026 stacked interactive event schedule cards',
    title: 'TEDxNITC 2026',
    subtitle: 'Interactive Schedule',
  },
];

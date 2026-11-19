import { Code2, Sparkles, Terminal, Layers, type LucideIcon } from 'lucide-react';

export interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  stats: string;
}

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const projects: Project[] = [
  {
    title: 'Aetheria Studio',
    category: 'Creative Tech & WebGL',
    description:
      'Real-time generative visual canvas and audio-reactive synthesizer built with custom GLSL fragment shaders and Web Audio API.',
    tags: ['Next.js', 'WebGL', 'TypeScript', 'Tailwind CSS', 'Web Audio'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    stats: '60 FPS Canvas',
  },
  {
    title: 'Nova Protocol',
    category: 'Fintech & Real-time Systems',
    description:
      'High-throughput analytics dashboard tracking cross-chain liquidity metrics with sub-second WebSocket streams and optimistic UI caching.',
    tags: ['React 19', 'Next.js', 'Turbopack', 'Tailwind', 'WebSockets'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    stats: '150k+ Daily Tx',
  },
  {
    title: 'Pulse Workspace',
    category: 'AI & Developer Experience',
    description:
      'Local-first intelligent assistant featuring semantic vector search, offline document indexing, and low-latency streaming completions.',
    tags: ['TypeScript', 'Node.js', 'Vector DB', 'Next.js', 'Tailwind'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    stats: '<80ms Latency',
  },
  {
    title: 'Chronos Design System',
    category: 'Design Systems',
    description:
      'Accessible, token-driven component architecture with micro-interactions, theme tokens, and comprehensive WCAG AAA compliance.',
    tags: ['React', 'Accessibility', 'Figma Tokens', 'Tailwind CSS'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    stats: '40+ Components',
  },
];

export const skills: SkillCategory[] = [
  {
    title: 'Frontend Engineering',
    icon: Code2,
    skills: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'State Machines'],
  },
  {
    title: 'Graphics & Creative Tech',
    icon: Sparkles,
    skills: ['WebGL 2.0', 'GLSL Shaders', 'Three.js', 'Canvas API', 'Framer Motion'],
  },
  {
    title: 'Backend & Architecture',
    icon: Terminal,
    skills: ['Node.js', 'PostgreSQL', 'REST & GraphQL', 'WebSockets', 'Edge Runtimes'],
  },
  {
    title: 'Design & Foundations',
    icon: Layers,
    skills: ['Design Systems', 'Responsive UI', 'Performance Auditing', 'Accessibility (a11y)'],
  },
];

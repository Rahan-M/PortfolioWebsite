'use client';

import GhostFibers from '@/components/GhostFibers';
import {
  ArrowRight,
  ExternalLink,
  Mail,
  Sparkles,
  Code2,
  Layers,
  Terminal,
  MousePointerClick,
} from 'lucide-react';

function GithubIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function LinkedinIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2m1.39 9.74v-8.37H5.07v8.37z" />
    </svg>
  );
}

interface Project {
  title: string;
  category: string;
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl: string;
  stats: string;
}

const projects: Project[] = [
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
      'Accessible, token-driven component architecture with micro-interactions, dark/light theme tokens, and comprehensive WCAG AAA compliance.',
    tags: ['React', 'Accessibility', 'Figma Tokens', 'Tailwind CSS'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    stats: '40+ Components',
  },
];

const skills = [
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

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#fafaf9] text-slate-900 selection:bg-violet-200 selection:text-violet-950 font-sans">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2 group">
            <span className="h-2.5 w-2.5 rounded-full bg-violet-600 ring-4 ring-violet-100 transition-all group-hover:scale-125" />
            <span className="font-semibold tracking-tight text-slate-900">Alex Vance</span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline-block">/ creative engineer</span>
          </a>

          <nav className="flex items-center gap-6 text-sm font-medium text-slate-600">
            <a href="#projects" className="transition hover:text-slate-900">Projects</a>
            <a href="#about" className="transition hover:text-slate-900">About</a>
            <a href="#skills" className="transition hover:text-slate-900">Skills</a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-violet-700 shadow-xs"
            >
              Get in Touch
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section with GhostFibers */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden px-6 pt-12 pb-20">
        {/* GhostFibers WebGL Canvas Background */}
        <div className="absolute inset-0 pointer-events-auto">
          <GhostFibers
            glowColor="#6366f1"
            secondaryColor="#06b6d4"
            lineColor="#4338ca"
            gradient="along"
            layers={3}
            waves={1}
            twist={1.2}
            threads={72}
            fiberStyle="dots"
            density={1}
            thickness={1.1}
            depthOfField={0.85}
            hoverEffect="focus"
            mouseInteraction={true}
            pulseOnClick={true}
            intro={true}
            lightMode={true}
            vignette={0.3}
            brightness={1.1}
            className="h-full w-full opacity-90"
          />
          {/* Subtle gradient vignette blending bottom of hero with content */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#fafaf9] to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#fafaf9]/80 to-transparent" />
        </div>

        {/* Foreground Content */}
        <div className="relative z-10 mx-auto max-w-4xl text-center flex flex-col items-center">
          {/* Availability pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-1 text-xs font-medium text-emerald-800 shadow-xs backdrop-blur-xs mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            Available for select projects & collaborations
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            Where computational logic meets{' '}
            <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
              creative fluid dynamics.
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-slate-600 leading-relaxed">
            I build polished, high-performance web applications, interactive generative interfaces, and robust systems architecture with modern React, TypeScript, and WebGL.
          </p>

          {/* Interactive instruction pill */}
          <div className="mt-6 flex items-center gap-2 text-xs text-slate-500 bg-white/60 border border-slate-200/70 rounded-full px-3.5 py-1.5 shadow-2xs backdrop-blur-sm">
            <MousePointerClick className="w-3.5 h-3.5 text-violet-600" />
            <span>Interactive: hover across the ribbons or click anywhere to ripple light</span>
          </div>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-violet-700 hover:shadow-lg"
            >
              Explore Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 shadow-2xs backdrop-blur-sm transition hover:border-slate-400 hover:bg-white hover:text-slate-900"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-violet-600 font-semibold">
              Selected Work
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Featured Case Studies
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm text-slate-500 max-w-md">
            A cross-section of full-stack engineering, interactive shader experiments, and production applications.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-8 shadow-xs transition hover:border-violet-300 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span className="rounded-full bg-violet-50 px-2.5 py-1 text-violet-700 font-semibold">
                    {project.category}
                  </span>
                  <span className="font-mono text-slate-400">{project.stats}</span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-violet-600 transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:text-violet-600 transition-colors"
                >
                  Live Preview
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  Source Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills & Architecture Section */}
      <section id="skills" className="relative z-10 bg-slate-50/70 border-y border-slate-200/70 py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono uppercase tracking-wider text-violet-600 font-semibold">
              Capabilities
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Technical Stack & Specialties
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Balancing architectural rigor on the back end with fluid, accessible interactions on the front end.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition hover:border-slate-300 hover:shadow-md"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100/70 text-violet-700 mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {item.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2 text-xs text-slate-600">
                        <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="text-xs font-mono uppercase tracking-wider text-violet-600 font-semibold">
              Background
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Engineering with an obsession for detail
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              With a background spanning both front-end engineering and design systems, I bridge the gap between creative visual artistry and scalable cloud architecture.
            </p>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              I believe software should not merely function correctly—it should feel effortless, responsive, and tactile. Whether writing WebGL fragment shaders or optimizing database queries, craftsmanship matters at every layer.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              <div>
                <div className="text-2xl font-bold text-slate-900">5+</div>
                <div className="text-xs text-slate-500 mt-1">Years Building</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">20+</div>
                <div className="text-xs text-slate-500 mt-1">Projects Shipped</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-slate-900">99.9%</div>
                <div className="text-xs text-slate-500 mt-1">Lighthouse Score</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-8 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Core Guiding Principles</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-50 font-mono text-xs font-bold text-violet-700">
                    01
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Performance is a Core Feature</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Sub-second load times, instant optimistic updates, and smooth 60/120 FPS animations aren&apos;t afterthoughts.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 font-mono text-xs font-bold text-indigo-700">
                    02
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Accessible & Human-Centric</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Interfaces should be intuitive, accessible to everyone, and responsive to keyboard, touch, and screen readers.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-50 font-mono text-xs font-bold text-cyan-700">
                    03
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900">Reliable & Maintainable Architecture</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Type-safety, clear modular boundaries, and comprehensive testing ensure teams can ship with high velocity.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & CTA Section */}
      <section id="contact" className="relative z-10 border-t border-slate-200 bg-white py-24">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-violet-50 px-3.5 py-1 text-xs font-semibold text-violet-700 mb-6">
            <Mail className="h-3.5 w-3.5" />
            Let&apos;s Build Together
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Have an idea or need an experienced engineer?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
            I am currently open to consulting, contract roles, and full-time senior engineering opportunities. Feel free to reach out anytime.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:hello@example.com"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-violet-700"
            >
              <Mail className="h-4 w-4" />
              hello@example.com
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 bg-[#fafaf9] py-8 text-center text-xs text-slate-500">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Alex Vance. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span>Built with Next.js 16, Tailwind CSS &</span>
            <a
              href="https://reactbits.dev"
              target="_blank"
              rel="noreferrer"
              className="text-violet-600 hover:underline font-medium"
            >
              React Bits (GhostFibers)
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}

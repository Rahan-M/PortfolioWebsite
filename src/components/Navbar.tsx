'use client';

import React, { useState } from 'react';
import CardNav, { type CardNavItem } from '@/components/CardNav';
import { useEnquiry } from '@/components/EnquiryProvider';

const MOBILE_NAV_ITEMS: CardNavItem[] = [
  {
    label: 'Work & Services',
    description: 'Websites, apps, and engineering projects.',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Showcase', href: '#showcase' },
      { label: 'Projects', href: '#projects' },
    ],
  },
  {
    label: 'Capabilities',
    description: 'Tech stack, workflow, and background.',
    links: [
      { label: 'Skills', href: '#skills' },
      { label: 'Process', href: '#process' },
      { label: 'About', href: '#about' },
    ],
  },
  {
    label: 'Connect',
    description: 'Start a project or reach out directly.',
    links: [
      { label: 'Start a Project' },
      { label: 'Email', href: 'mailto:contact@rahan.dev' },
      { label: 'GitHub', href: 'https://github.com/Rahan-M' },
    ],
  },
];

const MOBILE_CARD_NAV_THEME = {
  '--cn-panel': 'rgba(248, 250, 252, 0.92)',
  '--cn-solid': '#F8FAFC',
  '--cn-edge': 'rgba(28, 37, 65, 0.18)',
  '--cn-highlight': 'rgba(255, 255, 255, 0.95)',
  '--cn-shadow':
    '0 0 0 1px rgba(28, 37, 65, 0.12), 0 24px 48px -18px rgba(11, 19, 43, 0.24), 0 6px 16px -8px rgba(11, 19, 43, 0.12)',
  '--cn-text': '#0B132B',
  '--cn-muted': '#3A506B',
  '--cn-hover': 'rgba(91, 192, 190, 0.14)',
  '--cn-ring': 'rgba(91, 192, 190, 0.65)',
  '--cn-tile': '#FFFFFF',
  '--cn-tile-rim':
    'inset 0 0 0 1px rgba(28, 37, 65, 0.12), 0 2px 8px -4px rgba(11, 19, 43, 0.08)',
} as React.CSSProperties;

export default function Navbar() {
  const { openEnquiry } = useEnquiry();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Backdrop blur behind open mobile dropdown */}
      <div
        className={`fixed inset-0 z-40 bg-[#0B132B]/20 backdrop-blur-md transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile / Small Screen CardNav Dropdown */}
      <div className="sticky top-0 z-50 w-full px-3 pt-3 md:hidden">
        <CardNav
          logo={
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#5BC0BE] ring-4 ring-[#5BC0BE]/25" />
              <span className="font-bold tracking-tight text-[#0B132B] text-sm">Rahan M</span>
            </span>
          }
          logoAlt="Rahan M Home"
          logoHref="#"
          items={MOBILE_NAV_ITEMS}
          cta={{
            label: 'Get in Touch',
            onClick: () => openEnquiry(),
          }}
          theme="light"
          surface="glass"
          accentColor="#0B132B"
          style={MOBILE_CARD_NAV_THEME}
          cardEffect="rise"
          openOn="click"
          open={mobileMenuOpen}
          onOpenChange={setMobileMenuOpen}
          onLinkClick={(link) => {
            if (!link.href) openEnquiry();
          }}
        />
      </div>

      {/* Desktop Navbar */}
      <header className="sticky top-0 z-50 hidden w-full border-b border-[#1C2541]/10 bg-[#FFFFFF]/85 backdrop-blur-md md:block">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2 group">
            <span className="h-2.5 w-2.5 rounded-full bg-[#5BC0BE] ring-4 ring-[#5BC0BE]/25 transition-all group-hover:scale-125" />
            <span className="font-bold tracking-tight text-[#0B132B]">Rahan M</span>
            <span className="text-xs text-[#3A506B] font-mono hidden sm:inline-block">/ Software Engineer</span>
          </a>

          <nav className="flex items-center gap-6 text-sm font-medium text-[#1C2541]">
            <a href="#services" className="transition hover:text-[#5BC0BE]">Services</a>
            <a href="#projects" className="transition hover:text-[#5BC0BE]">Projects</a>
            <a href="#skills" className="transition hover:text-[#5BC0BE]">Skills</a>
            <a href="#about" className="transition hover:text-[#5BC0BE]">About</a>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="inline-flex items-center justify-center rounded-full bg-[#0B132B] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#5BC0BE] hover:text-[#0B132B] shadow-xs"
            >
              Get in Touch
            </button>
          </nav>
        </div>
      </header>
    </>
  );
}
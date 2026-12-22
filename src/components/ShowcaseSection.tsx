'use client';

import React, { useSyncExternalStore } from 'react';
import CircularCarousel from '@/components/CircularCarousel';
import { showcaseItems } from '@/data/portfolio';

const subscribeIsMobile = (onChange: () => void) => {
  const mql = window.matchMedia('(max-width: 767px)');
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
};

const getIsMobile = () => window.matchMedia('(max-width: 767px)').matches;
const getServerIsMobile = () => false;

export default function ShowcaseSection() {
  const isMobile = useSyncExternalStore(subscribeIsMobile, getIsMobile, getServerIsMobile);

  return (
    <section id="showcase" className="relative z-10 bg-[#FFFFFF] py-20 overflow-hidden border-b border-[#1C2541]/10">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#5BC0BE] font-bold">
              Visual Showcase
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B132B] sm:text-4xl">
              Shipped Interfaces &amp; Web Platforms
            </h2>
          </div>
          <p className="text-sm text-[#3A506B] max-w-md">
            {isMobile
              ? 'Swipe vertically or tap any screen to bring it forward—screens from TEDxNITC, Tathva \u201925, CP-HUB, and Universal Link.'
              : 'Drag, scroll horizontally, or click any screen to bring it forward—screens from TEDxNITC, Tathva \u201925, CP-HUB, and Universal Link.'}
          </p>
        </div>
      </div>

      <div className="relative h-[520px] sm:h-[560px] lg:h-[600px] w-full">
        <CircularCarousel
          key={isMobile ? 'wheel' : 'cylinder'}
          items={showcaseItems}
          preset={isMobile ? 'wheel' : 'cylinder'}
          intro="rise"
          cardWidth={isMobile ? 310 : 460}
          aspectRatio={1.6}
          gap={isMobile ? 26 : 48}
          curve={isMobile ? 0 : 0.65}
          tilt={isMobile ? 0 : -6}
          speed={12}
          depthFade={0.45}
          fadeColor="#FFFFFF"
          innerShade={0.85}
          cornerRadius={14}
          captions
        />
      </div>
    </section>
  );
}

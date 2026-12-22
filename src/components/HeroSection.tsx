'use client';

import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import GhostFibers from '@/components/GhostFibers';
import { useEnquiry } from '@/components/EnquiryProvider';

export default function HeroSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="relative min-h-[92vh] lg:flex items-center lg:justify-around overflow-hidden pt-12 lg:pb-20">
      {/* GhostFibers WebGL Canvas Background */}
      <div className="absolute inset-0 pointer-events-auto">
        <GhostFibers
          glowColor="#5BC0BE"
          secondaryColor="#3A506B"
          lineColor="#0B132B"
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
          vignette={0.22}
          brightness={1.15}
          className="h-full w-full opacity-95"
        />
        {/* Subtle gradient vignette blending into white background */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/80 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#FFFFFF]/90 to-transparent" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 px-5 text-center flex flex-col justify-center lg:items-start">
        {/* Availability pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#5BC0BE]/40 bg-[#5BC0BE]/10 px-3.5 py-1 text-xs font-semibold text-[#0B132B] shadow-xs backdrop-blur-xs mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#5BC0BE] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#5BC0BE]" />
          </span>
          Incoming Software Engineering Intern @ Microsoft
        </div>

        <h1 className="text-4xl font-black tracking-tight text-[#0B132B] sm:text-6xl lg:text-7xl">
          <span className="bg-linear-to-r from-[#0B132B] via-[#3A506B] to-[#5BC0BE] bg-clip-text text-transparent">
            Hello Rahan Here
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-xl sm:text-2xl font-semibold tracking-tight text-[#0B132B] leading-snug lg:text-left">
          I build websites and software that move your business forward.
        </p>

        <p className="mt-3 max-w-2xl text-base text-[#1C2541]/85 leading-relaxed font-normal lg:text-left">
          From custom landing pages to full-stack web applications and applied AI—backed by deep systems engineering and open for freelance &amp; technical consultation.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
          <button
            type="button"
            onClick={() => openEnquiry()}
            className="inline-flex items-center gap-2 rounded-full bg-[#0B132B] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#0B132B]/15 transition hover:bg-[#5BC0BE] hover:text-[#0B132B] hover:shadow-lg hover:shadow-[#5BC0BE]/25"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-full border border-[#1C2541]/20 bg-[#FFFFFF]/90 px-6 py-3 text-sm font-semibold text-[#0B132B] shadow-2xs backdrop-blur-sm transition hover:border-[#5BC0BE] hover:text-[#5BC0BE] hover:bg-[#FFFFFF]"
          >
            Explore Services
          </a>
        </div>
      </div>

      <div className="relative">
        <Image
          src="/Rahan1.png"
          alt="Rahan_Image"
          width={400}
          height={400}
          className="w-full h-auto"
          style={{
            maskImage: "linear-gradient(to bottom, black 80%, rgba(0,0,0,0.8) 87%, rgba(0,0,0,0.3) 94%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 80%, rgba(0,0,0,0.8) 87%, rgba(0,0,0,0.3) 94%, transparent 100%)"
          }}
          loading='eager'
        />

        {/* <div className="absolute bottom-0 left-0 w-full h-24 backdrop-blur-md [mask-image:linear-gradient(to_bottom,transparent,black)]" /> */}
      </div>
    </section>
  );
}

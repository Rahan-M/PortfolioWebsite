'use client';

import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/Icons';
import { useEnquiry } from '@/components/EnquiryProvider';

export default function ContactSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="contact" className="relative z-10 border-t border-[#1C2541]/10 bg-[#FFFFFF] py-24">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#5BC0BE]/15 px-3.5 py-1 text-xs font-bold text-[#0B132B] mb-6 border border-[#5BC0BE]/30">
          <Mail className="h-3.5 w-3.5 text-[#3A506B]" />
          Freelance &amp; Technical Consultation
        </div>

        <h2 className="text-3xl font-black tracking-tight text-[#0B132B] sm:text-5xl">
          Let&apos;s build reliable software together
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base text-[#1C2541]/85">
          Currently accepting clients for freelance software development, full-stack product builds, and technical consultation. Reach out to discuss your project requirements.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => openEnquiry()}
            className="inline-flex items-center gap-2 rounded-full bg-[#0B132B] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-[#0B132B]/20 transition hover:bg-[#5BC0BE] hover:text-[#0B132B] hover:shadow-lg hover:shadow-[#5BC0BE]/25"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </button>
          <a
            href="mailto:contact@rahan.dev"
            className="inline-flex items-center gap-2 rounded-full border border-[#1C2541]/20 bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#0B132B] transition hover:border-[#5BC0BE] hover:text-[#5BC0BE]"
          >
            <Mail className="h-4 w-4" />
            contact@rahan.dev
          </a>
          <a
            href="https://github.com/Rahan-M"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#1C2541]/20 bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#0B132B] transition hover:border-[#5BC0BE] hover:text-[#5BC0BE]"
          >
            <GithubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/rahan-m"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#1C2541]/20 bg-[#FFFFFF] px-5 py-3 text-sm font-medium text-[#0B132B] transition hover:border-[#5BC0BE] hover:text-[#5BC0BE]"
          >
            <LinkedinIcon className="h-4 w-4" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import { ArrowUpRight, Code2, Compass, PenTool, Rocket } from 'lucide-react';
import { useEnquiry } from '@/components/EnquiryProvider';

const STEPS = [
  {
    number: '01',
    title: 'Discovery',
    tag: 'Scope & Goals',
    icon: Compass,
    description: 'We discuss your requirements, goals, timeline and budget.',
  },
  {
    number: '02',
    title: 'Planning & Design',
    tag: 'Architecture & UI',
    icon: PenTool,
    description: 'I propose the architecture, design direction and implementation plan.',
  },
  {
    number: '03',
    title: 'Development',
    tag: 'Build & Iterate',
    icon: Code2,
    description: 'I build, test and share progress throughout development.',
  },
  {
    number: '04',
    title: 'Launch & Handover',
    tag: 'Ship & Docs',
    icon: Rocket,
    description: 'Deployment, documentation and handover of the finished product.',
  },
];

export default function ProcessSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section id="process" className="relative z-10 bg-[#FFFFFF] py-24 border-b border-[#1C2541]/10">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#5BC0BE] font-bold">
              Workflow
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B132B] sm:text-4xl">
              How we&apos;ll work together.
            </h2>
          </div>
          <p className="text-sm text-[#3A506B] max-w-md">
            A straightforward process, from initial idea to deployment—built for clear communication and predictable delivery.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#1C2541]/10 bg-[#FFFFFF] p-6 shadow-xs transition hover:border-[#5BC0BE] hover:shadow-xl hover:shadow-[#5BC0BE]/10"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5BC0BE]/15 text-[#0B132B] transition-colors group-hover:bg-[#5BC0BE]/25">
                      <Icon className="h-5 w-5 text-[#3A506B] group-hover:text-[#0B132B] transition-colors" />
                    </div>
                    <span className="font-mono text-2xl font-black text-[#1C2541]/15 group-hover:text-[#5BC0BE]/60 transition-colors">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#0B132B] group-hover:text-[#5BC0BE] transition-colors">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#1C2541]/85 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#1C2541]/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#3A506B]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#5BC0BE]" />
                    {step.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 relative overflow-hidden rounded-2xl bg-[#0B132B] p-8 sm:p-10 text-white shadow-lg shadow-[#0B132B]/15">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#5BC0BE]/20 blur-3xl" />
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Have a project in mind?
              </h3>
              <p className="mt-1.5 text-sm text-white/75 max-w-xl">
                Share your goals, timeline, and budget—I&apos;ll respond within 24 hours with next steps.
              </p>
            </div>
            <button
              type="button"
              onClick={() => openEnquiry()}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#5BC0BE] px-6 py-3 text-sm font-bold text-[#0B132B] shadow-md shadow-[#5BC0BE]/20 transition hover:bg-[#FFFFFF] hover:text-[#0B132B]"
            >
              Let&apos;s discuss your requirements
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { skills } from '@/data/portfolio';

export default function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 bg-[#5BC0BE]/5 border-y border-[#1C2541]/10 py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-wider text-[#5BC0BE] font-bold">
            Capabilities
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B132B] sm:text-4xl">
            Technical Stack &amp; Specialties
          </h2>
          <p className="mt-3 text-sm text-[#3A506B]">
            From low-level systems programming in C/C++ and Python to full-stack React/Next.js web applications and deep reinforcement learning.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-[#1C2541]/10 bg-[#FFFFFF] p-6 shadow-xs transition hover:border-[#5BC0BE]/50 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5BC0BE]/15 text-[#0B132B] mb-4">
                  <Icon className="h-5 w-5 text-[#3A506B]" />
                </div>
                <h3 className="text-base font-bold text-[#0B132B]">{item.title}</h3>
                <ul className="mt-3 space-y-2">
                  {item.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-2 text-xs text-[#1C2541]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5BC0BE]" />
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
  );
}

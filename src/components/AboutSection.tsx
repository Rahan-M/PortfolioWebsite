import React from 'react';

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="text-xs font-mono uppercase tracking-wider text-[#5BC0BE] font-bold">
            About Me
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B132B] sm:text-4xl">
            Systems-focused engineer &amp; technical consultant
          </h2>
          <p className="mt-4 text-base text-[#1C2541]/90 leading-relaxed">
            I am a Computer Science &amp; Engineering undergraduate at{' '}
            <span className="font-semibold text-[#0B132B]">NIT Calicut</span> (Minor in AI &amp; Machine Learning) and an{' '}
            <span className="font-semibold text-[#0B132B]">incoming Software Engineering Intern at Microsoft</span>.
          </p>
          <p className="mt-4 text-base text-[#1C2541]/90 leading-relaxed">
            My engineering work spans production web platforms, low-level systems—including OS kernels, RDBMS internals, and distributed networks—and applied machine learning. I also served as Technical Coordinator of{' '}
            <span className="font-semibold text-[#0B132B]">Tathva</span>, South India&apos;s largest techno-management fest, and currently partner with clients on{' '}
            <span className="font-semibold text-[#0B132B]">freelance software development</span> and{' '}
            <span className="font-semibold text-[#0B132B]">technical consultation</span>.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#1C2541]/10 bg-[#FFFFFF] p-8 shadow-xs">
            <h3 className="text-lg font-bold text-[#0B132B] mb-6">Experience, Consulting &amp; Leadership</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#5BC0BE]/20 font-mono text-xs font-bold text-[#0B132B]">
                  01
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#0B132B]">Incoming Software Engineering Intern — Microsoft</h4>
                  <p className="text-xs text-[#1C2541]/80 mt-1">
                    Joining Microsoft&apos;s engineering team, backed by strong foundations in algorithms, operating systems, database internals, and full-stack architecture.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3A506B]/15 font-mono text-xs font-bold text-[#0B132B]">
                  02
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#0B132B]">Freelance Software Development &amp; Technical Consultation</h4>
                  <p className="text-xs text-[#1C2541]/80 mt-1">
                    Accepting independent client engagements for custom websites, full-stack web applications, architecture reviews, and technical advisory.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B132B]/10 font-mono text-xs font-bold text-[#0B132B]">
                  03
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#0B132B]">Technical Coordinator — Tathva (NIT Calicut)</h4>
                  <p className="text-xs text-[#1C2541]/80 mt-1">
                    Served as Technical Coordinator for Tathva, South India&apos;s largest techno-management fest, overseeing technical execution and event web systems.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#5BC0BE]/15 font-mono text-xs font-bold text-[#0B132B]">
                  04
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#0B132B]">Tech Head — TEDxNITC &amp; AI Developer — GDSC NITC</h4>
                  <p className="text-xs text-[#1C2541]/80 mt-1">
                    Led engineering for the live TEDxNITC 2026 platform, built an institute RAG chatbot at GDSC NITC, and served as Lead Coordinator of CP-HUB and CSE Branch Representative.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

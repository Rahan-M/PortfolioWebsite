import React from 'react';

export default function AboutSection() {
  return (
    <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="text-xs font-mono uppercase tracking-wider text-[#5BC0BE] font-bold">
            Background
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B132B] sm:text-4xl">
            Engineering with an obsession for detail
          </h2>
          <p className="mt-4 text-base text-[#1C2541]/90 leading-relaxed">
            With a background spanning both front-end engineering and design systems, I bridge the gap between creative visual artistry and scalable cloud architecture.
          </p>
          <p className="mt-4 text-base text-[#1C2541]/90 leading-relaxed">
            I believe software should not merely function correctly—it should feel effortless, responsive, and tactile. Whether writing WebGL fragment shaders or optimizing database queries, craftsmanship matters at every layer.
          </p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#1C2541]/10 pt-6">
            <div>
              <div className="text-2xl font-black text-[#0B132B]">5+</div>
              <div className="text-xs text-[#3A506B] mt-1">Years Building</div>
            </div>
            <div>
              <div className="text-2xl font-black text-[#0B132B]">20+</div>
              <div className="text-xs text-[#3A506B] mt-1">Projects Shipped</div>
            </div>
            <div>
              <div className="text-2xl font-black text-[#0B132B]">99.9%</div>
              <div className="text-xs text-[#3A506B] mt-1">Lighthouse Score</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#1C2541]/10 bg-[#FFFFFF] p-8 shadow-xs">
            <h3 className="text-lg font-bold text-[#0B132B] mb-6">Core Guiding Principles</h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#5BC0BE]/20 font-mono text-xs font-bold text-[#0B132B]">
                  01
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#0B132B]">Performance is a Core Feature</h4>
                  <p className="text-xs text-[#1C2541]/80 mt-1">
                    Sub-second load times, instant optimistic updates, and smooth 60/120 FPS animations aren&apos;t afterthoughts.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#3A506B]/15 font-mono text-xs font-bold text-[#0B132B]">
                  02
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#0B132B]">Accessible &amp; Human-Centric</h4>
                  <p className="text-xs text-[#1C2541]/80 mt-1">
                    Interfaces should be intuitive, accessible to everyone, and responsive to keyboard, touch, and screen readers.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0B132B]/10 font-mono text-xs font-bold text-[#0B132B]">
                  03
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#0B132B]">Reliable &amp; Maintainable Architecture</h4>
                  <p className="text-xs text-[#1C2541]/80 mt-1">
                    Type-safety, clear modular boundaries, and comprehensive testing ensure teams can ship with high velocity.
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

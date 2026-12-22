'use client';

import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { services } from '@/data/portfolio';
import { useEnquiry } from '@/components/EnquiryProvider';

export default function ServicesSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section
      id="services"
      className="relative z-10 bg-[#5BC0BE]/5 border-y border-[#1C2541]/10 py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-[#5BC0BE] font-bold">
              Client Services
            </div>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B132B] sm:text-4xl">
              Websites, Apps &amp; Technical Advisory
            </h2>
          </div>
          <p className="text-sm text-[#3A506B] max-w-md">
            Whether you need a crisp landing page, a full-stack web product, or architecture guidance, I help teams ship reliable software quickly.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group flex flex-col justify-between rounded-2xl border border-[#1C2541]/10 bg-[#FFFFFF] p-8 shadow-xs transition hover:border-[#5BC0BE] hover:shadow-xl hover:shadow-[#5BC0BE]/10"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#5BC0BE]/15 text-[#0B132B]">
                      <Icon className="h-5 w-5 text-[#3A506B] group-hover:text-[#0B132B] transition-colors" />
                    </div>
                    <span className="rounded-full bg-[#5BC0BE]/10 border border-[#5BC0BE]/25 px-3 py-1 text-xs font-semibold text-[#1C2541]">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-[#0B132B] group-hover:text-[#5BC0BE] transition-colors">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm text-[#1C2541]/85 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#1C2541]/10 pt-5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs font-medium text-[#1C2541]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5BC0BE]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    type="button"
                    onClick={() => openEnquiry(`Service: ${service.title}\n\n`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] hover:text-[#5BC0BE] transition-colors"
                  >
                    Inquire about this service
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { ExternalLink, Lock } from 'lucide-react';
import { GithubIcon } from '@/components/Icons';
import { projects } from '@/data/portfolio';

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 mx-auto max-w-6xl px-6 py-24 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-[#5BC0BE] font-bold">
            Selected Work
          </div>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0B132B] sm:text-4xl">
            Featured Projects
          </h2>
        </div>
        <p className="mt-4 md:mt-0 text-sm text-[#3A506B] max-w-md">
          A cross-section of production web platforms, distributed systems prototypes, and low-level OS and database engineering.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className="group relative flex flex-col justify-between rounded-2xl border border-[#1C2541]/10 bg-[#FFFFFF] p-8 shadow-xs transition hover:border-[#5BC0BE] hover:shadow-xl hover:shadow-[#5BC0BE]/10"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-medium">
                <span className="rounded-full bg-[#5BC0BE]/15 px-2.5 py-1 text-[#0B132B] font-semibold border border-[#5BC0BE]/30">
                  {project.category}
                </span>
                <span className="font-mono text-[#3A506B]">{project.stats}</span>
              </div>

              <h3 className="mt-4 text-xl font-bold text-[#0B132B] group-hover:text-[#5BC0BE] transition-colors">
                {project.title}
              </h3>

              <p className="mt-2 text-sm text-[#1C2541]/85 leading-relaxed">
                {project.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-[#5BC0BE]/10 border border-[#5BC0BE]/25 px-2.5 py-1 text-xs font-medium text-[#1C2541]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#1C2541]/10 pt-5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B132B] hover:text-[#5BC0BE] transition-colors"
                >
                  {project.liveLabel ?? 'Live Preview'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span className="inline-flex items-center text-xs font-medium text-[#3A506B]/75">
                  No Live Preview
                </span>
              )}
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3A506B] hover:text-[#0B132B] transition-colors"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  Source Code
                </a>
              ) : project.privateRepo ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3A506B]/75">
                  <Lock className="h-3.5 w-3.5" />
                  Private Repository
                </span>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

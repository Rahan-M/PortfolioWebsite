import React from 'react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#1C2541]/10 bg-[#FFFFFF]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 lg:px-8">
        <a href="#" className="flex items-center gap-2 group">
          <span className="h-2.5 w-2.5 rounded-full bg-[#5BC0BE] ring-4 ring-[#5BC0BE]/25 transition-all group-hover:scale-125" />
          <span className="font-bold tracking-tight text-[#0B132B]">Rahan M</span>
          <span className="text-xs text-[#3A506B] font-mono hidden sm:inline-block">/ Software Engineer</span>
        </a>

        <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-[#1C2541]">
          <a href="#services" className="transition hover:text-[#5BC0BE]">Services</a>
          <a href="#projects" className="transition hover:text-[#5BC0BE]">Projects</a>
          <a href="#skills" className="transition hover:text-[#5BC0BE]">Skills</a>
          <a href="#about" className="transition hover:text-[#5BC0BE]">About</a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#0B132B] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[#5BC0BE] hover:text-[#0B132B] shadow-xs"
          >
            Get in Touch
          </a>
        </nav>
      </div>
    </header>
  );
}
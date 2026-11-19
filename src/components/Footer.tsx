import React from 'react';

export default function Footer() {
  return (
    <footer className="border-t border-[#1C2541]/10 bg-[#FFFFFF] py-8 text-center text-xs text-[#3A506B]">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p>© 2026 Alex Vance. All rights reserved.</p>
        <p className="flex items-center gap-2">
          <span>Built with Next.js 16, Tailwind CSS &amp;</span>
          <a
            href="https://reactbits.dev"
            target="_blank"
            rel="noreferrer"
            className="text-[#5BC0BE] hover:underline font-semibold"
          >
            React Bits (GhostFibers)
          </a>
        </p>
      </div>
    </footer>
  );
}

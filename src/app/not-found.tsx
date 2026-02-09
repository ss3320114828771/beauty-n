import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#020a05] flex items-center justify-center px-6 relative overflow-hidden">
      
      {/* --- Poly-colored Nature Glows --- */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-sky-600/10 rounded-full blur-[100px] animate-pulse delay-700"></div>

      <div className="relative z-10 text-center max-w-2xl">
        {/* Advanced 3D Error Icon */}
        <div className="mb-8 inline-flex items-center justify-center w-28 h-28 rounded-[2.5rem] bg-gradient-to-tr from-emerald-500 to-teal-400 shadow-[0_0_50px_rgba(16,185,129,0.2)] animate-bounce border border-white/20">
          <span className="text-white text-6xl font-black">?</span>
        </div>

        <h1 className="text-5xl md:text-8xl font-black text-white mb-4 tracking-tighter">
          PATH <span className="text-emerald-500 italic">LOST</span>
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl mb-12 font-light leading-relaxed">
          The natural trail you were following has been reclaimed by the wilderness. It seems this part of the ecosystem doesn't exist yet.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* 3D "Back to Basecamp" Button */}
          <Link
            href="/"
            className="w-full sm:w-auto px-12 py-5 bg-gradient-to-br from-emerald-600 to-emerald-400 text-white font-black uppercase tracking-widest rounded-2xl shadow-[0_9px_0_rgb(6,78,59)] hover:shadow-[0_5px_0_rgb(6,78,59)] hover:translate-y-[4px] active:translate-y-[9px] active:shadow-none transition-all duration-150 text-center"
          >
            Back to Basecamp
          </Link>

          {/* Transparent 3D Contact Button */}
          <Link
            href="/contact"
            className="w-full sm:w-auto px-12 py-5 bg-white/5 backdrop-blur-md border border-white/10 text-white font-black uppercase tracking-widest rounded-2xl shadow-[0_9px_0_rgb(15,23,42)] hover:shadow-[0_5px_0_rgb(15,23,42)] hover:translate-y-[4px] active:translate-y-[9px] active:shadow-none transition-all duration-150 text-center"
          >
            Report Trail
          </Link>
        </div>

        {/* Decorative Nature Grid Placeholder */}
        <div className="mt-20 opacity-20 grayscale flex justify-center gap-4">
            <div className="w-12 h-12 rounded-lg border border-white/20 rotate-12"></div>
            <div className="w-12 h-12 rounded-lg border border-white/20 -rotate-12"></div>
            <div className="w-12 h-12 rounded-lg border border-white/20 rotate-45"></div>
        </div>
      </div>
    </main>
  );
}
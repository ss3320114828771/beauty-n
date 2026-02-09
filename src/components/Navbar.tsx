'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-[100] bg-[#020a05]/80 backdrop-blur-2xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black tracking-tighter hover:scale-105 transition-transform">
          NATURA<span className="text-emerald-500">.</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center uppercase text-[11px] font-bold tracking-[0.2em]">
          <Link href="/" className="hover:text-emerald-400 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-emerald-400 transition-colors">The Power</Link>
          <Link href="/contact" className="hover:text-emerald-400 transition-colors">Directions</Link>
          <button className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-full text-white transition-all shadow-lg shadow-emerald-900/20">
            Explore
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-2xl p-2">
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#020a05] border-b border-white/10 p-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          <Link href="/" onClick={() => setIsOpen(false)} className="text-xl font-bold">Home</Link>
          <Link href="/about" onClick={() => setIsOpen(false)} className="text-xl font-bold">The Power</Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className="text-xl font-bold">Directions</Link>
        </div>
      )}
    </nav>
  );
}
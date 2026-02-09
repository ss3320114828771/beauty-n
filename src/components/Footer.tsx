import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const socialLinks = [
    { name: 'YT', url: 'https://youtube.com', color: 'hover:text-red-500', shadow: 'hover:shadow-[0_4px_0_#ef4444]' },
    { name: 'WA', url: 'https://wa.me', color: 'hover:text-emerald-500', shadow: 'hover:shadow-[0_4px_0_#10b981]' },
    { name: 'FB', url: 'https://facebook.com', color: 'hover:text-blue-500', shadow: 'hover:shadow-[0_4px_0_#3b82f6]' },
    { name: 'GH', url: 'https://github.com', color: 'hover:text-gray-300', shadow: 'hover:shadow-[0_4px_0_#d1d5db]' },
    { name: 'X', url: 'https://twitter.com', color: 'hover:text-sky-400', shadow: 'hover:shadow-[0_4px_0_#38bdf8]' },
  ];

  return (
    <footer className="relative bg-[#020a05] pt-20 pb-10 overflow-hidden border-t border-white/5">
      {/* Subtle Background Poly-glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-900/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16 text-center md:text-left">
          
          {/* Brand & Introduction */}
          <div className="space-y-4">
            <h2 className="text-2xl font-black tracking-tighter text-white">
              NATURA<span className="text-emerald-500">.</span>
            </h2>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              Exploring the raw power and stunning aesthetics of nature through advanced digital experiences.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-col items-center md:items-start space-y-3">
            <h3 className="text-white font-bold text-sm uppercase tracking-[0.2em] mb-2">Explore</h3>
            <Link href="/" className="text-gray-400 hover:text-emerald-400 transition-all text-sm">Home</Link>
            <Link href="/about" className="text-gray-400 hover:text-emerald-400 transition-all text-sm">The Power</Link>
            <Link href="/contact" className="text-gray-400 hover:text-emerald-400 transition-all text-sm">Directions</Link>
          </div>

          {/* Social Links with 3D Interaction */}
          <div className="space-y-6 md:text-right">
            <h3 className="text-white font-bold text-sm uppercase tracking-[0.2em]">Our Community</h3>
            <div className="flex justify-center md:justify-end gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`
                    w-12 h-12 flex items-center justify-center rounded-xl 
                    bg-white/5 border border-white/10 text-gray-400 font-black 
                    transition-all duration-300 ${social.color} ${social.shadow}
                    hover:-translate-y-1 active:translate-y-0
                  `}
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-[10px] uppercase tracking-widest">
            © 2026 Stunning Nature Project. Built with Next.js & Tailwind.
          </p>
          <div className="flex gap-8 text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            <span className="hover:text-emerald-500 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-emerald-500 cursor-pointer transition-colors">Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
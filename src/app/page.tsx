import React from 'react';
import AnimatedButtons from '@/components/AnimatedButtons';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#020a05] text-white pt-24 pb-20 relative overflow-hidden">
      
      {/* --- Advanced Poly-colored Background Motion --- */}
      {/* These blur blobs create the "Stunning" advanced aesthetic */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[120px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-[10%] right-[-5%] w-[400px] h-[400px] bg-sky-500/10 rounded-full blur-[100px] animate-pulse delay-700 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- Hero Section: Introduction to Nature's Power --- */}
        <section className="text-center py-16 md:py-32">
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter mb-6 leading-tight">
            THE POWER OF <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
              NATURAL DESIGN
            </span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 font-light">
            An exploration into the raw energy, resilience, and breathtaking aesthetics of the wilderness.
          </p>
          
          {/* Multicolored 3D Social Buttons */}
          <div className="mb-20">
            <AnimatedButtons />
          </div>
        </section>

        {/* --- Advanced 3D Featured Grid (n1, n2) --- */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {/* Main Feature: n1.jpeg */}
          <div className="relative group overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl h-[450px]">
            <img 
              src="/n1.jpeg" 
              alt="Nature's Power" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020a05] via-transparent to-transparent opacity-90"></div>
            <div className="absolute bottom-8 left-8">
              <h2 className="text-3xl font-bold mb-2 italic">Resilience</h2>
              <p className="text-emerald-400 text-sm font-bold uppercase tracking-widest">The Strength of the Wild</p>
            </div>
          </div>

          {/* Feature: n2.jpeg */}
          <div className="relative group overflow-hidden rounded-[2.5rem] border border-white/10 shadow-2xl h-[450px]">
            <img 
              src="/n2.jpeg" 
              alt="Beauty of Nature" 
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020a05] via-transparent to-transparent opacity-90"></div>
            <div className="absolute bottom-8 left-8">
              <h2 className="text-3xl font-bold mb-2 italic">Aesthetics</h2>
              <p className="text-sky-400 text-sm font-bold uppercase tracking-widest">Precision in Every Fractal</p>
            </div>
          </div>
        </section>

        {/* --- Mobile-Friendly Image Showcase (ne, n3, n4, n5) --- */}
        <section className="space-y-8">
          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-white/10"></div>
            <h3 className="text-sm font-black uppercase tracking-[0.4em] text-gray-500">The Gallery</h3>
            <div className="h-px flex-1 bg-white/10"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { src: '/n1.jpeg', title: 'Energy' },
              { src: '/n3.jpeg', title: 'Flow' },
              { src: '/n4.jpeg', title: 'Growth' },
              { src: '/n5.jpeg', title: 'Directions' }
            ].map((img, idx) => (
              <div key={idx} className="relative h-64 rounded-2xl overflow-hidden group border border-white/5">
                <img 
                  src={img.src} 
                  alt={img.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125 group-hover:rotate-3" 
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-300"></div>
                <div className="absolute bottom-3 left-3">
                  <span className="text-[10px] font-bold text-white bg-black/50 px-2 py-1 rounded backdrop-blur-md uppercase tracking-widest">
                    {img.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
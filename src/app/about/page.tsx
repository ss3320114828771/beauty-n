import React from 'react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#040d06] pt-24 pb-12 px-4 relative overflow-hidden">
      {/* Dynamic Nature Glows (Animated Background) */}
      <div className="absolute top-0 -left-20 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
            Nature's <span className="bg-gradient-to-r from-emerald-400 to-lime-300 bg-clip-text text-transparent">Invisible Power</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed italic">
            "Nature does not hurry, yet everything is accomplished." — Exploring the raw energy and stunning aesthetics of our world.
          </p>
        </div>

        {/* 3D Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-20">
          <div className="relative group">
            {/* 3D Image Card */}
            <div className="relative z-10 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl transition-transform duration-500 group-hover:-rotate-2">
              <img src="/n1.jpeg" alt="The Power of Nature" className="w-full h-[500px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040d06] via-transparent to-transparent"></div>
            </div>
            {/* Decorative background element */}
            <div className="absolute -inset-4 bg-emerald-500/20 blur-2xl rounded-[3rem] -z-10 group-hover:bg-emerald-500/30 transition-colors"></div>
          </div>

          <div className="space-y-8">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all duration-300">
              <h2 className="text-3xl font-bold text-emerald-400 mb-4">The Aesthetic Force</h2>
              <p className="text-gray-300 leading-relaxed">
                Nature is the ultimate artist. From the perfect geometry of a honeycomb to the vast, poly-colored hues of a sunset, beauty is nature's way of showing its complexity and balance.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all duration-300">
              <h2 className="text-3xl font-bold text-sky-400 mb-4">Structural Resilience</h2>
              <p className="text-gray-300 leading-relaxed">
                The power of nature lies in its ability to regenerate. It survives through harsh climates and geological shifts, proving that life is designed to persist against all odds.
              </p>
            </div>
          </div>
        </div>

        {/* Feature Grid: n2, ne, n3, n4 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { img: '/n2.jpeg', label: 'Ecosystems' },
            { img: '/ne.jpeg', label: 'Energy' },
            { img: '/n3.jpeg', label: 'Harmony' },
            { img: '/n4.jpeg', label: 'Growth' }
          ].map((item, index) => (
            <div key={index} className="relative h-64 md:h-80 rounded-2xl overflow-hidden group border border-white/5">
              <img src={item.img} alt={item.label} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125" />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-300"></div>
              <div className="absolute bottom-4 left-4">
                <span className="text-white font-bold text-sm tracking-widest uppercase bg-emerald-600/80 px-3 py-1 rounded-lg">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Explanatory Note */}
        <div className="mt-20 p-10 bg-gradient-to-br from-emerald-900/40 to-sky-900/40 border border-white/10 rounded-[3rem] text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Why Biodiversity Matters</h3>
          <p className="text-gray-300 max-w-4xl mx-auto">
            The beauty of nature is its diversity. Every organism plays a critical role in the "Power Cycle." When we protect nature, we are protecting the engine that sustains human life and economic stability.
          </p>
        </div>
      </div>
    </main>
  );
}
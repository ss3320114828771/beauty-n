import React from 'react';
import AnimatedButtons from '@/components/AnimatedButtons';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#040d06] pt-32 pb-16 px-6 relative overflow-hidden">
      {/* --- Nature-Themed Poly-colored Background Motion --- */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] animate-pulse pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-32 w-96 h-96 bg-teal-500/10 rounded-full blur-[120px] animate-pulse delay-1000 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-4 leading-tight">
            Connect <span className="bg-gradient-to-r from-emerald-400 to-sky-400 bg-clip-text text-transparent">With Nature</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-lg font-light">
            Have questions about our wilderness preservation or exhibitions? Reach out to our forest headquarters.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* --- Advanced 3D Contact Form --- */}
          <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-8 md:p-12 rounded-[3rem] shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-8">Send an Inquiry</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all shadow-inner"
                />
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all shadow-inner"
                />
              </div>
              <textarea 
                rows={5} 
                placeholder="Share your natural discovery..." 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none shadow-inner"
              ></textarea>
              
              {/* Submit Button with 3D Depth */}
              <button className="w-full py-5 bg-gradient-to-br from-emerald-600 to-teal-500 text-white font-black uppercase tracking-widest rounded-2xl shadow-[0_9px_0_rgb(6,78,59)] hover:shadow-[0_5px_0_rgb(6,78,59)] hover:translate-y-[4px] active:translate-y-[9px] active:shadow-none transition-all duration-150">
                Submit Inquiry
              </button>
            </form>
          </div>

          {/* --- Directions & Info Section --- */}
          <div className="flex flex-col gap-8">
            {/* Directions Map Visual using n5.jpeg */}
            <div className="relative group rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl h-80">
              <img 
                src="/n5.jpeg" 
                alt="Forest Directions Map" 
                className="w-full h-full object-cover transition-transform duration-[3000ms] group-hover:scale-125"
              />
              <div className="absolute inset-0 bg-emerald-950/40 group-hover:bg-emerald-950/10 transition-colors"></div>
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center animate-bounce mb-4 shadow-xl">
                  <span className="text-2xl">📍</span>
                </div>
                <h3 className="text-white font-black text-2xl drop-shadow-lg uppercase tracking-tighter">Wilderness HQ</h3>
                <p className="text-emerald-100 text-sm font-medium">Sector 9, Valley Trail Road</p>
              </div>
            </div>

            {/* Explanatory Info on Directions */}
            <div className="p-8 bg-emerald-900/20 border border-emerald-500/20 rounded-[2rem] backdrop-blur-sm">
              <h4 className="text-emerald-400 font-bold mb-2 uppercase tracking-widest text-xs">How to reach us</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                Our basecamp is accessible via the Green Valley Trail. Follow the <strong>North Fork</strong> entrance and stay on the path marked with emerald stones. We recommend arrival before dusk to experience the natural sunset aesthetics.
              </p>
            </div>

            {/* Quick Link Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 bg-white/5 border border-white/10 rounded-2xl text-center">
                <p className="text-gray-500 text-xs uppercase mb-1">Phone</p>
                <p className="text-white font-bold">+1-800-NATURA</p>
              </div>
              <div className="p-5 bg-white/5 border border-white/10 rounded-2xl text-center">
                <p className="text-gray-500 text-xs uppercase mb-1">Support</p>
                <p className="text-white font-bold">eco@trail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* --- Social Media Links Section --- */}
        <div className="mt-24 text-center">
          <h3 className="text-white font-black text-2xl mb-12 uppercase tracking-[0.3em]">
            Join Our Natural Network
          </h3>
          <AnimatedButtons />
        </div>
      </div>
    </main>
  );
}
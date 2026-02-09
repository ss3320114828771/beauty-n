import React from 'react';

interface SocialBtn {
  name: string;
  url: string;
  gradient: string;
  shadowColor: string;
  icon: string;
}

const socialData: SocialBtn[] = [
  { 
    name: 'YouTube', 
    url: 'https://youtube.com', 
    gradient: 'from-red-600 to-rose-500', 
    shadowColor: 'shadow-[0_9px_0_rgb(153,27,27)]',
    icon: '▶' 
  },
  { 
    name: 'WhatsApp', 
    url: 'https://wa.me', 
    gradient: 'from-emerald-600 to-green-500', 
    shadowColor: 'shadow-[0_9px_0_rgb(20,83,45)]',
    icon: '💬' 
  },
  { 
    name: 'Facebook', 
    url: 'https://facebook.com', 
    gradient: 'from-blue-700 to-sky-600', 
    shadowColor: 'shadow-[0_9px_0_rgb(30,58,138)]',
    icon: 'f' 
  },
  { 
    name: 'GitHub', 
    url: 'https://github.com', 
    gradient: 'from-slate-800 to-slate-700', 
    shadowColor: 'shadow-[0_9px_0_rgb(15,23,42)]',
    icon: 'git' 
  },
  { 
    name: 'Twitter', 
    url: 'https://twitter.com', 
    gradient: 'from-sky-500 to-cyan-400', 
    shadowColor: 'shadow-[0_9px_0_rgb(7,89,133)]',
    icon: '𝕏' 
  }
];

const AnimatedButtons: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-center items-center gap-6 p-4">
      {socialData.map((btn) => (
        <a
          key={btn.name}
          href={btn.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`
            relative group px-8 py-4 text-white font-black tracking-tighter
            bg-gradient-to-br ${btn.gradient}
            rounded-2xl transition-all duration-150 
            ${btn.shadowColor}
            hover:translate-y-[2px] hover:shadow-[0_6px_0_rgba(0,0,0,0.3)]
            active:translate-y-[9px] active:shadow-none
            flex items-center gap-3 min-w-[150px] justify-center
            md:text-lg uppercase
          `}
        >
          <span className="text-xl group-hover:scale-125 transition-transform">
            {btn.icon}
          </span>
          {btn.name}
        </a>
      ))}
    </div>
  );
};

export default AnimatedButtons;
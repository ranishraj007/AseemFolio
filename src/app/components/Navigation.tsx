import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function Navigation() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "artifacts", "connection"];
      const scrollY = window.scrollY;
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollY >= el.offsetTop - 300) {
          setActive(section);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop, behavior: "smooth" });
    }
  };

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="fixed top-6 left-12 right-12 z-50 flex justify-between items-center px-8 py-6 mix-blend-difference bg-white/5 backdrop-blur-[40px] border border-white/10 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)]"
    >
      {/* Logo: Top Left */}
      <button onClick={() => scrollTo('hero')} className="text-white font-thin tracking-[0.3em] uppercase text-sm flex items-center gap-4 hover:opacity-80 transition-opacity">
        <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_20px_rgba(0,255,255,1)]" />
        <span>Void</span>
      </button>

      {/* Nav: Top Right */}
      <div className="flex gap-8 text-xs uppercase tracking-[0.2em] text-white/70">
        <button 
          onClick={() => scrollTo('hero')}
          className={`transition-all duration-500 p-4 -m-4 flex items-center justify-center min-w-[48px] min-h-[48px] ${active === 'hero' ? 'text-cyan-400 font-medium scale-110 drop-shadow-[0_0_10px_rgba(0,255,255,0.5)]' : 'hover:text-white'}`}
        >
          Threshold
        </button>
        <button 
          onClick={() => scrollTo('artifacts')}
          className={`transition-all duration-500 p-4 -m-4 flex items-center justify-center min-w-[48px] min-h-[48px] ${active === 'artifacts' ? 'text-violet-400 font-medium scale-110 drop-shadow-[0_0_10px_rgba(138,43,226,0.5)]' : 'hover:text-white'}`}
        >
          Artifacts
        </button>
        <button 
          onClick={() => scrollTo('connection')}
          className={`transition-all duration-500 p-4 -m-4 flex items-center justify-center min-w-[48px] min-h-[48px] ${active === 'connection' ? 'text-amber-400 font-medium scale-110 drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]' : 'hover:text-white'}`}
        >
          Contact
        </button>
      </div>
    </motion.nav>
  );
}

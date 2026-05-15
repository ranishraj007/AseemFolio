import { motion, useScroll, useTransform } from "motion/react";
import { Mandala } from "./Geometry";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.8]);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center text-center px-4 overflow-hidden pt-20">
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <motion.div style={{ y, scale }} className="w-full h-full flex justify-center items-center">
          <Mandala size={800} className="opacity-10 text-cyan-400 mix-blend-screen" />
        </motion.div>
      </div>
      
      <motion.div
        style={{ opacity, y, scale }}
        initial={{ opacity: 0, filter: "blur(20px)" }}
        animate={{ opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <h1 className="text-white font-thin text-7xl md:text-[140px] tracking-[0.05em] mb-8 uppercase leading-[0.9] mix-blend-overlay drop-shadow-[0_0_40px_rgba(255,255,255,0.3)]">
          Digital <br /> Sanctuary
        </h1>
        <p className="text-white/60 font-light tracking-[0.3em] max-w-2xl text-xs md:text-sm leading-loose mb-16 uppercase">
          HARMONIZING CHAOTIC COLOR PALETTES WITH THE ABSOLUTE STILLNESS OF SPIRITUAL MINIMALISM. A MATHEMATICALLY PERFECT INTERFACE.
        </p>
        
        <motion.div 
          animate={{ height: ["0px", "96px", "0px"], opacity: [0, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="w-px bg-gradient-to-b from-cyan-400/0 via-cyan-400 to-cyan-400/0 mt-8 absolute -bottom-32" 
        />
      </motion.div>
    </section>
  );
}

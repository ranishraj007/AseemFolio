import { motion } from "motion/react";
import { Mandala, Vajra } from "./Geometry";
import { GlassContainer } from "./GlassContainer";
import { useEffect } from "react";

export function CaseStudy({ project, onClose }: { project: any, onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-3xl overflow-y-auto"
    >
      <div className="min-h-screen pt-32 px-4 md:px-12 pb-32 max-w-5xl mx-auto flex flex-col relative z-10 w-full">
        <button 
          onClick={onClose}
          className="text-cyan-400 font-mono text-xs uppercase tracking-[0.3em] hover:text-white transition-colors mb-24 self-start inline-flex items-center gap-4 hover:drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          Close Artifact
        </button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        >
          <Vajra size={60} className="mb-12 text-white/40 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]" />
          
          <h1 className="text-white font-thin text-5xl md:text-8xl uppercase tracking-[0.1em] leading-[0.9] mb-12 mix-blend-plus-lighter drop-shadow-[0_0_40px_rgba(255,255,255,0.3)]">
            {project.title}
          </h1>

          <div className="flex flex-wrap gap-4 mb-32">
            {project.badges.map((b: string) => (
              <span key={b} className="px-5 py-2 text-xs uppercase tracking-[0.3em] border border-white/20 rounded-full text-white/70 bg-white/5 backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                {b}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="relative">
          {/* Decorative background element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20 mix-blend-screen z-0">
            <motion.div
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
              <Mandala size={800} className="text-violet-500" />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 relative z-10">
            {/* Problem */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="md:col-span-12 lg:col-span-8"
            >
              <GlassContainer className="p-8 md:p-12 border border-white/10 hover:border-violet-500/30 transition-colors bg-black/60 backdrop-blur-2xl">
                <h3 className="text-violet-400 font-mono text-xs tracking-[0.4em] uppercase mb-6">The Void (Problem)</h3>
                <p className="text-white/80 font-light text-lg md:text-xl leading-relaxed">
                  {project.content.problem}
                </p>
              </GlassContainer>
            </motion.div>

            {/* Solution */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="md:col-span-12 lg:col-span-10 lg:col-start-3"
            >
              <GlassContainer className="p-8 md:p-12 border border-white/10 hover:border-cyan-400/30 transition-colors bg-black/60 backdrop-blur-2xl">
                <h3 className="text-cyan-400 font-mono text-xs tracking-[0.4em] uppercase mb-6">The Construct (Solution)</h3>
                <p className="text-white/80 font-light text-lg md:text-xl leading-relaxed">
                  {project.content.solution}
                </p>
              </GlassContainer>
            </motion.div>

            {/* Impact */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="md:col-span-12"
            >
              <GlassContainer className="p-8 md:p-16 border border-amber-500/20 shadow-[0_0_60px_-15px_rgba(255,215,0,0.15)] bg-gradient-to-b from-black/80 to-amber-900/10 backdrop-blur-3xl text-center flex flex-col items-center">
                <h3 className="text-amber-400 font-mono text-xs tracking-[0.4em] uppercase mb-8">The Resonance (Impact)</h3>
                <p className="text-white font-thin text-2xl md:text-4xl leading-snug tracking-wide max-w-3xl">
                  {project.content.impact}
                </p>
              </GlassContainer>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
import { GlassContainer } from "./GlassContainer";
import { GlowingNode } from "./GlowingNode";
import { Vajra, Mandala } from "./Geometry";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS } from "../data";
import { useState } from "react";
import { CaseStudy } from "./CaseStudy";

export function Artifacts() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const activeProject = PROJECTS.find(p => p.id === activeProjectId);
  return (
    <section id="artifacts" className="relative min-h-screen py-32 px-4 md:px-12 flex justify-center z-10">
      <div className="max-w-7xl w-full">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center mb-32"
        >
          <Vajra size={80} className="mb-8 drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]" />
          <h2 className="text-white font-thin text-5xl md:text-7xl tracking-[0.2em] uppercase text-center mix-blend-overlay">
            The Manifestations
          </h2>
          <div className="w-px h-24 bg-gradient-to-b from-white/30 to-transparent mt-12" />
        </motion.div>

        {/* 2-column staggered grid (Law of Proximity) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-[120px]">
          {PROJECTS.map((project, idx) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 100, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.2, delay: idx * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col ${idx % 2 === 1 ? 'md:mt-48' : ''}`}
            >
              <div onClick={() => setActiveProjectId(project.id)} className="block w-full h-full cursor-pointer">
                <GlassContainer className="relative overflow-hidden aspect-[4/5] flex flex-col justify-between group cursor-pointer border border-white/5 hover:border-white/20 transition-all duration-700 hover:shadow-[0_0_80px_-20px_rgba(0,255,255,0.3)]">
                  {/* Immersive Dark Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/80 to-black/40 z-0" />
                  
                  {/* Hover Wireframe Reveal */}
                  <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-all duration-1000 flex justify-center items-center pointer-events-none bg-black/60 backdrop-blur-md">
                    <motion.div
                      animate={{ rotate: 360, scale: [1, 1.1, 1] }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      className="absolute"
                    >
                      <Mandala size={600} className="text-cyan-500/20" />
                    </motion.div>
                    <div className="absolute top-1/4 left-1/4">
                      <GlowingNode label="ANCHOR_A" description="" x={project.coords[0]} y={project.coords[1]} delay={0} />
                    </div>
                    <div className="absolute bottom-1/4 right-1/4">
                      <GlowingNode label="ANCHOR_B" description="" x={project.coords[1]} y={project.coords[0]} delay={0.2} />
                    </div>
                  </div>

                  <div className="relative z-10 flex justify-between items-start p-2">
                    <div className="flex flex-wrap gap-3">
                      {project.badges.map(badge => (
                        <span key={badge} className="px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] border border-white/10 rounded-full text-white/60 bg-white/5 backdrop-blur-xl group-hover:border-cyan-500/30 group-hover:text-cyan-300 transition-colors duration-500">
                          {badge}
                        </span>
                      ))}
                    </div>
                    <span className="text-white/30 font-mono text-xs tracking-widest group-hover:text-cyan-400 group-hover:opacity-100 transition-colors duration-500">
                      N_{idx + 1}
                    </span>
                  </div>

                  <div className="relative z-10 mt-auto pt-12">
                    <h3 className="text-white font-thin text-3xl lg:text-4xl mb-6 tracking-widest uppercase leading-tight group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-all duration-500">
                      {project.title}
                    </h3>
                    <p className="text-white/40 font-light text-sm leading-loose tracking-wide group-hover:text-white/80 transition-colors duration-500">
                      {project.description}
                    </p>
                  </div>
                </GlassContainer>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <CaseStudy 
            key="case-study-modal" 
            project={activeProject} 
            onClose={() => setActiveProjectId(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
}

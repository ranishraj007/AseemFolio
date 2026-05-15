import { useState } from "react";
import { MagneticButton } from "./MagneticButton";
import { Mandala } from "./Geometry";
import { motion, AnimatePresence } from "motion/react";

const FORM_STAGES = [
  { id: 'name', label: "IDENTIFICATION", placeholder: "Enter your designation", type: "text" },
  { id: 'email', label: "FREQUENCY", placeholder: "Enter your comm link (email)", type: "email" },
  { id: 'message', label: "INTENT", placeholder: "State your purpose", type: "text" }
];

export function Connection() {
  const [stage, setStage] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const isComplete = stage >= FORM_STAGES.length;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (stage < FORM_STAGES.length) {
      setStage(s => s + 1);
    }
  };

  return (
    <section id="connection" className="relative min-h-[100vh] flex flex-col justify-center items-center overflow-hidden z-10 w-full px-4 mt-32">
      {/* Large Colorful Fractal Mandala Background */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <motion.div
          animate={{ rotate: -360, scale: [1, 1.2, 1] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="w-[100vw] h-[100vw] max-w-[1200px] max-h-[1200px] absolute mix-blend-screen opacity-40 blur-[40px]"
          style={{
            background: "conic-gradient(from 0deg, #8A2BE2, #00FFFF, #FFD700, #8A2BE2)",
            maskImage: "radial-gradient(circle, black 10%, transparent 60%)",
            WebkitMaskImage: "radial-gradient(circle, black 10%, transparent 60%)"
          }}
        />
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
          className="absolute"
        >
          <Mandala size={1000} className="text-white opacity-10" />
        </motion.div>
      </div>

      <div className="text-center z-10 w-full max-w-xl flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-white font-thin text-6xl md:text-[100px] tracking-[0.2em] mb-24 uppercase mix-blend-plus-lighter drop-shadow-[0_0_30px_rgba(255,255,255,0.4)]"
        >
          Initiate
        </motion.h2>

        <div className="w-full relative min-h-[200px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {!isComplete ? (
              <motion.form 
                key={`form-stage-${stage}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleNext}
                className="w-full flex flex-col items-center"
              >
                <label className="text-cyan-400 font-mono text-xs tracking-[0.3em] uppercase mb-8">
                  {FORM_STAGES[stage].label}
                </label>
                
                <input
                  autoFocus
                  type={FORM_STAGES[stage].type}
                  placeholder={FORM_STAGES[stage].placeholder}
                  value={formData[FORM_STAGES[stage].id as keyof typeof formData]}
                  onChange={e => setFormData({ ...formData, [FORM_STAGES[stage].id]: e.target.value })}
                  className="w-full bg-transparent border-b-2 border-white/20 text-center text-white font-light text-2xl pb-4 outline-none focus:border-cyan-400 transition-colors placeholder:text-white/20 h-16 shadow-[0_10px_40px_-10px_rgba(0,255,255,0)] focus:shadow-[0_10px_40px_-10px_rgba(0,255,255,0.4)]"
                  required
                />
                
                <div className="mt-16">
                  <MagneticButton 
                    primary 
                    type="submit" 
                  >
                    <div className="w-32 h-32 md:w-48 md:h-48 flex items-center justify-center rounded-full bg-gradient-to-tr from-violet-600 via-cyan-400 to-amber-500 text-white font-thin tracking-[0.2em] text-sm hover:scale-105 transition-transform shadow-[0_0_40px_rgba(0,255,255,0.4)]">
                      {stage === FORM_STAGES.length - 1 ? "Transmit" : "Proceed"}
                    </div>
                  </MagneticButton>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-24 h-24 rounded-full border border-cyan-400 flex justify-center items-center mb-8 shadow-[0_0_40px_rgba(0,255,255,0.3)]">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                </div>
                <h3 className="text-white font-thin text-2xl tracking-[0.2em] uppercase mb-4">
                  Transmission Sent
                </h3>
                <p className="text-white/50 font-light tracking-widest text-sm">
                  THE ARCHITECT WILL RESPOND SHORTLY.
                </p>
                <button 
                  onClick={() => { setStage(0); setFormData({name:'', email:'', message:''}); }}
                  className="mt-12 text-xs font-mono text-white/40 hover:text-white tracking-[0.2em] transition-colors p-4"
                >
                  [ RESET CONNECTION ]
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

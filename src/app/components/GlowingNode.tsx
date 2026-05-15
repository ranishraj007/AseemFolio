import { motion } from "motion/react";

interface GlowingNodeProps {
  label: string;
  description: string;
  x: number;
  y: number;
  delay?: number;
}

export function GlowingNode({ label, description, x, y, delay = 0 }: GlowingNodeProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.8 }}
      className="flex items-start gap-6 group"
    >
      <div className="flex flex-col items-center mt-1">
        <motion.div
          animate={{
            boxShadow: [
              "0 0 0px 0px rgba(0, 255, 255, 0)",
              "0 0 15px 2px rgba(0, 255, 255, 0.6)",
              "0 0 0px 0px rgba(0, 255, 255, 0)"
            ]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: delay
          }}
          className="w-3 h-3 rounded-full bg-cyan-400 border border-cyan-200"
        />
        <div className="h-full w-px bg-white/20 mt-2 min-h-[40px] group-last:hidden" />
      </div>
      <div className="pb-8">
        <div className="flex items-center gap-3 mb-1">
          <h4 className="text-white text-lg font-light tracking-wide uppercase">{label}</h4>
          <span className="text-cyan-400/60 text-xs font-mono tracking-widest">
            [{x.toFixed(2)}, {y.toFixed(2)}]
          </span>
        </div>
        <p className="text-white/60 text-sm font-light leading-relaxed max-w-md">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

import { ReactNode } from "react";
import { motion } from "motion/react";

interface GlassContainerProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function GlassContainer({ children, className = "", delay = 0 }: GlassContainerProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={`bg-white/[0.03] backdrop-blur-[40px] border border-white/10 rounded-2xl p-8 md:p-12 ${className}`}
    >
      {children}
    </motion.div>
  );
}

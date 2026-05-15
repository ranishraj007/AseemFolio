import { useRef, useState, ReactNode } from "react";
import { motion, useAnimation } from "motion/react";

interface MagneticButtonProps {
  children: ReactNode;
  onClick?: () => void;
  primary?: boolean;
  type?: "button" | "submit" | "reset";
}

export function MagneticButton({ children, onClick, primary = false, type = "button" }: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const controls = useAnimation();

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.3; // 30% pull
    const y = (clientY - (top + height / 2)) * 0.3;
    
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  // If the children is a custom shaped div (like the circular node), we don't need the default pill styling.
  // We can just wrap it. But let's keep the base magnetic behavior.
  
  return (
    <motion.button
      type={type}
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative ${
        typeof children === 'string' 
          ? `px-12 py-5 rounded-full overflow-hidden text-sm uppercase tracking-[0.2em] transition-colors duration-300 ${primary ? "bg-white text-black font-semibold hover:bg-white/90" : "bg-transparent text-white border border-white/20 hover:bg-white/10 font-light"}` 
          : ""
      }`}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}

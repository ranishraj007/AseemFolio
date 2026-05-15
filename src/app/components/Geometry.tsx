import { motion } from "motion/react";

export function Mandala({ className = "", size = 200 }: { className?: string; size?: number }) {
  return (
    <motion.div 
      className={`pointer-events-none opacity-20 flex justify-center items-center ${className}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="stroke-white stroke-[0.5]"
      >
        <circle cx="100" cy="100" r="90" />
        <circle cx="100" cy="100" r="70" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="50" />
        <path d="M100 10 L100 190 M10 100 L190 100" />
        <path d="M36 36 L164 164 M36 164 L164 36" />
        <polygon points="100,20 180,100 100,180 20,100" />
        <polygon points="100,40 160,100 100,160 40,100" />
        {/* Intricate petals */}
        {[0, 45, 90, 135].map((rotation) => (
          <g key={rotation} transform={`rotate(${rotation} 100 100)`}>
            <ellipse cx="100" cy="100" rx="90" ry="15" />
          </g>
        ))}
      </svg>
    </motion.div>
  );
}

export function Vajra({ className = "", size = 100 }: { className?: string; size?: number }) {
  return (
    <div className={`pointer-events-none opacity-30 ${className}`}>
      <svg
        width={size}
        height={size * 2}
        viewBox="0 0 100 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="stroke-white stroke-[0.5]"
      >
        <path d="M50 0 L50 200" />
        <circle cx="50" cy="100" r="20" />
        <circle cx="50" cy="100" r="10" />
        {/* Top prongs */}
        <path d="M50 80 Q20 50 50 10" />
        <path d="M50 80 Q80 50 50 10" />
        {/* Bottom prongs */}
        <path d="M50 120 Q20 150 50 190" />
        <path d="M50 120 Q80 150 50 190" />
        <path d="M30 100 L70 100" />
        <path d="M40 90 L60 110 M40 110 L60 90" />
      </svg>
    </div>
  );
}

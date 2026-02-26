import { motion } from "framer-motion";

interface AnimatedExhaustProps {
  isOn: boolean;
}

export function AnimatedExhaust({ isOn }: AnimatedExhaustProps) {
  return (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      {/* Frame */}
      <rect x="6" y="6" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="1.5" opacity={isOn ? 0.8 : 0.3} />
      {/* Fan blades */}
      <motion.g
        animate={isOn ? { rotate: 360 } : { rotate: 0 }}
        transition={isOn ? { repeat: Infinity, duration: 1.2, ease: "linear" } : { duration: 0.5 }}
        style={{ transformOrigin: "20px 20px" }}
      >
        {[0, 120, 240].map((angle) => (
          <path
            key={angle}
            d="M20 17 C20 12, 14 9, 13 14 C12 17, 17 18, 20 17Z"
            fill="currentColor"
            opacity={isOn ? 0.8 : 0.3}
            transform={`rotate(${angle} 20 20)`}
          />
        ))}
        <circle cx="20" cy="20" r="2.5" fill="currentColor" opacity={isOn ? 1 : 0.4} />
      </motion.g>
    </svg>
  );
}

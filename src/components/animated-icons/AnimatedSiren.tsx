import { motion } from "framer-motion";

interface AnimatedSirenProps {
  isActive: boolean;
  intensity?: number; // 0-100
}

export function AnimatedSiren({ isActive, intensity = 100 }: AnimatedSirenProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Intense pulsing glow when active */}
      {isActive && (
        <>
          <motion.div
            className="absolute inset-0 rounded-full bg-red-600"
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.8, 1],
            }}
            transition={{ repeat: Infinity, duration: 0.5 }}
            style={{ filter: "blur(10px)" }}
          />
          <motion.div
            className="absolute inset-0 rounded-full bg-red-500"
            animate={{
              opacity: [0.2, 0.5, 0.2],
              scale: [1.2, 2, 1.2],
            }}
            transition={{ repeat: Infinity, duration: 0.6 }}
            style={{ filter: "blur(15px)" }}
          />
        </>
      )}

      <svg viewBox="0 0 40 40" className="w-full h-full relative z-10">
        {/* Speaker cone */}
        <motion.path
          d="M 14 16 L 14 24 L 18 24 L 24 28 L 24 12 L 18 16 Z"
          fill="currentColor"
          opacity={isActive ? 0.95 : 0.4}
          animate={{
            opacity: isActive ? [0.8, 1, 0.8] : 0.4,
          }}
          transition={{ repeat: Infinity, duration: 0.5 }}
        />

        {/* Sound waves */}
        {isActive &&
          Array.from({ length: 3 }).map((_, i) => (
            <motion.circle
              key={`wave-${i}`}
              cx="20"
              cy="20"
              r={12 + i * 4}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              opacity={0.6}
              animate={{
                r: [12 + i * 4, 22 + i * 4],
                opacity: [0.8, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 0.4,
                delay: i * 0.1,
              }}
            />
          ))}

        {/* Light strobe */}
        {isActive && (
          <>
            <motion.circle
              cx="28"
              cy="14"
              r="2"
              fill="currentColor"
              animate={{
                opacity: [0, 1, 0],
                r: [2, 3, 2],
              }}
              transition={{
                repeat: Infinity,
                duration: 0.4,
              }}
            />
            <circle cx="28" cy="14" r="2" fill="currentColor" opacity={0.3} />
          </>
        )}

        {/* Base */}
        <rect x="12" y="26" width="16" height="2" rx="1" fill="currentColor" opacity={0.6} />
      </svg>
    </div>
  );
}

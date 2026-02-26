import { motion } from "framer-motion";

interface AnimatedFireProps {
  detected: boolean;
  level?: number; // 0-100
}

export function AnimatedFire({ detected, level = 0 }: AnimatedFireProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Critical glow when fire detected */}
      {detected && level > 30 && (
        <>
          <motion.div
            className="absolute inset-0 rounded-full bg-red-600"
            animate={{
              opacity: [0.25, 0.5, 0.25],
              scale: [1.2, 1.6, 1.2],
            }}
            transition={{ repeat: Infinity, duration: 1 }}
            style={{ filter: "blur(12px)" }}
          />
          <motion.div
            className="absolute inset-0 rounded-full bg-orange-500"
            animate={{
              opacity: [0.15, 0.3, 0.15],
              scale: [1.4, 1.8, 1.4],
            }}
            transition={{ repeat: Infinity, duration: 1.3 }}
            style={{ filter: "blur(15px)" }}
          />
        </>
      )}

      <svg viewBox="0 0 40 40" className="w-full h-full relative z-10">
        {/* Detector body */}
        <rect x="8" y="6" width="24" height="28" rx="3" fill="currentColor" opacity={detected ? 0.85 : 0.4} />

        {/* Lens */}
        <circle cx="20" cy="12" r="5" fill="currentColor" opacity={detected ? 0.95 : 0.5} />

        {/* Lens highlight */}
        <motion.circle
          cx="20"
          cy="12"
          r="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
          animate={{
            opacity: detected ? [0.3, 0.7, 0.3] : 0.2,
            r: detected ? [3, 4, 3] : 3,
          }}
          transition={{ repeat: Infinity, duration: 1.2 }}
        />

        {/* Fire flames when detected */}
        {detected &&
          Array.from({ length: 3 }).map((_, i) => {
            const xPos = 12 + i * 8;
            return (
              <motion.path
                key={i}
                d={`M${xPos} 24 Q${xPos - 1.5} 20 ${xPos} 16 Q${xPos + 1.5} 20 ${xPos} 24`}
                fill="currentColor"
                opacity={level / 100}
                animate={{
                  d: [
                    `M${xPos} 24 Q${xPos - 1.5} 20 ${xPos} 16 Q${xPos + 1.5} 20 ${xPos} 24`,
                    `M${xPos} 26 Q${xPos - 2} 18 ${xPos} 12 Q${xPos + 2} 18 ${xPos} 26`,
                    `M${xPos} 24 Q${xPos - 1.5} 20 ${xPos} 16 Q${xPos + 1.5} 20 ${xPos} 24`,
                  ],
                  opacity: [level / 100, (level + 30) / 100, level / 100],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 0.8,
                  delay: i * 0.1,
                }}
              />
            );
          })}

        {/* Warning indicator LED */}
        {detected && (
          <motion.circle
            cx="20"
            cy="32"
            r="1.5"
            fill="currentColor"
            animate={{
              opacity: [0.5, 1, 0.5],
              r: [1.5, 2, 1.5],
            }}
            transition={{
              repeat: Infinity,
              duration: 0.6,
            }}
          />
        )}

        {/* Status bar */}
        <rect x="10" y="28" width="20" height="2" rx="1" fill="currentColor" opacity={0.3} />
        {detected && (
          <motion.rect
            x="10"
            y="28"
            width={(level / 100) * 20}
            height="2"
            rx="1"
            fill="currentColor"
            animate={{
              width: [(level / 100) * 20 - 2, (level / 100) * 20, (level / 100) * 20 - 2],
            }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        )}
      </svg>
    </div>
  );
}

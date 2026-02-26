import { motion } from "framer-motion";

interface AnimatedSmokeProps {
  detected: boolean;
  level?: number; // 0-100
}

export function AnimatedSmoke({ detected, level = 0 }: AnimatedSmokeProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Alert glow when smoke detected */}
      {detected && level > 30 && (
        <motion.div
          className="absolute inset-0 rounded-full bg-orange-500"
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale: [1.2, 1.5, 1.2],
          }}
          transition={{ repeat: Infinity, duration: 1.2 }}
          style={{ filter: "blur(10px)" }}
        />
      )}

      <svg viewBox="0 0 40 40" className="w-full h-full relative z-10">
        {/* Detector body */}
        <circle cx="20" cy="18" r="8" fill="currentColor" opacity={detected ? 0.85 : 0.4} />

        {/* Center dot */}
        <motion.circle
          cx="20"
          cy="18"
          r="3"
          fill="currentColor"
          animate={{
            opacity: detected ? [0.5, 1, 0.5] : 0.3,
            r: detected ? [3, 4, 3] : 3,
          }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />

        {/* Smoke particles */}
        {detected &&
          Array.from({ length: 5 }).map((_, i) => {
            const angle = (i / 5) * Math.PI * 2;
            const startX = 20 + Math.cos(angle) * 8;
            const startY = 18 + Math.sin(angle) * 8;
            const endX = 20 + Math.cos(angle) * 12;
            const endY = 18 + Math.sin(angle) * 12;

            return (
              <motion.circle
                key={i}
                cx={startX}
                cy={startY}
                r="1.5"
                fill="currentColor"
                opacity={level / 100}
                animate={{
                  cx: [startX, endX],
                  cy: [startY, endY],
                  r: [1.5, 0.5],
                  opacity: [level / 100, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2 + i * 0.2,
                  ease: "easeOut",
                }}
              />
            );
          })}

        {/* Warning rings */}
        {detected && level > 50 && (
          <>
            {[1, 2].map((ring) => (
              <motion.circle
                key={`ring-${ring}`}
                cx="20"
                cy="18"
                r={8 + ring * 3}
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
                opacity={level / 100}
                animate={{
                  r: [8 + ring * 3, 14 + ring * 3],
                  opacity: [level / 100, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  delay: ring * 0.2,
                }}
              />
            ))}
          </>
        )}

        {/* Mounting bracket */}
        <circle cx="20" cy="28" r="1.5" fill="currentColor" opacity={0.6} />
        <line x1="20" y1="26" x2="20" y2="28" stroke="currentColor" strokeWidth="0.5" opacity={0.5} />
      </svg>
    </div>
  );
}

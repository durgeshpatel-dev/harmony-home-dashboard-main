import { motion } from "framer-motion";

interface AnimatedFanProps {
  isOn: boolean;
  speed?: number; // 0-5
}

export function AnimatedFan({ isOn, speed = 3 }: AnimatedFanProps) {
  const duration = isOn && speed > 0 ? 1.5 / speed : 0; // Faster base speed for more responsive feel
  const speedIntensity = speed / 5; // Normalize 0-5 to 0-1

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center">
      {/* Speed glow effect - stronger with higher speed */}
      {isOn && speed > 0 && (
        <>
          <motion.div
            className="absolute inset-0 rounded-full bg-blue-500"
            animate={{
              opacity: [0.15 + speedIntensity * 0.25, 0.3 + speedIntensity * 0.35, 0.15 + speedIntensity * 0.25],
              scale: [1.2 + speedIntensity * 0.5, 1.5 + speedIntensity * 0.7, 1.2 + speedIntensity * 0.5],
            }}
            transition={{ duration: 0.4 + (1 - speedIntensity) * 0.3, repeat: Infinity }}
            style={{ filter: "blur(10px)" }}
          />
          <motion.div
            className="absolute inset-0 rounded-full bg-blue-400"
            animate={{
              opacity: [0.08 + speedIntensity * 0.12, 0.15 + speedIntensity * 0.2, 0.08 + speedIntensity * 0.12],
            }}
            transition={{ duration: 0.5 + (1 - speedIntensity) * 0.5, repeat: Infinity }}
            style={{ filter: "blur(15px)" }}
          />
        </>
      )}

      <motion.svg
        key={`fan-${isOn}-${speed}`}
        viewBox="0 0 40 40"
        className="w-full h-full relative z-10"
        animate={isOn ? { rotate: 360 } : { rotate: 0 }}
        transition={
          isOn && speed > 0
            ? { repeat: Infinity, duration, ease: "linear" }
            : { duration: 0.5 }
        }
      >
        {/* Center hub with pulsing effect based on speed */}
        <motion.circle
          cx="20"
          cy="20"
          r="3"
          fill="currentColor"
          animate={
            isOn
              ? {
                  opacity: [0.7, 1, 0.7],
                  r: [3, 3.5 + speedIntensity * 0.5, 3],
                }
              : { opacity: 0.4 }
          }
          transition={{
            repeat: Infinity,
            duration: 1 + (1 - speedIntensity) * 0.5,
          }}
        />

        {/* Blades with speed-based effects */}
        {[0, 90, 180, 270].map((angle) => (
          <motion.g key={angle} transform={`rotate(${angle} 20 20)`}>
            <motion.path
              d="M20 17 C20 10, 12 6, 10 12 C8 16, 16 18, 20 17Z"
              fill="currentColor"
              opacity={isOn ? 0.95 : 0.3}
              animate={
                isOn
                  ? {
                      opacity: [0.7 + speedIntensity * 0.25, 1, 0.7 + speedIntensity * 0.25],
                    }
                  : {}
              }
              transition={{
                repeat: Infinity,
                duration: 1.5 - speedIntensity * 0.5,
                delay: angle / 360,
              }}
            />
            {/* Blade highlight - brighter at higher speeds */}
            {isOn && (
              <motion.ellipse
                cx="15"
                cy="12"
                rx={3 + speedIntensity * 2}
                ry={2 + speedIntensity * 1}
                fill="white"
                opacity={0.3 + speedIntensity * 0.3}
                animate={{
                  opacity: [0.2 + speedIntensity * 0.2, 0.6 + speedIntensity * 0.2, 0.2 + speedIntensity * 0.2],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1 + (1 - speedIntensity) * 0.5,
                  delay: angle / 360,
                }}
              />
            )}
          </motion.g>
        ))}
      </motion.svg>

      {/* Speed level indicators at the bottom */}
      <motion.div className="absolute bottom-1.5 flex gap-1 justify-center">
        {[1, 2, 3, 4, 5].map((level) => (
          <motion.div
            key={level}
            className="w-1.5 h-1.5 rounded-full transition-all"
            animate={{
              backgroundColor:
                speed >= level
                  ? "#3b82f6"
                  : "rgba(107, 114, 128, 0.4)",
              scale: speed >= level ? 1.2 : 0.8,
              opacity: speed >= level ? 1 : 0.4,
            }}
            transition={{ duration: 0.2 }}
          />
        ))}
      </motion.div>
    </div>
  );
}

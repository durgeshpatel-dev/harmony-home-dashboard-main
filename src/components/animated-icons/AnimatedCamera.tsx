import { motion } from "framer-motion";

interface AnimatedCameraProps {
  isRecording: boolean;
  isOnline?: boolean;
}

export function AnimatedCamera({ isRecording, isOnline = true }: AnimatedCameraProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Recording glow */}
      {isRecording && (
        <motion.div
          className="absolute inset-0 rounded-full bg-cyan-500"
          animate={{
            opacity: [0.2, 0.4, 0.2],
            scale:[1.2, 1.5, 1.2],
          }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ filter: "blur(8px)" }}
        />
      )}

      <svg viewBox="0 0 40 40" className="w-full h-full relative z-10">
        {/* Camera body */}
        <rect x="6" y="12" width="28" height="16" rx="2" fill="currentColor" opacity={isOnline ? 0.7 : 0.3} />

        {/* Lens assembly */}
        <circle cx="20" cy="20" r="6" fill="currentColor" opacity={isOnline ? 0.85 : 0.35} />

        {/* Lens glass */}
        <motion.circle
          cx="20"
          cy="20"
          r="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
          animate={{
            opacity: isRecording ? [0.4, 0.8, 0.4] : 0.5,
          }}
          transition={{ repeat: Infinity, duration: 1 }}
        />

        {/* Iris/focus animation */}
        {isRecording && (
          <>
            {[1, 2, 3].map((i) => (
              <motion.circle
                key={`iris-${i}`}
                cx="20"
                cy="20"
                r={4 - i * 0.8}
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                opacity={0.6}
                animate={{
                  r: [4 - i * 0.8, 3.5 - i * 0.8, 4 - i * 0.8],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  delay: i * 0.15,
                }}
              />
            ))}
          </>
        )}

        {/* Flash/indicator light */}
        <motion.circle
          cx="11"
          cy="15"
          r="1"
          fill="currentColor"
          opacity={isRecording ? 1 : 0.4}
          animate={{
            opacity: isRecording ? [0.5, 1, 0.5] : 0.4,
            r: isRecording ? [1, 1.5, 1] : 1,
          }}
          transition={{
            repeat: Infinity,
            duration: 0.8,
          }}
        />

        {/* Recording indicator dot */}
        {isRecording && (
          <motion.circle
            cx="29"
            cy="15"
            r="1.5"
            fill="currentColor"
            animate={{
              r: [1.5, 2, 1.5],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              repeat: Infinity,
              duration: 0.6,
            }}
          />
        )}

        {/* Status bar at bottom */}
        <line x1="8" y1="30" x2="32" y2="30" stroke="currentColor" strokeWidth="1" opacity={isOnline ? 0.6 : 0.2} />
        
        {isOnline ? (
          <motion.line
            x1="8"
            y1="30"
            x2="32"
            y2="30"
            stroke="currentColor"
            strokeWidth="1.5"
            animate={{
              opacity: isRecording ? [0.5, 1, 0.5] : 0.6,
              strokeWidth: isRecording ? [1.5, 2.5, 1.5] : 1.5,
            }}
            transition={{
              repeat: Infinity,
              duration: 1,
            }}
          />
        ) : (
          <line x1="8" y1="30" x2="32" y2="30" stroke="currentColor" strokeWidth="1" opacity={0.2} />
        )}
      </svg>
    </div>
  );
}

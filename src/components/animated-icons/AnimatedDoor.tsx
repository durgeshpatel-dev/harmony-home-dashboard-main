import { motion } from "framer-motion";

interface AnimatedDoorProps {
  isOpen: boolean;
  openPercent?: number; // 0-100
}

export function AnimatedDoor({ isOpen, openPercent = 0 }: AnimatedDoorProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Alert glow when door is open */}
      {isOpen && openPercent > 20 && (
        <motion.div
          className="absolute inset-0 rounded-full bg-red-500"
          animate={{
            opacity: [0.1, 0.3, 0.1],
            scale: [1.2, 1.4, 1.2],
          }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ filter: "blur(8px)" }}
        />
      )}

      <svg viewBox="0 0 40 40" className="w-full h-full relative z-10">
        {/* Door frame */}
        <rect x="6" y="8" width="28" height="24" rx="2" fill="currentColor" opacity={0.3} />

        {/* Door panel */}
        <motion.g
          animate={{
            x: isOpen ? (openPercent / 100) * 15 : 0,
          }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <motion.rect
            x="8"
            y="10"
            width="24"
            height="20"
            rx="1"
            fill="currentColor"
            opacity={isOpen ? 0.9 : 0.6}
            animate={{
              opacity: isOpen ? [0.7, 0.9, 0.7] : 0.6,
            }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          {/* Door handle */}
          <circle cx="28" cy="20" r="1.5" fill="currentColor" opacity={0.5} />
        </motion.g>

        {/* Door frame outline */}
        <rect x="6" y="8" width="28" height="24" rx="2" fill="none" stroke="currentColor" strokeWidth="0.5" opacity={0.5} />

        {/* Lock icon */}
        {!isOpen && (
          <motion.g
            animate={{
              opacity: [0.5, 0.8, 0.5],
            }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <rect x="14" y="12" width="6" height="5" rx="0.5" fill="none" stroke="currentColor" strokeWidth="0.75" />
            <circle cx="17" cy="16" r="1" fill="currentColor" />
          </motion.g>
        )}

        {/* Open indicator */}
        {isOpen && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.line
                key={i}
                x1={22 + i * 2}
                y1="20"
                x2={28 + i * 2}
                y2="20"
                stroke="currentColor"
                strokeWidth="0.75"
                opacity={0.6}
                animate={{
                  opacity: [0.3, 0.8, 0.3],
                  x1: [22 + i * 2, 24 + i * 2],
                  x2: [28 + i * 2, 30 + i * 2],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1,
                  delay: i * 0.15,
                }}
              />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}

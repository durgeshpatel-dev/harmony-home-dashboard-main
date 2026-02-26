import { motion } from "framer-motion";

interface AnimatedCurtainProps {
  isOn: boolean;
  openPercent?: number; // 0-100
}

export function AnimatedCurtain({ isOn, openPercent = 50 }: AnimatedCurtainProps) {
  const gap = isOn ? (openPercent / 100) * 16 : 0;
  const folds = isOn ? Math.floor((openPercent / 100) * 4) + 2 : 1;

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow effect when opening */}
      {isOn && openPercent > 30 && (
        <motion.div
          className="absolute inset-0 rounded-full bg-amber-500"
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ filter: "blur(10px)" }}
        />
      )}

      <svg viewBox="0 0 40 40" className="w-full h-full relative z-10">
        {/* Rod/Rail */}
        <motion.line
          x1="4"
          y1="6"
          x2="36"
          y2="6"
          stroke="currentColor"
          strokeWidth="2"
          opacity={0.8}
        />
        <circle cx="4" cy="6" r="1.5" fill="currentColor" opacity={0.9} />
        <circle cx="36" cy="6" r="1.5" fill="currentColor" opacity={0.9} />

        {/* Left Curtain with folds */}
        <motion.g animate={{ x: -gap / 2 }} transition={{ duration: 0.7, ease: "easeInOut" }}>
          {/* Main curtain panel */}
          <motion.path
            d="M 4 8 Q 6 15 4 22 L 15 30 Q 17 28 15 22 Q 14 15 15 8 Z"
            fill="currentColor"
            opacity={isOn ? 0.85 : 0.35}
            animate={{ opacity: isOn ? [0.75, 0.9, 0.75] : 0.35 }}
            transition={{ repeat: Infinity, duration: 3 }}
          />

          {/* Fold details */}
          {Array.from({ length: folds }).map((_, i) => {
            const y = 12 + i * 5;
            return (
              <motion.path
                key={`l-fold-${i}`}
                d={`M ${6 + i * 0.5} ${y} Q ${8 + i} ${y + 2} ${6 + i * 0.5} ${y + 4}`}
                stroke="currentColor"
                strokeWidth="0.5"
                fill="none"
                opacity={0.4}
                animate={{ opacity: isOn ? [0.3, 0.5, 0.3] : 0.2 }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.1 }}
              />
            );
          })}
        </motion.g>

        {/* Right Curtain with folds */}
        <motion.g animate={{ x: gap / 2 }} transition={{ duration: 0.7, ease: "easeInOut" }}>
          {/* Main curtain panel */}
          <motion.path
            d="M 36 8 Q 34 15 36 22 L 25 30 Q 23 28 25 22 Q 26 15 25 8 Z"
            fill="currentColor"
            opacity={isOn ? 0.85 : 0.35}
            animate={{ opacity: isOn ? [0.75, 0.9, 0.75] : 0.35 }}
            transition={{ repeat: Infinity, duration: 3, delay: 0.2 }}
          />

          {/* Fold details */}
          {Array.from({ length: folds }).map((_, i) => {
            const y = 12 + i * 5;
            return (
              <motion.path
                key={`r-fold-${i}`}
                d={`M ${34 - i * 0.5} ${y} Q ${32 - i} ${y + 2} ${34 - i * 0.5} ${y + 4}`}
                stroke="currentColor"
                strokeWidth="0.5"
                fill="none"
                opacity={0.4}
                animate={{ opacity: isOn ? [0.3, 0.5, 0.3] : 0.2 }}
                transition={{ repeat: Infinity, duration: 2, delay: i * 0.1 + 0.1 }}
              />
            );
          })}
        </motion.g>

        {/* Light rays when fully open */}
        {isOn && openPercent > 70 && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.line
                key={`ray-${i}`}
                x1={18 + i * 2}
                y1="20"
                x2={18 + i * 2}
                y2="32"
                stroke="currentColor"
                strokeWidth="0.5"
                opacity={0.3}
                animate={{ opacity: [0.1, 0.4, 0.1] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.2 }}
              />
            ))}
          </>
        )}

        {/* Center line indicator */}
        <motion.line
          x1="20"
          y1="6"
          x2="20"
          y2="13"
          stroke="currentColor"
          strokeWidth="0.75"
          opacity={0.5}
        />
      </svg>
    </div>
  );
}

import { motion } from "framer-motion";

interface AnimatedGeyserProps {
  isOn: boolean;
}

export function AnimatedGeyser({ isOn }: AnimatedGeyserProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {isOn && (
        <motion.div
          className="absolute inset-0 rounded-full bg-destructive"
          animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          style={{ filter: "blur(6px)" }}
        />
      )}
      <svg viewBox="0 0 40 40" className="w-full h-full relative z-10">
        {/* Tank body */}
        <motion.rect
          x="10" y="8" width="20" height="24" rx="4"
          fill="currentColor"
          animate={{ opacity: isOn ? 1 : 0.3 }}
        />
        {/* Heat indicator */}
        {isOn && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.path
                key={i}
                d={`M${16 + i * 4} 28 Q${17 + i * 4} 24, ${16 + i * 4} 20`}
                stroke="hsl(var(--destructive))"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                animate={{ opacity: [0.4, 1, 0.4], y: [0, -2, 0] }}
                transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
              />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}

import { motion } from "framer-motion";

interface AnimatedPumpProps {
  isOn: boolean;
}

export function AnimatedPump({ isOn }: AnimatedPumpProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 40 40" className="w-full h-full">
        {/* Pump body */}
        <motion.rect
          x="10" y="12" width="20" height="16" rx="3"
          fill="currentColor"
          animate={{ opacity: isOn ? 1 : 0.3 }}
        />
        {/* Pipes */}
        <rect x="6" y="18" width="6" height="4" rx="1" fill="currentColor" opacity={0.5} />
        <rect x="28" y="18" width="6" height="4" rx="1" fill="currentColor" opacity={0.5} />
        {/* Water drops */}
        {isOn && [0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx={33 + i * 2}
            cy="20"
            r="1"
            fill="hsl(var(--primary))"
            animate={{ x: [0, 6, 12], opacity: [1, 0.5, 0] }}
            transition={{ repeat: Infinity, duration: 1, delay: i * 0.3 }}
          />
        ))}
      </svg>
    </div>
  );
}

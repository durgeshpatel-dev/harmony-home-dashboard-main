import { motion } from "framer-motion";

interface AnimatedSensorProps {
  type: "motion" | "gas";
  triggered: boolean;
}

export function AnimatedSensor({ type, triggered }: AnimatedSensorProps) {
  if (type === "gas") {
    return (
      <div className="relative w-full h-full flex items-center justify-center">
        {triggered && (
          <motion.div
            className="absolute inset-0 rounded-full bg-destructive"
            animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
            style={{ filter: "blur(4px)" }}
          />
        )}
        <motion.svg
          viewBox="0 0 40 40"
          className="w-full h-full relative z-10"
          animate={triggered ? { x: [-1, 1, -1, 1, 0] } : {}}
          transition={triggered ? { repeat: Infinity, duration: 0.3 } : {}}
        >
          <circle cx="20" cy="20" r="12" fill="currentColor" opacity={triggered ? 1 : 0.4} />
          <text x="20" y="23" textAnchor="middle" fill="hsl(var(--background))" fontSize="8" fontWeight="bold">
            {triggered ? "!" : "✓"}
          </text>
        </motion.svg>
      </div>
    );
  }

  // Motion sensor
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <circle cx="20" cy="20" r="6" fill="currentColor" opacity={triggered ? 1 : 0.4} />
        {/* Ripple rings */}
        {triggered && [10, 14, 18].map((r, i) => (
          <motion.circle
            key={r}
            cx="20" cy="20" r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: [0.6, 0], scale: [0.8, 1.2] }}
            transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.4 }}
          />
        ))}
      </svg>
    </div>
  );
}

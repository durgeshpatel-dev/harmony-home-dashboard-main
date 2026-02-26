import { motion } from "framer-motion";

interface AnimatedACProps {
  isOn: boolean;
  temperature?: number;
}

export function AnimatedAC({ isOn, temperature = 22 }: AnimatedACProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow effect when on */}
      {isOn && (
        <motion.div
          className="absolute inset-0 rounded-full bg-cyan-500"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 0.2, scale: 1.5 }}
          transition={{ duration: 0.5 }}
          style={{ filter: "blur(8px)" }}
        />
      )}

      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <svg viewBox="0 0 40 40" className="w-full h-full relative z-10">
          {/* AC body */}
          <motion.rect
            x="4"
            y="10"
            width="32"
            height="16"
            rx="3"
            fill="currentColor"
            animate={{ opacity: isOn ? 0.95 : 0.3 }}
            transition={{ duration: 0.3 }}
          />
          
          {/* Vent lines */}
          <line
            x1="10"
            y1="22"
            x2="30"
            y2="22"
            stroke="hsl(var(--background))"
            strokeWidth="1"
            opacity={isOn ? "0.7" : "0.3"}
          />
          <line
            x1="10"
            y1="24"
            x2="30"
            y2="24"
            stroke="hsl(var(--background))"
            strokeWidth="1"
            opacity={isOn ? "0.7" : "0.3"}
          />

          {/* Temperature indicator */}
          {isOn && (
            <>
              <motion.circle
                cx="14"
                cy="14"
                r="1.5"
                fill="currentColor"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              />
              <motion.circle
                cx="20"
                cy="14"
                r="1.5"
                fill="currentColor"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: 0.2 }}
              />
              <motion.circle
                cx="26"
                cy="14"
                r="1.5"
                fill="currentColor"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5, delay: 0.4 }}
              />
            </>
          )}
        </svg>

        {/* Airflow waves */}
        {isOn && (
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="rounded-full bg-cyan-400"
                initial={{ height: 2, opacity: 0 }}
                animate={{
                  height: [2, 10, 2],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  delay: i * 0.3,
                  ease: "easeInOut",
                }}
                style={{ width: "1px" }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

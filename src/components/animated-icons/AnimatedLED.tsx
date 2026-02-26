import { motion } from "framer-motion";

interface AnimatedLEDProps {
  isOn: boolean;
  color?: string;
  brightness?: number;
}

export function AnimatedLED({ isOn, color = "#00d4ff", brightness = 100 }: AnimatedLEDProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow effect */}
      {isOn && (
        <>
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ backgroundColor: color, filter: "blur(12px)" }}
            animate={{ opacity: [(brightness / 100) * 0.3, (brightness / 100) * 0.5, (brightness / 100) * 0.3] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <motion.div
            className="absolute inset-1 rounded-full"
            style={{ backgroundColor: color, filter: "blur(4px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: (brightness / 100) * 0.3 }}
            transition={{ duration: 0.5 }}
          />
        </>
      )}

      <svg viewBox="0 0 40 40" className="w-full h-full relative z-10">
        {/* LED Strip background */}
        <motion.rect
          x="4"
          y="14"
          width="32"
          height="12"
          rx="6"
          fill={isOn ? color : "currentColor"}
          animate={{
            opacity: isOn ? 0.95 : 0.3,
            boxShadow: isOn ? "0 0 12px" : "none",
          }}
          transition={{ duration: 0.3 }}
        />

        {/* LED lights */}
        {isOn &&
          [0, 8, 16, 24].map((x) => (
            <motion.circle
              key={x}
              cx={x + 8}
              cy="20"
              r="2"
              fill="white"
              animate={{
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                delay: (x / 24) * 0.3,
              }}
            />
          ))}

        {/* Highlight reflection */}
        {isOn && (
          <motion.rect
            x="8"
            y="17"
            width="24"
            height="3"
            rx="1.5"
            fill="white"
            animate={{ opacity: [0.15, 0.4, 0.15] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
          />
        )}
      </svg>
    </div>
  );
}

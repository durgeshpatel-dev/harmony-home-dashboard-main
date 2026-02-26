import { motion } from "framer-motion";

interface AnimatedLightProps {
  isOn: boolean;
  brightness?: number; // 0-100
}

export function AnimatedLight({ isOn, brightness = 100 }: AnimatedLightProps) {
  const glowOpacity = isOn ? (brightness / 100) * 0.6 : 0;
  const mainOpacity = isOn ? (brightness / 100) : 0.3;

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Glow layers */}
      {isOn && (
        <>
          <motion.div
            className="absolute inset-0 rounded-full bg-warning"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ 
              opacity: glowOpacity * 0.8, 
              scale: 1.5,
              boxShadow: `0 0 30px rgba(251, 146, 60, ${glowOpacity})`
            }}
            transition={{ duration: 0.4 }}
            style={{ filter: "blur(12px)" }}
          />
          <motion.div
            className="absolute inset-0 rounded-full bg-warning"
            animate={{ 
              opacity: glowOpacity * 0.4, 
              scale: 2.2,
            }}
            transition={{ duration: 0.6 }}
            style={{ filter: "blur(20px)" }}
          />
        </>
      )}

      <svg viewBox="0 0 40 40" className="w-full h-full relative z-10">
        {/* Bulb */}
        <motion.path
          d="M20 6 C13 6, 8 11, 8 17 C8 22, 12 25, 14 28 L26 28 C28 25, 32 22, 32 17 C32 11, 27 6, 20 6Z"
          fill="currentColor"
          animate={{ opacity: mainOpacity }}
          transition={{ duration: 0.3 }}
        />

        {/* Inner glow for bulb */}
        {isOn && (
          <motion.ellipse
            cx="20"
            cy="16"
            rx="8"
            ry="6"
            fill="white"
            animate={{ 
              opacity: (brightness / 100) * 0.3,
            }}
            transition={{ repeat: Infinity, duration: 2.5 }}
          />
        )}

        {/* Base */}
        <rect x="14" y="29" width="12" height="2" rx="1" fill="currentColor" opacity={mainOpacity * 0.6} />
        <rect x="15" y="32" width="10" height="2" rx="1" fill="currentColor" opacity={mainOpacity * 0.5} />

        {/* Light rays when on */}
        {isOn && (
          <>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <motion.line
                key={angle}
                x1="20"
                y1="3"
                x2="20"
                y2="0"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                transform={`rotate(${angle} 20 17)`}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: [0.2, 0.6, 0.2],
                  strokeWidth: [1, 1.5, 1],
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 2.5, 
                  delay: angle / 360,
                  ease: "easeInOut",
                }}
              />
            ))}
          </>
        )}
      </svg>
    </div>
  );
}

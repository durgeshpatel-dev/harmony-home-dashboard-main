import { motion } from "framer-motion";

interface AnimatedPlugProps {
  isOn: boolean;
}

export function AnimatedPlug({ isOn }: AnimatedPlugProps) {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {isOn && (
        <motion.div
          className="absolute inset-0 rounded-full bg-primary"
          animate={{ opacity: [0.1, 0.25, 0.1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ filter: "blur(6px)" }}
        />
      )}
      <svg viewBox="0 0 40 40" className="w-full h-full relative z-10">
        <motion.rect
          x="12" y="10" width="16" height="20" rx="3"
          fill="currentColor"
          animate={{ opacity: isOn ? 1 : 0.3 }}
        />
        {/* Prongs */}
        <rect x="16" y="6" width="2" height="6" rx="1" fill="currentColor" opacity={0.6} />
        <rect x="22" y="6" width="2" height="6" rx="1" fill="currentColor" opacity={0.6} />
        {/* Power indicator */}
        {isOn && (
          <motion.circle
            cx="20" cy="20" r="3"
            fill="hsl(var(--primary))"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
        )}
      </svg>
    </div>
  );
}

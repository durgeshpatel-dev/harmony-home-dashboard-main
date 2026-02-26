import { motion } from "framer-motion";
import { DeviceState } from "@/data/smart-home-data";
import {
  AnimatedFan,
  AnimatedAC,
  AnimatedLight,
  AnimatedLED,
  AnimatedCurtain,
  AnimatedGeyser,
  AnimatedSensor,
  AnimatedPlug,
  AnimatedExhaust,
  AnimatedPump,
  AnimatedDoor,
  AnimatedSmoke,
  AnimatedFire,
  AnimatedSiren,
  AnimatedCamera,
} from "./animated-icons";
import { Wifi, WifiOff, Zap } from "lucide-react";
import { Badge } from "./ui/badge";
import { Slider } from "./ui/slider";

interface DeviceCardProps {
  device: DeviceState;
  onToggle: (deviceId: string) => void;
  onValueChange?: (deviceId: string, value: number) => void;
}

const getAnimatedIcon = (type: DeviceState["type"], isOn: boolean, value?: number, extra?: Record<string, any>) => {
  switch (type) {
    case "light":
      return <AnimatedLight isOn={isOn} brightness={value} />;
    case "fan":
      return <AnimatedFan isOn={isOn} speed={value} />;
    case "ac":
      return <AnimatedAC isOn={isOn} temperature={value} />;
    case "led":
      return <AnimatedLED isOn={isOn} brightness={value} />;
    case "curtain":
      return <AnimatedCurtain isOn={isOn} openPercent={value} />;
    case "geyser":
      return <AnimatedGeyser isOn={isOn} />;
    case "sensor":
      return <AnimatedSensor type={extra?.type || "motion"} triggered={isOn} />;
    case "plug":
      return <AnimatedPlug isOn={isOn} />;
    case "exhaust":
      return <AnimatedExhaust isOn={isOn} />;
    case "pump":
      return <AnimatedPump isOn={isOn} />;
    case "door":
      return <AnimatedDoor isOpen={isOn} openPercent={value} />;
    case "smoke":
      return <AnimatedSmoke detected={isOn} level={value} />;
    case "fire":
      return <AnimatedFire detected={isOn} level={value} />;
    case "siren":
      return <AnimatedSiren isActive={isOn} intensity={value} />;
    case "camera":
      return <AnimatedCamera isRecording={isOn} isOnline={true} />;
    default:
      return <div className="w-12 h-12 bg-muted rounded-lg" />;
  }
};

const getColorByType = (type: DeviceState["type"], isOn: boolean) => {
  if (!isOn) return "text-muted-foreground";
  switch (type) {
    case "light":
      return "text-warning";
    case "fan":
      return "text-blue-500";
    case "ac":
      return "text-cyan-500";
    case "led":
      return "text-purple-500";
    case "curtain":
      return "text-amber-600";
    case "geyser":
      return "text-red-500";
    case "sensor":
      return "text-green-500";
    case "plug":
      return "text-orange-500";
    case "exhaust":
      return "text-slate-500";
    case "pump":
      return "text-teal-500";
    case "door":
      return "text-yellow-600";
    case "smoke":
      return "text-orange-500";
    case "fire":
      return "text-red-600";
    case "siren":
      return "text-red-500";
    case "camera":
      return "text-cyan-500";
    default:
      return "text-foreground";
  }
};

export function DeviceCard({ device, onToggle, onValueChange }: DeviceCardProps) {
  const hasValue = device.type !== "sensor" && device.type !== "plug" && device.type !== "geyser";
  const color = getColorByType(device.type, device.isOn);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -4 }}
      className={`relative rounded-xl border transition-all duration-300 overflow-hidden group ${
        device.isOn
          ? "bg-gradient-to-br from-primary/10 to-primary/5 border-primary/30 shadow-lg shadow-primary/10"
          : "bg-secondary/30 border-border hover:border-primary/20"
      }`}
    >
      {/* Background glow effect */}
      {device.isOn && (
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-gradient-to-br from-primary to-transparent"
          animate={{ opacity: [0.1, 0.2, 0.1] }}
          transition={{ repeat: Infinity, duration: 3 }}
        />
      )}

      <div className="relative p-4 space-y-3">
        {/* Header with status and connection */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-semibold text-sm text-foreground truncate">{device.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">{device.room}</p>
          </div>
          <div className="flex gap-1">
            <Badge
              variant={device.isOn ? "default" : "secondary"}
              className="text-xs"
            >
              {device.isOn ? "ON" : "OFF"}
            </Badge>
            {!device.online && <WifiOff className="w-4 h-4 text-destructive" />}
          </div>
        </div>

        {/* Animated Icon */}
        <motion.div
          key={`${device.id}-${device.type}-${device.isOn}-${device.value}`}
          className={`w-16 h-16 mx-auto rounded-lg bg-secondary/30 flex items-center justify-center transition-all duration-300 ${color}`}
          animate={{
            scale: device.isOn ? [1, 1.05, 1] : 1,
            rotate: device.isOn ? [0, 2, -2, 0] : 0,
          }}
          transition={{ repeat: device.isOn ? Infinity : 0, duration: 2 }}
        >
          {getAnimatedIcon(device.type, device.isOn, device.value, device.extra)}
        </motion.div>

        {/* Value Display */}
        {hasValue && (
          <div className="text-center">
            <p className="text-2xl font-bold text-foreground">
              {device.type === "fan" && device.isOn
                ? `${device.value || 0}`
                : device.value}
              {device.type === "light" || device.type === "led" || device.type === "curtain" ? "%" : ""}
              {device.type === "ac" ? "°C" : ""}
            </p>
            <p className="text-xs text-muted-foreground">
              {device.type === "light" ? "Brightness" : ""}
              {device.type === "led" ? "Brightness" : ""}
              {device.type === "ac" ? "Temperature" : ""}
              {device.type === "fan" ? (device.isOn ? (device.value === 0 ? "Speed: Off" : `Speed Level ${device.value}`) : "Speed") : ""}
              {device.type === "curtain" ? "Open Level" : ""}
            </p>
          </div>
        )}

        {/* Slider for adjustable devices */}
        {hasValue && device.isOn && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2"
          >
            {device.type === "fan" ? (
              // Fan speed controls with step buttons
              <div className="space-y-2">
                <Slider
                  value={[device.value || 0]}
                  onValueChange={(value) => onValueChange?.(device.id, value[0])}
                  min={0}
                  max={5}
                  step={1}
                  className="w-full"
                />
                {/* Speed level indicators */}
                <div className="flex justify-between gap-1">
                  {[0, 1, 2, 3, 4, 5].map((level) => (
                    <motion.button
                      key={level}
                      onClick={() => onValueChange?.(device.id, level)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition-all ${
                        device.value === level
                          ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                          : "bg-secondary/50 text-muted-foreground hover:bg-secondary/70"
                      }`}
                    >
                      {level}
                    </motion.button>
                  ))}
                </div>
                {/* Speed label */}
                <p className="text-xs text-center text-muted-foreground">
                  {device.value === 0 ? "Off" : `Speed: ${device.value}`}
                </p>
              </div>
            ) : (
              // Standard slider for other devices
              <Slider
                value={[device.value || 0]}
                onValueChange={(value) => onValueChange?.(device.id, value[0])}
                min={0}
                max={device.type === "ac" ? 30 : 100}
                step={1}
                className="w-full"
              />
            )}
          </motion.div>
        )}

        {/* Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onToggle(device.id)}
          className={`w-full py-2.5 rounded-lg font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
            device.isOn
              ? "bg-primary/20 text-primary hover:bg-primary/30 border border-primary/30"
              : "bg-secondary/50 text-muted-foreground hover:bg-secondary/70 border border-border"
          }`}
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: device.isOn ? Infinity : 0, duration: 1.5 }}
          >
            <Zap className="w-4 h-4" />
          </motion.div>
          {device.isOn ? "Turn OFF" : "Turn ON"}
        </motion.button>

        {/* Extra Info */}
        {device.extra && (
          <div className="text-xs text-muted-foreground space-y-0.5 pt-2 border-t border-border/30">
            {Object.entries(device.extra).map(([key, value]) => (
              <p key={key}>
                <span className="font-medium capitalize">{key}:</span>{" "}
                {typeof value === "object" ? JSON.stringify(value) : String(value)}
              </p>
            ))}
          </div>
        )}

        {/* Current Measurement */}
        <motion.div
          className="flex items-center justify-between p-2 rounded-lg bg-secondary/30 border border-border/30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-warning" />
            <span className="text-xs text-muted-foreground">Current:</span>
          </div>
          <span className="text-xs font-semibold text-foreground">
            {device.isOn ? `${(Math.random() * 2.5).toFixed(1)}A` : "0.0A"}
          </span>
        </motion.div>

        {/* Connection Status */}
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
          {device.online ? (
            <>
              <Wifi className="w-3 h-3 text-green-500" />
              <span>Connected</span>
            </>
          ) : (
            <>
              <WifiOff className="w-3 h-3 text-destructive" />
              <span>Offline</span>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}

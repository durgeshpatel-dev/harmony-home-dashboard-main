import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { dummyDevices, rooms, type RoomName, type DeviceState } from "@/data/smart-home-data";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  AnimatedFan, AnimatedAC, AnimatedLight, AnimatedLED,
  AnimatedCurtain, AnimatedGeyser, AnimatedSensor,
  AnimatedPlug, AnimatedExhaust, AnimatedPump,
} from "@/components/animated-icons";

const sceneModes: Record<string, string[]> = {
  "Living Room": ["Movie Mode", "Guest Mode", "Relax Mode"],
  "Bedroom 1": ["Sleep Mode", "Wake-up Mode"],
  "Bedroom 2": ["Sleep Mode", "Wake-up Mode"],
  "Balcony 1": ["Auto Sunset ON"],
  "Balcony 2": ["Auto Sunset ON"],
};

function DeviceAnimatedIcon({ device }: { device: DeviceState }) {
  switch (device.type) {
    case "fan":
      return <AnimatedFan isOn={device.isOn} speed={device.value ?? 3} />;
    case "ac":
      return <AnimatedAC isOn={device.isOn} />;
    case "light":
      return <AnimatedLight isOn={device.isOn} brightness={device.value ?? 100} />;
    case "led":
      return <AnimatedLED isOn={device.isOn} color={device.extra?.color} brightness={device.value ?? 100} />;
    case "curtain":
      return <AnimatedCurtain isOn={device.isOn} openPercent={device.value ?? 50} />;
    case "geyser":
      return <AnimatedGeyser isOn={device.isOn} />;
    case "sensor":
      return (
        <AnimatedSensor
          type={device.name.includes("Gas") ? "gas" : "motion"}
          triggered={
            device.name.includes("Gas")
              ? device.extra?.level !== "Safe"
              : !!device.extra?.detected
          }
        />
      );
    case "plug":
      return <AnimatedPlug isOn={device.isOn} />;
    case "exhaust":
      return <AnimatedExhaust isOn={device.isOn} />;
    case "pump":
      return <AnimatedPump isOn={device.isOn} />;
    default:
      return <AnimatedPlug isOn={device.isOn} />;
  }
}

function DeviceCard({ device, onToggle, onValueChange }: {
  device: DeviceState;
  onToggle: (id: string) => void;
  onValueChange: (id: string, val: number) => void;
}) {
  const isSensor = device.type === "sensor";
  const hasSlider = ["fan", "light", "led", "curtain", "ac"].includes(device.type);

  const sliderConfig: Record<string, { min: number; max: number; step: number; label: string }> = {
    fan: { min: 0, max: 5, step: 1, label: `Speed: ${device.value}` },
    light: { min: 0, max: 100, step: 5, label: `${device.value}%` },
    led: { min: 0, max: 100, step: 5, label: `${device.value}%` },
    curtain: { min: 0, max: 100, step: 5, label: `${device.value}%` },
    ac: { min: 16, max: 30, step: 1, label: `${device.value}°C` },
  };

  const config = sliderConfig[device.type];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className={device.isOn ? "device-card-active" : "device-card"}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <motion.div
            className={`w-10 h-10 rounded-lg flex items-center justify-center overflow-hidden ${
              device.isOn ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"
            }`}
            animate={device.isOn ? { boxShadow: "0 0 12px hsl(187 80% 48% / 0.3)" } : { boxShadow: "none" }}
          >
            <DeviceAnimatedIcon device={device} />
          </motion.div>
          <div>
            <p className="text-sm font-medium text-foreground">{device.name}</p>
            {!device.online && (
              <motion.span
                className="text-[10px] text-destructive"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                Offline
              </motion.span>
            )}
          </div>
        </div>
        {!isSensor && (
          <Switch checked={device.isOn} onCheckedChange={() => onToggle(device.id)} />
        )}
      </div>

      {isSensor && device.extra && (
        <div className="text-xs text-muted-foreground">
          {device.name.includes("Gas") && (
            <motion.span
              className={device.extra.level === "Safe" ? "text-success" : "text-destructive"}
              animate={device.extra.level !== "Safe" ? { opacity: [0.5, 1, 0.5] } : {}}
              transition={{ repeat: Infinity, duration: 0.5 }}
            >
              {device.extra.level}
            </motion.span>
          )}
          {device.name.includes("Motion") && (
            <span className={device.extra.detected ? "text-warning" : "text-muted-foreground"}>
              {device.extra.detected ? "Motion Detected" : "No Motion"}
            </span>
          )}
        </div>
      )}

      <AnimatePresence>
        {hasSlider && device.isOn && config && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="mt-2 space-y-1">
              <div className="flex justify-between text-[11px] text-muted-foreground">
                <span>{device.type === "ac" ? "Temperature" : device.type === "fan" ? "Speed" : "Level"}</span>
                <span className="mono text-primary">{config.label}</span>
              </div>
              <Slider
                value={[device.value ?? 0]}
                min={config.min}
                max={config.max}
                step={config.step}
                onValueChange={([v]) => onValueChange(device.id, v)}
                className="py-1"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {device.type === "ac" && device.isOn && device.extra && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-2 flex gap-1 overflow-hidden"
          >
            {["Cool", "Auto", "Heat", "Fan"].map(mode => (
              <button
                key={mode}
                className={`text-[10px] px-2 py-1 rounded border transition-colors ${
                  device.extra?.mode === mode
                    ? "bg-primary/20 text-primary border-primary/30"
                    : "bg-secondary text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                {mode}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {device.type === "geyser" && device.isOn && (
        <p className="text-[11px] text-muted-foreground mt-2">
          Timer: <span className="text-primary mono">{device.extra?.timer ?? 15} min</span>
        </p>
      )}

      {device.type === "led" && device.isOn && device.extra?.color && (
        <motion.div
          className="flex items-center gap-2 mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="w-4 h-4 rounded-full border border-border"
            style={{ backgroundColor: device.extra.color }}
            animate={{ boxShadow: `0 0 8px ${device.extra.color}` }}
          />
          <span className="text-[10px] text-muted-foreground mono">{device.extra.color}</span>
        </motion.div>
      )}
    </motion.div>
  );
}

export default function RoomControls() {
  const [activeRoom, setActiveRoom] = useState<RoomName>("Living Room");
  const [devices, setDevices] = useState(dummyDevices);
  const [activeScenes, setActiveScenes] = useState<Record<string, boolean>>({});

  const roomDevices = devices.filter(d => d.room === activeRoom);

  const toggleDevice = (id: string) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, isOn: !d.isOn } : d));
  };

  const changeValue = (id: string, val: number) => {
    setDevices(prev => prev.map(d => d.id === id ? { ...d, value: val } : d));
  };

  const toggleScene = (scene: string) => {
    setActiveScenes(prev => ({ ...prev, [scene]: !prev[scene] }));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Room Controls</h1>
        <p className="text-sm text-muted-foreground mt-1">Control devices room by room</p>
      </motion.div>

      {/* Room Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {rooms.map((room, i) => (
          <motion.button
            key={room}
            onClick={() => setActiveRoom(room)}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
              activeRoom === room
                ? "bg-primary text-primary-foreground glow-primary"
                : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
            }`}
          >
            {room}
          </motion.button>
        ))}
      </div>

      {/* Scene Modes */}
      <AnimatePresence mode="wait">
        {sceneModes[activeRoom] && (
          <motion.div
            key={`scene-${activeRoom}`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-card p-4 overflow-hidden"
          >
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Scene Modes</h3>
            <div className="flex flex-wrap gap-2">
              {sceneModes[activeRoom].map(scene => (
                <motion.button
                  key={scene}
                  onClick={() => toggleScene(scene)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${
                    activeScenes[scene]
                      ? "bg-accent/15 text-accent border-accent/30 glow-accent"
                      : "bg-secondary/50 text-muted-foreground border-border hover:text-foreground"
                  }`}
                >
                  {scene}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Device Grid */}
      <motion.div
        key={activeRoom}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {roomDevices.map((device, i) => (
            <DeviceCard
              key={device.id}
              device={device}
              onToggle={toggleDevice}
              onValueChange={changeValue}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

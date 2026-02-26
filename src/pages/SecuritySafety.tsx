import { Shield, Lock, Eye, Flame, Home, Moon, Plane } from "lucide-react";
import { useState } from "react";

const securityItems = [
  { label: "Front Door", icon: Lock, status: "Locked", safe: true },
  { label: "Back Door", icon: Lock, status: "Locked", safe: true },
  { label: "Living Room Motion", icon: Eye, status: "No Motion", safe: true },
  { label: "Balcony Motion", icon: Eye, status: "Clear", safe: true },
  { label: "Smoke Detector", icon: Flame, status: "Normal", safe: true },
  { label: "Fire Alarm", icon: Flame, status: "Normal", safe: true },
];

const modes = [
  { label: "Home Mode", icon: Home },
  { label: "Away Mode", icon: Plane },
  { label: "Night Mode", icon: Moon },
];

export default function SecuritySafety() {
  const [activeMode, setActiveMode] = useState("Home Mode");

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Security & Safety</h1>
        <p className="text-sm text-muted-foreground mt-1">Monitor locks, sensors, and alarms</p>
      </div>

      <div className="flex gap-3">
        {modes.map(mode => (
          <button
            key={mode.label}
            onClick={() => setActiveMode(mode.label)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border transition-all ${
              activeMode === mode.label
                ? "bg-primary/15 text-primary border-primary/30 glow-primary"
                : "bg-secondary text-muted-foreground border-border hover:text-foreground"
            }`}
          >
            <mode.icon className="w-4 h-4" />
            {mode.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {securityItems.map(item => (
          <div key={item.label} className="glass-card p-4 flex items-center gap-4">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.safe ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`}>
              <item.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              <p className={`text-xs ${item.safe ? "text-success" : "text-destructive"}`}>{item.status}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

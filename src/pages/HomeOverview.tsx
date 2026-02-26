import { motion, AnimatePresence } from "framer-motion";
import { 
  Cpu, Activity, Zap, IndianRupee, Lightbulb, Moon, Plane, Palmtree,
  AlertTriangle, Info, CheckCircle, X, ChevronDown
} from "lucide-react";
import { dummyDevices, alerts, energyData, DeviceState } from "@/data/smart-home-data";
import { useState } from "react";
import { ActiveDevices } from "@/components/ActiveDevices";

const masterModes = [
  { label: "All Lights OFF", icon: Lightbulb },
  { label: "Night Mode", icon: Moon },
  { label: "Away Mode", icon: Plane },
  { label: "Vacation Mode", icon: Palmtree },
];

const alertIcons = { warning: AlertTriangle, info: Info, success: CheckCircle };
const alertColors = {
  warning: "text-warning bg-warning/10 border-warning/20",
  info: "text-info bg-info/10 border-info/20",
  success: "text-success bg-success/10 border-success/20",
};

export default function HomeOverview() {
  const [modes, setModes] = useState(masterModes.map(() => false));
  const [visibleAlerts, setVisibleAlerts] = useState(alerts);
  const [showActiveDevices, setShowActiveDevices] = useState(false);
  const [deviceStates, setDeviceStates] = useState<DeviceState[]>(dummyDevices);

  const toggleMode = (index: number) => {
    setModes(prev => prev.map((v, i) => i === index ? !v : v));

    // Away Mode automation (index 2)
    if (index === 2) {
      setDeviceStates(prev => prev.map(device => {
        // Close all doors and curtains in away mode
        if ((device.type === "curtain" || device.type === "door") && modes[2] === false) {
          return { ...device, isOn: false, value: 0 };
        }
        // Turn off lights in away mode
        if (device.type === "light" && modes[2] === false) {
          return { ...device, isOn: false };
        }
        // Keep AC running for climate control
        if (device.type === "ac") {
          return { ...device, isOn: true };
        }
        return device;
      }));

      // Add notification
      if (!modes[2]) {
        setVisibleAlerts(prev => [
          {
            id: Date.now(),
            type: "success",
            message: "Away Mode activated - Security system armed!",
            time: "now",
            room: "System"
          },
          ...prev
        ]);
      }
    }

    // Night Mode automation (index 1)
    if (index === 1 && !modes[1]) {
      setDeviceStates(prev => prev.map(device => {
        // Dim lights to 30% in night mode
        if (device.type === "light") {
          return { ...device, isOn: true, value: 30 };
        }
        // Close curtains
        if (device.type === "curtain") {
          return { ...device, isOn: false, value: 0 };
        }
        return device;
      }));
    }

    // All Lights OFF mode (index 0)
    if (index === 0 && !modes[0]) {
      setDeviceStates(prev => prev.map(device => {
        if (device.type === "light" || device.type === "led") {
          return { ...device, isOn: false };
        }
        return device;
      }));
    }
  };

  const dismissAlert = (id: number) => {
    setVisibleAlerts(prev => prev.filter(a => a.id !== id));
  };

  const handleDeviceToggle = (deviceId: string) => {
    setDeviceStates(prev => prev.map(device => 
      device.id === deviceId ? { ...device, isOn: !device.isOn } : device
    ));
  };

  const handleDeviceValueChange = (deviceId: string, value: number) => {
    setDeviceStates(prev => prev.map(device => 
      device.id === deviceId ? { ...device, value } : device
    ));
  };

  // Calculate stats from updated device states
  const totalDevicesCount = deviceStates.length;
  const activeDevicesCount = deviceStates.filter(d => d.isOn).length;
  const onlineDevicesCount = deviceStates.filter(d => d.online).length;
  const totalKwhCalculated = energyData.roomUsage.reduce((s, r) => s + r.kwh, 0);
  const estCostCalculated = Math.round(totalKwhCalculated * 8 * 30);

  const stats = [
    { label: "Total Devices", value: totalDevicesCount, icon: Cpu, color: "text-primary" },
    { label: "Active Now", value: activeDevicesCount, icon: Activity, color: "text-success" },
    { label: "Energy Today", value: `${totalKwhCalculated.toFixed(1)} kWh`, icon: Zap, color: "text-warning" },
    { label: "Est. Monthly Cost", value: `₹${estCostCalculated.toLocaleString()}`, icon: IndianRupee, color: "text-primary" },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Home Overview</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {onlineDevicesCount}/{totalDevicesCount} devices online • Real-time monitoring
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="stat-card cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -3, boxShadow: "0 0 20px hsl(187 80% 48% / 0.2)" }}
            onClick={() => stat.label === "Active Now" && setShowActiveDevices(!showActiveDevices)}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</span>
              <motion.div animate={{ rotate: [0, 5, -5, 0] }} transition={{ repeat: Infinity, duration: 4, delay: i * 0.5 }}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </motion.div>
            </div>
            <p className="text-2xl font-bold text-foreground mono">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Master Controls */}
      <motion.div
        className="glass-card p-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Master Controls</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {masterModes.map((mode, i) => (
            <motion.button
              key={mode.label}
              onClick={() => toggleMode(i)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              animate={modes[i] ? { boxShadow: "0 0 20px hsl(187 80% 48% / 0.3)" } : { boxShadow: "none" }}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-all duration-300 ${
                modes[i]
                  ? "bg-primary/15 border-primary/40 text-primary"
                  : "bg-secondary/50 border-border text-muted-foreground hover:border-primary/20 hover:text-foreground"
              }`}
            >
              <motion.div animate={modes[i] ? { rotate: [0, 10, -10, 0] } : {}} transition={{ duration: 0.4 }}>
                <mode.icon className="w-5 h-5" />
              </motion.div>
              <span className="text-sm font-medium">{mode.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Active Now - Expandable Devices Section */}
      <motion.div
        className="glass-card overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <motion.button
          onClick={() => setShowActiveDevices(!showActiveDevices)}
          className="w-full flex items-center justify-between p-5 hover:bg-primary/5 transition-colors"
          whileHover={{ backgroundColor: "hsl(187 80% 48% / 0.05)" }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: showActiveDevices ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown className="w-5 h-5 text-primary" />
            </motion.div>
            <div className="text-left">
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Active Now</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Click to view all devices</p>
            </div>
          </div>
          <motion.div
            animate={{ scale: showActiveDevices ? 1.1 : 1 }}
            className="px-3 py-1 rounded-full bg-success/20 text-success text-xs font-semibold"
          >
            {activeDevicesCount} Active
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {showActiveDevices && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-t border-border/30"
            >
              <div className="p-5">
                <ActiveDevices
                  devices={deviceStates}
                  onDeviceToggle={handleDeviceToggle}
                  onDeviceValueChange={handleDeviceValueChange}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Recent Alerts */}
      <motion.div
        className="glass-card p-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">Recent Alerts</h3>
        <div className="space-y-2">
          <AnimatePresence>
            {visibleAlerts.map(alert => {
              const Icon = alertIcons[alert.type];
              return (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0 }}
                  className={`flex items-start gap-3 p-3 rounded-lg border ${alertColors[alert.type]}`}
                >
                  <motion.div
                    animate={alert.type === "warning" ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <Icon className="w-4 h-4 mt-0.5 shrink-0" />
                  </motion.div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{alert.message}</p>
                    <p className="text-xs opacity-70 mt-0.5">{alert.room} • {alert.time}</p>
                  </div>
                  <button onClick={() => dismissAlert(alert.id)} title="Dismiss alert" className="opacity-50 hover:opacity-100 transition-opacity">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}

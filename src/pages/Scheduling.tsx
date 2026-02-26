import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { dummyDevices, type DeviceState } from "@/data/smart-home-data";
import { Clock, Plus, X, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";

interface ScheduledTask {
  id: string;
  deviceId: string;
  deviceName: string;
  date: string;
  time: string;
  action: "turn_on" | "turn_off";
  enabled: boolean;
}

export default function Scheduling() {
  const [selectedDevice, setSelectedDevice] = useState<DeviceState | null>(null);
  const [scheduledTasks, setScheduledTasks] = useState<ScheduledTask[]>([
    {
      id: "1",
      deviceId: "lr-fan",
      deviceName: "Ceiling Fan",
      date: "2026-02-27",
      time: "08:00",
      action: "turn_on",
      enabled: true,
    },
    {
      id: "2",
      deviceId: "lr-ac",
      deviceName: "AC",
      date: "2026-02-27",
      time: "22:00",
      action: "turn_off",
      enabled: true,
    },
  ]);

  const [formData, setFormData] = useState({
    date: new Date().toISOString().split("T")[0],
    time: "12:00",
    action: "turn_on" as const,
  });

  const handleSchedule = () => {
    if (!selectedDevice || !formData.date || !formData.time) return;

    const newTask: ScheduledTask = {
      id: Date.now().toString(),
      deviceId: selectedDevice.id,
      deviceName: selectedDevice.name,
      date: formData.date,
      time: formData.time,
      action: formData.action,
      enabled: true,
    };

    setScheduledTasks([...scheduledTasks, newTask]);
    setSelectedDevice(null);
    setFormData({
      date: new Date().toISOString().split("T")[0],
      time: "12:00",
      action: "turn_on",
    });
  };

  const deleteTask = (id: string) => {
    setScheduledTasks(scheduledTasks.filter((task) => task.id !== id));
  };

  const toggleTask = (id: string) => {
    setScheduledTasks(
      scheduledTasks.map((task) =>
        task.id === id ? { ...task, enabled: !task.enabled } : task
      )
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Device Scheduling</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Schedule devices to turn on/off at specific times
        </p>
      </div>

      {/* Scheduled Tasks */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-3">Active Schedules</h2>
        <div className="space-y-3">
          {scheduledTasks.length === 0 ? (
            <div className="glass-card p-8 text-center">
              <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">No schedules created yet</p>
            </div>
          ) : (
            scheduledTasks.map((task) => (
              <motion.div
                key={task.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`glass-card p-4 flex items-center gap-4 transition-all ${
                  task.enabled ? "border-primary/20" : "opacity-60"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    task.enabled
                      ? "bg-primary/15 text-primary"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  <Clock className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground">{task.deviceName}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">
                      {new Date(task.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs font-mono text-muted-foreground">{task.time}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded ${
                        task.action === "turn_on"
                          ? "bg-success/15 text-success"
                          : "bg-destructive/15 text-destructive"
                      }`}
                    >
                      {task.action === "turn_on" ? "Turn ON" : "Turn OFF"}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Switch checked={task.enabled} onCheckedChange={() => toggleTask(task.id)} />
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>

      {/* All Devices */}
      <div>
        <h2 className="text-lg font-semibold text-foreground mb-3">Available Devices</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {dummyDevices.map((device) => (
            <motion.div
              key={device.id}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedDevice(device)}
              className={`glass-card p-4 cursor-pointer transition-all border-2 ${
                selectedDevice?.id === device.id
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-primary/30"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-foreground text-sm">{device.name}</p>
                  <p className="text-xs text-muted-foreground">{device.room}</p>
                </div>
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                    device.isOn
                      ? "bg-success/15 text-success"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {device.isOn ? "ON" : "OFF"}
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                {device.online ? "🟢 Online" : "🔴 Offline"}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scheduling Modal */}
      <AnimatePresence>
        {selectedDevice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setSelectedDevice(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card rounded-lg border border-border shadow-xl max-w-md w-full p-6 space-y-4"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-foreground">Schedule Device</h2>
                  <p className="text-sm text-muted-foreground mt-1">{selectedDevice.name}</p>
                </div>
                <button
                  onClick={() => setSelectedDevice(null)}
                  className="p-1 hover:bg-secondary rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Date Input */}
                <div>
                  <Label className="text-xs font-semibold">Date</Label>
                  <Input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="mt-2"
                  />
                </div>

                {/* Time Input */}
                <div>
                  <Label className="text-xs font-semibold">Time</Label>
                  <Input
                    type="time"
                    value={formData.time}
                    onChange={(e) =>
                      setFormData({ ...formData, time: e.target.value })
                    }
                    className="mt-2"
                  />
                </div>

                {/* Action Selection */}
                <div>
                  <Label className="text-xs font-semibold mb-3 block">Action</Label>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setFormData({ ...formData, action: "turn_on" })}
                      className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                        formData.action === "turn_on"
                          ? "bg-success text-white"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      Turn ON
                    </button>
                    <button
                      onClick={() => setFormData({ ...formData, action: "turn_off" })}
                      className={`flex-1 py-2 px-3 rounded-lg font-medium text-sm transition-all ${
                        formData.action === "turn_off"
                          ? "bg-destructive text-white"
                          : "bg-secondary text-foreground hover:bg-secondary/80"
                      }`}
                    >
                      Turn OFF
                    </button>
                  </div>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <Button
                  variant="outline"
                  onClick={() => setSelectedDevice(null)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button onClick={handleSchedule} className="flex-1">
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { motion } from "framer-motion";
import { Clock, X, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

interface ScheduleItem {
  id: string;
  time: string;
  action: "on" | "off";
  enabled: boolean;
  daysOfWeek?: string[];
}

interface DeviceTimingProps {
  deviceId: string;
  deviceName: string;
  schedules?: ScheduleItem[];
  onScheduleAdd?: (schedule: ScheduleItem) => void;
  onScheduleRemove?: (scheduleId: string) => void;
  onScheduleToggle?: (scheduleId: string, enabled: boolean) => void;
}

export function DeviceTiming({
  deviceId,
  deviceName,
  schedules = [],
  onScheduleAdd,
  onScheduleRemove,
  onScheduleToggle,
}: DeviceTimingProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    time: "08:00",
    action: "on" as const,
  });

  const daysOfWeek = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  const handleAddSchedule = () => {
    if (formData.time) {
      onScheduleAdd?.({
        id: `${deviceId}-${Date.now()}`,
        time: formData.time,
        action: formData.action,
        enabled: true,
        daysOfWeek: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      });
      setFormData({ time: "08:00", action: "on" });
      setShowForm(false);
    }
  };

  return (
    <motion.div
      className="rounded-lg border border-border bg-secondary/30 p-4 space-y-3"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <h4 className="text-sm font-semibold">Schedules</h4>
        </div>
        <motion.button
          onClick={() => setShowForm(!showForm)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-1 px-2 py-1 rounded-md bg-primary/20 text-primary hover:bg-primary/30 text-xs font-medium"
        >
          <Plus className="w-3 h-3" />
          Add
        </motion.button>
      </div>

      {/* Add Schedule Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="space-y-2 p-3 bg-background/50 rounded-lg border border-border/30"
        >
          <div className="flex gap-2">
            <Input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="h-8 text-xs"
            />
            <select
              value={formData.action}
              onChange={(e) =>
                setFormData({ ...formData, action: e.target.value as "on" | "off" })
              }
              className="px-2 h-8 text-xs rounded-md border border-border bg-background"
            >
              <option value="on">Turn ON</option>
              <option value="off">Turn OFF</option>
            </select>
          </div>

          <div className="flex gap-1">
            <Button
              onClick={handleAddSchedule}
              size="sm"
              className="flex-1 h-7 text-xs"
            >
              Add Schedule
            </Button>
            <Button
              onClick={() => setShowForm(false)}
              variant="outline"
              size="sm"
              className="h-7 text-xs"
            >
              Cancel
            </Button>
          </div>
        </motion.div>
      )}

      {/* Schedules List */}
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {schedules.length > 0 ? (
          schedules.map((schedule) => (
            <motion.div
              key={schedule.id}
              className="flex items-center justify-between p-2 bg-background/50 rounded-lg border border-border/30 group"
              whileHover={{ backgroundColor: "hsl(var(--background) / 0.7)" }}
            >
              <div className="flex items-center gap-2 flex-1 min-w-0">
                <motion.input
                  type="checkbox"
                  checked={schedule.enabled}
                  onChange={(e) => onScheduleToggle?.(schedule.id, e.target.checked)}
                  className="w-3.5 h-3.5 cursor-pointer"
                  whileHover={{ scale: 1.1 }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground">{schedule.time}</p>
                  <Badge
                    variant={schedule.action === "on" ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {schedule.action.toUpperCase()}
                  </Badge>
                </div>
              </div>
              <motion.button
                onClick={() => onScheduleRemove?.(schedule.id)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3.5 h-3.5 text-destructive" />
              </motion.button>
            </motion.div>
          ))
        ) : (
          <p className="text-xs text-muted-foreground text-center py-2">No schedules</p>
        )}
      </div>
    </motion.div>
  );
}

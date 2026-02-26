import { FileText } from "lucide-react";

const logs = [
  { time: "14:32:01", level: "INFO", message: "AC turned ON in Bedroom 1", device: "br1-ac" },
  { time: "14:28:15", level: "WARN", message: "Gas sensor spike detected in Kitchen", device: "k-gas" },
  { time: "14:25:00", level: "INFO", message: "Automation rule 'Sunset Light' triggered", device: "system" },
  { time: "14:20:30", level: "INFO", message: "Fan speed changed to 3 in Living Room", device: "lr-fan" },
  { time: "14:15:00", level: "ERROR", message: "Bedroom 2 POP LED offline", device: "br2-led" },
  { time: "14:10:45", level: "INFO", message: "Geyser timer completed in Washroom 1", device: "w1-geyser" },
  { time: "14:05:22", level: "INFO", message: "Motion detected on Balcony 1", device: "b1-motion" },
  { time: "13:58:00", level: "INFO", message: "OTA update completed for all fan controllers", device: "system" },
];

const levelColors: Record<string, string> = {
  INFO: "text-primary",
  WARN: "text-warning",
  ERROR: "text-destructive",
};

export default function LogsReports() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Logs & Reports</h1>
        <p className="text-sm text-muted-foreground mt-1">System event log</p>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="divide-y divide-border">
          {logs.map((log, i) => (
            <div key={i} className="px-4 py-3 flex items-center gap-4 hover:bg-secondary/30 transition-colors">
              <span className="text-xs mono text-muted-foreground w-20 shrink-0">{log.time}</span>
              <span className={`text-[10px] font-bold mono w-12 ${levelColors[log.level]}`}>{log.level}</span>
              <span className="text-sm text-foreground flex-1">{log.message}</span>
              <span className="text-[10px] mono text-muted-foreground hidden sm:block">{log.device}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

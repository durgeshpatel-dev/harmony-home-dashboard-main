import { dummyDevices } from "@/data/smart-home-data";
import { Cpu, Wifi, WifiOff, RefreshCw, Upload } from "lucide-react";

export default function DeviceManagement() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Device Management</h1>
          <p className="text-sm text-muted-foreground mt-1">{dummyDevices.length} devices registered</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
          + Add Device
        </button>
      </div>

      <div className="space-y-2">
        {dummyDevices.map(device => (
          <div key={device.id} className="glass-card p-4 flex items-center gap-4">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${device.online ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive"}`}>
              {device.online ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{device.name}</p>
              <p className="text-[11px] text-muted-foreground">{device.room} • <span className="mono">{device.mac}</span></p>
            </div>
            <span className="text-[10px] text-muted-foreground mono hidden sm:block">v{device.firmware}</span>
            <div className="flex gap-1">
              <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors" title="OTA Update">
                <Upload className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors" title="Restart">
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

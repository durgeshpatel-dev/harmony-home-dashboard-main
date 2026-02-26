import { Switch } from "@/components/ui/switch";
import { Settings, Wifi, Database, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function SystemSettings() {
  const [ssl, setSsl] = useState(true);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-foreground">System Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Configure your smart home system</p>
      </div>

      <div className="space-y-4">
        {/* MQTT */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4">
            <Settings className="w-4 h-4 text-primary" />
            MQTT Broker
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground">Broker Address</label>
              <input className="w-full mt-1 px-3 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground mono" defaultValue="mqtt://192.168.1.100:1883" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Client ID</label>
              <input className="w-full mt-1 px-3 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground mono" defaultValue="rpi5-edge-server" />
            </div>
          </div>
        </div>

        {/* WiFi */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4">
            <Wifi className="w-4 h-4 text-primary" />
            WiFi Configuration
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted-foreground">SSID</label>
              <input className="w-full mt-1 px-3 py-2 bg-secondary border border-border rounded-lg text-sm text-foreground" defaultValue="SmartHome_5G" />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">Signal Strength</label>
              <p className="mt-1 px-3 py-2 text-sm text-success mono">Excellent (-32 dBm)</p>
            </div>
          </div>
        </div>

        {/* Backup */}
        <div className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground flex items-center gap-2 mb-4">
            <Database className="w-4 h-4 text-primary" />
            Backup & Restore
          </h3>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">Create Backup</button>
            <button className="px-4 py-2 rounded-lg bg-secondary text-foreground text-sm font-medium border border-border">Restore</button>
          </div>
        </div>

        {/* SSL */}
        <div className="glass-card p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <div>
              <p className="text-sm font-medium text-foreground">Enable SSL/TLS</p>
              <p className="text-xs text-muted-foreground">Encrypt all MQTT communications</p>
            </div>
          </div>
          <Switch checked={ssl} onCheckedChange={setSsl} />
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { energyData } from "@/data/smart-home-data";
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Zap, TrendingUp, AlertTriangle, Download } from "lucide-react";

const totalToday = energyData.roomUsage.reduce((s, r) => s + r.kwh, 0);
const avgDaily = (energyData.weekly.reduce((s, d) => s + d.kwh, 0) / 7).toFixed(1);
const monthlyTotal = energyData.monthly[energyData.monthly.length - 1]?.kwh ?? 0;

const customTooltipStyle = {
  backgroundColor: "hsl(222 44% 9%)",
  border: "1px solid hsl(222 30% 16%)",
  borderRadius: "8px",
  padding: "8px 12px",
  color: "hsl(210 40% 92%)",
  fontSize: "12px",
};

export default function EnergyMonitoring() {
  const [period, setPeriod] = useState<"daily" | "weekly" | "monthly">("daily");

  const trendData = period === "daily" ? energyData.daily : period === "weekly" ? energyData.weekly : energyData.monthly;
  const xKey = period === "daily" ? "time" : period === "weekly" ? "day" : "month";
  const yKey = period === "daily" ? "power" : "kwh";

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Energy Monitoring</h1>
          <p className="text-sm text-muted-foreground mt-1">Track power consumption across your home</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-sm text-muted-foreground hover:text-foreground border border-border transition-colors">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <Zap className="w-4 h-4 text-warning" />
            <span>Today&apos;s Usage</span>
          </div>
          <p className="text-2xl font-bold mono text-foreground">{totalToday.toFixed(1)} kWh</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span>Avg. Daily</span>
          </div>
          <p className="text-2xl font-bold mono text-foreground">{avgDaily} kWh</p>
        </div>
        <div className="stat-card">
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <AlertTriangle className="w-4 h-4 text-destructive" />
            <span>This Month</span>
          </div>
          <p className="text-2xl font-bold mono text-foreground">{monthlyTotal} kWh</p>
        </div>
      </div>

      {/* Real-time Power Chart */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">Power Consumption</h3>
          <div className="flex gap-1">
            {(["daily", "weekly", "monthly"] as const).map(p => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  period === p ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={trendData}>
            <defs>
              <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(187, 80%, 48%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(187, 80%, 48%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 16%)" />
            <XAxis dataKey={xKey} tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 11 }} axisLine={false} />
            <YAxis tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 11 }} axisLine={false} />
            <Tooltip contentStyle={customTooltipStyle} />
            <Area type="monotone" dataKey={yKey} stroke="hsl(187, 80%, 48%)" fill="url(#colorPower)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Room-wise Bar Chart */}
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">Room-wise Energy Usage (Today)</h3>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={energyData.roomUsage}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 16%)" />
            <XAxis dataKey="room" tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 10 }} axisLine={false} />
            <YAxis tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 11 }} axisLine={false} />
            <Tooltip contentStyle={customTooltipStyle} />
            <Bar dataKey="kwh" fill="hsl(160, 60%, 45%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

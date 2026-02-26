import { automationRules } from "@/data/smart-home-data";
import { Switch } from "@/components/ui/switch";
import { GitBranch, Plus } from "lucide-react";
import { useState } from "react";

export default function AutomationRules() {
  const [rules, setRules] = useState(automationRules);

  const toggleRule = (id: number) => {
    setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Automation Rules</h1>
          <p className="text-sm text-muted-foreground mt-1">IF condition → THEN action</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity">
          <Plus className="w-4 h-4" />
          New Rule
        </button>
      </div>

      <div className="space-y-3">
        {rules.map(rule => (
          <div key={rule.id} className={`glass-card p-4 flex items-center gap-4 transition-all ${rule.enabled ? "border-primary/20" : "opacity-60"}`}>
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${rule.enabled ? "bg-primary/15 text-primary" : "bg-secondary text-muted-foreground"}`}>
              <GitBranch className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{rule.name}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                <span className="text-primary">IF</span> {rule.condition} → <span className="text-accent">THEN</span> {rule.action}
              </p>
              <p className="text-[10px] text-muted-foreground/70 mt-0.5">{rule.room}</p>
            </div>
            <Switch checked={rule.enabled} onCheckedChange={() => toggleRule(rule.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}

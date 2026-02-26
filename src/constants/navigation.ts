/**
 * Navigation Configuration
 */

import { Home, Layers, Zap, GitBranch, Shield, Cpu, FileText, Users, Settings, Clock } from "lucide-react";

export const SIDEBAR_ITEMS = [
  { title: "Home Overview", url: "/", icon: Home },
  { title: "Room Controls", url: "/rooms", icon: Layers },
  { title: "Energy Monitoring", url: "/energy", icon: Zap },
  { title: "Automation Rules", url: "/automation", icon: GitBranch },
  { title: "Scheduling", url: "/scheduling", icon: Clock },
  { title: "Security & Safety", url: "/security", icon: Shield },
  { title: "Device Management", url: "/devices", icon: Cpu },
  { title: "Logs & Reports", url: "/logs", icon: FileText },
  { title: "User Management", url: "/users", icon: Users },
  { title: "System Settings", url: "/settings", icon: Settings },
  { title: "About", url: "/about", icon: FileText },
];

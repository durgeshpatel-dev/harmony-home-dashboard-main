import { Wifi, Shield, Bell, User } from "lucide-react";
import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";

export function TopNavbar() {
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const userRef = useRef<HTMLDivElement | null>(null);

  return (
    <header className="h-16 bg-card/60 backdrop-blur-xl border-b border-border flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <h2 className="text-lg font-bold bg-gradient-to-r from-primary via-cyan-400 to-blue-500 bg-clip-text text-transparent hidden md:block">Smart Home Dashboard</h2>
        <span className="text-xs text-muted-foreground mono hidden lg:block">2BHK • Raspberry Pi 5 • MQTT</span>
      </div>

      <div className="flex items-center gap-3 relative">
        {/* Internet Status */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-success/10 text-success text-xs font-medium">
          <Wifi className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Online</span>
        </div>

        {/* Security */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-medium">
          <Shield className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Secured</span>
        </div>

        {/* Notifications */}
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className="relative p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-warning rounded-full" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2 pl-3 border-l border-border relative" ref={userRef}>
          <button
            onClick={() => setUserOpen((s) => !s)}
            className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center focus:outline-none"
            aria-expanded={userOpen}
          >
            <User className="w-4 h-4 text-primary" />
          </button>

          <div className="hidden md:block">
            <p className="text-xs font-medium text-foreground">HET DHARSANDIYA</p>
            <p className="text-[10px] text-muted-foreground">het@autoverse.ai</p>
          </div>

          <AnimatePresence>
            {userOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-44 bg-card border border-border rounded-md shadow-lg py-2 z-50"
              >
                <Link to="/users" className="block px-4 py-2 text-sm text-foreground hover:bg-secondary">
                  Profile
                </Link>
                <Link to="/settings" className="block px-4 py-2 text-sm text-foreground hover:bg-secondary">
                  Settings
                </Link>
                <Link to="/about" className="block px-4 py-2 text-sm text-foreground hover:bg-secondary">
                  About
                </Link>
                <button className="w-full text-left px-4 py-2 text-sm text-foreground hover:bg-secondary">Logout</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

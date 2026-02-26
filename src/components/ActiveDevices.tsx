import { motion, AnimatePresence } from "framer-motion";
import { DeviceState, dummyDevices } from "@/data/smart-home-data";
import { DeviceCard } from "./DeviceCard";
import { useState, useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Search, Filter } from "lucide-react";
import { Badge } from "./ui/badge";

interface ActiveDevicesProps {
  devices?: DeviceState[];
  onDeviceToggle?: (deviceId: string) => void;
  onDeviceValueChange?: (deviceId: string, value: number) => void;
}

type FilterTab = "all" | "active" | "inactive" | "offline";
type DeviceType = DeviceState["type"];

export function ActiveDevices({
  devices = dummyDevices,
  onDeviceToggle,
  onDeviceValueChange,
}: ActiveDevicesProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [deviceTypeFilter, setDeviceTypeFilter] = useState<DeviceType | "all">("all");

  // Get unique device types
  const deviceTypes = useMemo(() => {
    const types = new Set(devices.map((d) => d.type));
    return Array.from(types) as DeviceType[];
  }, [devices]);

  // Filter devices based on search and tabs
  const filteredDevices = useMemo(() => {
    let filtered = devices;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (d) =>
          d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          d.room.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply type filter
    if (deviceTypeFilter !== "all") {
      filtered = filtered.filter((d) => d.type === deviceTypeFilter);
    }

    // Apply tab filter
    switch (filterTab) {
      case "active":
        return filtered.filter((d) => d.isOn && d.online);
      case "inactive":
        return filtered.filter((d) => !d.isOn);
      case "offline":
        return filtered.filter((d) => !d.online);
      default:
        return filtered;
    }
  }, [devices, searchQuery, filterTab, deviceTypeFilter]);

  const stats = {
    total: devices.length,
    active: devices.filter((d) => d.isOn && d.online).length,
    inactive: devices.filter((d) => !d.isOn).length,
    offline: devices.filter((d) => !d.online).length,
  };

  const handleToggle = (deviceId: string) => {
    onDeviceToggle?.(deviceId);
  };

  const handleValueChange = (deviceId: string, value: number) => {
    onDeviceValueChange?.(deviceId, value);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-4"
    >
      {/* Header with Stats */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-foreground">All Devices</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Manage and monitor all your smart home devices
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Badge variant="outline">{stats.total} Total</Badge>
          <Badge className="bg-green-500/10 text-green-700">{stats.active} Active</Badge>
          <Badge className="bg-yellow-500/10 text-yellow-700">{stats.inactive} Off</Badge>
          <Badge className="bg-red-500/10 text-red-700">{stats.offline} Offline</Badge>
        </div>
      </div>

      {/* Search Bar */}
      <motion.div
        className="relative"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search devices by name or room..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 h-10 bg-secondary/50"
        />
      </motion.div>

      {/* Filter Tabs */}
      <Tabs value={filterTab} onValueChange={(v) => setFilterTab(v as FilterTab)} className="w-full">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <TabsList className="grid w-full max-w-md grid-cols-4">
            <TabsTrigger value="all" className="text-xs">
              All ({stats.total})
            </TabsTrigger>
            <TabsTrigger value="active" className="text-xs">
              Active ({stats.active})
            </TabsTrigger>
            <TabsTrigger value="inactive" className="text-xs">
              Off ({stats.inactive})
            </TabsTrigger>
            <TabsTrigger value="offline" className="text-xs">
              Offline ({stats.offline})
            </TabsTrigger>
          </TabsList>

          {/* Device Type Filter */}
          <div className="flex-1 flex gap-2 overflow-x-auto pb-2">
            <button
              onClick={() => setDeviceTypeFilter("all")}
              className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                deviceTypeFilter === "all"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
              }`}
            >
              All Types
            </button>
            {deviceTypes.map((type) => (
              <button
                key={type}
                onClick={() => setDeviceTypeFilter(type)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-all capitalize ${
                  deviceTypeFilter === type
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Devices Grid */}
        <TabsContent value={filterTab} className="mt-4">
          <AnimatePresence mode="wait">
            {filteredDevices.length > 0 ? (
              <motion.div
                key={`${filterTab}-${deviceTypeFilter}`}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <AnimatePresence>
                  {filteredDevices.map((device) => (
                    <DeviceCard
                      key={device.id}
                      device={device}
                      onToggle={handleToggle}
                      onValueChange={handleValueChange}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">No devices found</h3>
                <p className="text-sm text-muted-foreground max-w-sm">
                  Try adjusting your search filters or device type selection
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </TabsContent>
      </Tabs>

      {/* Quick Stats Section */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {[
          { label: "Total", value: stats.total, color: "text-blue-500" },
          { label: "Active", value: stats.active, color: "text-green-500" },
          { label: "Inactive", value: stats.inactive, color: "text-yellow-500" },
          { label: "Offline", value: stats.offline, color: "text-red-500" },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            className="p-3 rounded-lg bg-secondary/30 border border-border text-center"
            whileHover={{ scale: 1.02 }}
          >
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}

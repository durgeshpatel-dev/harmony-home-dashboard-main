import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/DashboardLayout";
import HomeOverview from "@/pages/HomeOverview";
import RoomControls from "@/pages/RoomControls";
import EnergyMonitoring from "@/pages/EnergyMonitoring";
import AutomationRules from "@/pages/AutomationRules";
import Scheduling from "@/pages/Scheduling";
import SecuritySafety from "@/pages/SecuritySafety";
import DeviceManagement from "@/pages/DeviceManagement";
import LogsReports from "@/pages/LogsReports";
import UserManagement from "@/pages/UserManagement";
import SystemSettings from "@/pages/SystemSettings";
import NotFound from "@/pages/NotFound";
import About from "@/pages/About";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <DashboardLayout>
          <Routes>
            <Route path="/" element={<HomeOverview />} />
            <Route path="/rooms" element={<RoomControls />} />
            <Route path="/energy" element={<EnergyMonitoring />} />
            <Route path="/automation" element={<AutomationRules />} />
            <Route path="/scheduling" element={<Scheduling />} />
            <Route path="/security" element={<SecuritySafety />} />
            <Route path="/devices" element={<DeviceManagement />} />
            <Route path="/logs" element={<LogsReports />} />
            <Route path="/users" element={<UserManagement />} />
            <Route path="/settings" element={<SystemSettings />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </DashboardLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

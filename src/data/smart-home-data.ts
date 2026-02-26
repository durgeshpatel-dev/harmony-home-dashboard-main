/**
 * Mock Data for Smart Home Dashboard
 * TODO: Replace with real API calls when backend is ready
 */

import { DeviceState, Alert, AutomationRule, EnergyData } from '@/types';

// Re-export sidebar items from constants
export { SIDEBAR_ITEMS as sidebarItems } from '@/constants';
export { ROOMS as rooms } from '@/constants';
export type { RoomName } from '@/types';

export const dummyDevices: DeviceState[] = [
  // Living Room
  { id: "lr-fan", name: "Ceiling Fan", room: "Living Room", type: "fan", isOn: true, value: 3, online: true, firmware: "2.1.4", mac: "A4:CF:12:8B:3E:01" },
  { id: "lr-ac", name: "AC", room: "Living Room", type: "ac", isOn: true, value: 24, extra: { mode: "Cool" }, online: true, firmware: "3.0.1", mac: "A4:CF:12:8B:3E:02" },
  { id: "lr-lamp", name: "Main Lamp", room: "Living Room", type: "light", isOn: true, value: 80, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:03" },
  { id: "lr-led", name: "POP LED Strip", room: "Living Room", type: "led", isOn: true, value: 60, extra: { color: "#00d4ff" }, online: true, firmware: "1.2.0", mac: "A4:CF:12:8B:3E:04" },
  { id: "lr-chand", name: "Chandelier", room: "Living Room", type: "light", isOn: false, value: 0, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:05" },
  { id: "lr-curtain", name: "Smart Curtain", room: "Living Room", type: "curtain", isOn: true, value: 65, online: true, firmware: "1.0.8", mac: "A4:CF:12:8B:3E:06" },
  { id: "lr-tv", name: "TV Smart Plug", room: "Living Room", type: "plug", isOn: true, online: true, firmware: "2.0.0", mac: "A4:CF:12:8B:3E:07" },

  // Bedroom 1
  { id: "br1-fan", name: "Ceiling Fan", room: "Bedroom 1", type: "fan", isOn: true, value: 4, online: true, firmware: "2.1.4", mac: "A4:CF:12:8B:3E:10" },
  { id: "br1-ac", name: "AC", room: "Bedroom 1", type: "ac", isOn: false, value: 22, extra: { mode: "Auto" }, online: true, firmware: "3.0.1", mac: "A4:CF:12:8B:3E:11" },
  { id: "br1-light", name: "Main Light", room: "Bedroom 1", type: "light", isOn: true, value: 100, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:12" },
  { id: "br1-bedlamp", name: "Bedside Lamp", room: "Bedroom 1", type: "light", isOn: false, value: 0, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:13" },
  { id: "br1-led", name: "POP LED", room: "Bedroom 1", type: "led", isOn: false, value: 0, extra: { color: "#ff6b00" }, online: true, firmware: "1.2.0", mac: "A4:CF:12:8B:3E:14" },
  { id: "br1-curtain", name: "Curtain", room: "Bedroom 1", type: "curtain", isOn: false, value: 0, online: true, firmware: "1.0.8", mac: "A4:CF:12:8B:3E:15" },

  // Bedroom 2
  { id: "br2-fan", name: "Ceiling Fan", room: "Bedroom 2", type: "fan", isOn: false, value: 0, online: true, firmware: "2.1.4", mac: "A4:CF:12:8B:3E:20" },
  { id: "br2-ac", name: "AC", room: "Bedroom 2", type: "ac", isOn: false, value: 24, extra: { mode: "Cool" }, online: true, firmware: "3.0.1", mac: "A4:CF:12:8B:3E:21" },
  { id: "br2-light", name: "Main Light", room: "Bedroom 2", type: "light", isOn: false, value: 0, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:22" },
  { id: "br2-bedlamp", name: "Bedside Lamp", room: "Bedroom 2", type: "light", isOn: false, value: 0, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:23" },
  { id: "br2-led", name: "POP LED", room: "Bedroom 2", type: "led", isOn: false, value: 0, extra: { color: "#a855f7" }, online: false, firmware: "1.2.0", mac: "A4:CF:12:8B:3E:24" },
  { id: "br2-curtain", name: "Curtain", room: "Bedroom 2", type: "curtain", isOn: false, value: 0, online: true, firmware: "1.0.8", mac: "A4:CF:12:8B:3E:25" },

  // Kitchen
  { id: "k-light", name: "Main Light", room: "Kitchen", type: "light", isOn: true, value: 100, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:30" },
  { id: "k-exhaust", name: "Exhaust Fan", room: "Kitchen", type: "exhaust", isOn: false, online: true, firmware: "2.1.4", mac: "A4:CF:12:8B:3E:31" },
  { id: "k-ro", name: "RO Pump", room: "Kitchen", type: "pump", isOn: false, online: true, firmware: "1.0.3", mac: "A4:CF:12:8B:3E:32" },
  { id: "k-gas", name: "Gas Leak Sensor", room: "Kitchen", type: "sensor", isOn: true, extra: { level: "Safe" }, online: true, firmware: "2.5.0", mac: "A4:CF:12:8B:3E:33" },
  { id: "k-fridge", name: "Fridge Plug", room: "Kitchen", type: "plug", isOn: true, online: true, firmware: "2.0.0", mac: "A4:CF:12:8B:3E:34" },

  // Washrooms
  { id: "w1-light", name: "Light", room: "Washroom 1", type: "light", isOn: false, value: 0, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:40" },
  { id: "w1-exhaust", name: "Exhaust Fan", room: "Washroom 1", type: "exhaust", isOn: false, online: true, firmware: "2.1.4", mac: "A4:CF:12:8B:3E:41" },
  { id: "w1-geyser", name: "Geyser", room: "Washroom 1", type: "geyser", isOn: false, extra: { timer: 15 }, online: true, firmware: "1.8.0", mac: "A4:CF:12:8B:3E:42" },
  { id: "w1-motion", name: "Motion Sensor", room: "Washroom 1", type: "sensor", isOn: true, extra: { detected: false }, online: true, firmware: "2.5.0", mac: "A4:CF:12:8B:3E:43" },
  { id: "w2-light", name: "Light", room: "Washroom 2", type: "light", isOn: false, value: 0, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:44" },
  { id: "w2-exhaust", name: "Exhaust Fan", room: "Washroom 2", type: "exhaust", isOn: false, online: true, firmware: "2.1.4", mac: "A4:CF:12:8B:3E:45" },
  { id: "w2-geyser", name: "Geyser", room: "Washroom 2", type: "geyser", isOn: false, extra: { timer: 15 }, online: true, firmware: "1.8.0", mac: "A4:CF:12:8B:3E:46" },
  { id: "w2-motion", name: "Motion Sensor", room: "Washroom 2", type: "sensor", isOn: true, extra: { detected: true }, online: true, firmware: "2.5.0", mac: "A4:CF:12:8B:3E:47" },

  // Balconies
  { id: "b1-light", name: "Outdoor Light", room: "Balcony 1", type: "light", isOn: false, value: 0, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:50" },
  { id: "b1-pump", name: "Garden Pump", room: "Balcony 1", type: "pump", isOn: false, online: true, firmware: "1.0.3", mac: "A4:CF:12:8B:3E:51" },
  { id: "b1-motion", name: "Motion Sensor", room: "Balcony 1", type: "sensor", isOn: true, extra: { detected: false }, online: true, firmware: "2.5.0", mac: "A4:CF:12:8B:3E:52" },
  { id: "b2-light", name: "Outdoor Light", room: "Balcony 2", type: "light", isOn: true, value: 100, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:53" },
  { id: "b2-pump", name: "Garden Pump", room: "Balcony 2", type: "pump", isOn: false, online: true, firmware: "1.0.3", mac: "A4:CF:12:8B:3E:54" },
  { id: "b2-motion", name: "Motion Sensor", room: "Balcony 2", type: "sensor", isOn: true, extra: { detected: false }, online: true, firmware: "2.5.0", mac: "A4:CF:12:8B:3E:55" },

  // Dining Area
  { id: "d-light", name: "Dining Light", room: "Dining Area", type: "light", isOn: true, value: 70, online: true, firmware: "1.5.2", mac: "A4:CF:12:8B:3E:60" },
  { id: "d-fan", name: "Ceiling Fan", room: "Dining Area", type: "fan", isOn: true, value: 2, online: true, firmware: "2.1.4", mac: "A4:CF:12:8B:3E:61" },

  // Security & Safety Systems
  { id: "sec-door-main", name: "Main Door", room: "Living Room", type: "door", isOn: false, value: 0, extra: { locked: true }, online: true, firmware: "1.0.5", mac: "A4:CF:12:8B:3E:70" },
  { id: "sec-door-br1", name: "Bedroom 1 Door", room: "Bedroom 1", type: "door", isOn: false, value: 0, extra: { locked: true }, online: true, firmware: "1.0.5", mac: "A4:CF:12:8B:3E:71" },
  { id: "sec-door-br2", name: "Bedroom 2 Door", room: "Bedroom 2", type: "door", isOn: false, value: 0, extra: { locked: true }, online: true, firmware: "1.0.5", mac: "A4:CF:12:8B:3E:72" },
  { id: "sec-motion-lr", name: "Motion Detector LR", room: "Living Room", type: "sensor", isOn: true, extra: { type: "motion", detected: false }, online: true, firmware: "2.5.0", mac: "A4:CF:12:8B:3E:73" },
  { id: "sec-motion-br1", name: "Motion Detector BR1", room: "Bedroom 1", type: "sensor", isOn: true, extra: { type: "motion", detected: false }, online: true, firmware: "2.5.0", mac: "A4:CF:12:8B:3E:74" },
  { id: "sec-smoke-k", name: "Smoke Detector", room: "Kitchen", type: "smoke", isOn: true, value: 0, extra: { level: 0 }, online: true, firmware: "1.3.0", mac: "A4:CF:12:8B:3E:75" },
  { id: "sec-fire-k", name: "Fire Detector", room: "Kitchen", type: "fire", isOn: true, value: 0, extra: { level: 0 }, online: true, firmware: "1.3.0", mac: "A4:CF:12:8B:3E:76" },
  { id: "sec-siren-lr", name: "Security Siren", room: "Living Room", type: "siren", isOn: false, extra: { intensity: 0 }, online: true, firmware: "1.2.0", mac: "A4:CF:12:8B:3E:77" },
  { id: "sec-camera-lr", name: "Camera LR", room: "Living Room", type: "camera", isOn: false, extra: { recording: false }, online: true, firmware: "3.1.2", mac: "A4:CF:12:8B:3E:78" },
  { id: "sec-camera-entry", name: "Entry Camera", room: "Living Room", type: "camera", isOn: false, extra: { recording: false }, online: true, firmware: "3.1.2", mac: "A4:CF:12:8B:3E:79" },
];

export const energyData: EnergyData = {
  daily: [
    { time: "00:00", power: 1.2 }, { time: "02:00", power: 0.8 }, { time: "04:00", power: 0.6 },
    { time: "06:00", power: 1.5 }, { time: "08:00", power: 3.2 }, { time: "10:00", power: 2.8 },
    { time: "12:00", power: 4.1 }, { time: "14:00", power: 3.5 }, { time: "16:00", power: 2.9 },
    { time: "18:00", power: 4.8 }, { time: "20:00", power: 5.2 }, { time: "22:00", power: 3.1 },
  ],
  roomUsage: [
    { room: "Living Room", kwh: 8.5 }, { room: "Bedroom 1", kwh: 4.2 }, { room: "Bedroom 2", kwh: 1.8 },
    { room: "Kitchen", kwh: 6.3 }, { room: "Washrooms", kwh: 2.1 }, { room: "Balconies", kwh: 0.4 },
    { room: "Dining", kwh: 1.9 },
  ],
  weekly: [
    { day: "Mon", kwh: 22 }, { day: "Tue", kwh: 25 }, { day: "Wed", kwh: 19 },
    { day: "Thu", kwh: 28 }, { day: "Fri", kwh: 31 }, { day: "Sat", kwh: 35 },
    { day: "Sun", kwh: 27 },
  ],
  monthly: [
    { month: "Jan", kwh: 620 }, { month: "Feb", kwh: 580 }, { month: "Mar", kwh: 640 },
    { month: "Apr", kwh: 720 }, { month: "May", kwh: 850 }, { month: "Jun", kwh: 920 },
    { month: "Jul", kwh: 890 }, { month: "Aug", kwh: 860 }, { month: "Sep", kwh: 780 },
    { month: "Oct", kwh: 690 }, { month: "Nov", kwh: 610 }, { month: "Dec", kwh: 650 },
  ],
};

export const alerts: Alert[] = [
  { id: 1, type: "warning", message: "Kitchen gas sensor detected minor leak", time: "2 min ago", room: "Kitchen" },
  { id: 2, type: "info", message: "Bedroom 2 AC scheduled maintenance due", time: "1 hr ago", room: "Bedroom 2" },
  { id: 3, type: "success", message: "All firmware updates completed", time: "3 hrs ago", room: "System" },
  { id: 4, type: "warning", message: "High energy consumption detected", time: "5 hrs ago", room: "Living Room" },
  { id: 5, type: "info", message: "Motion detected on Balcony 1", time: "6 hrs ago", room: "Balcony 1" },
];

export const automationRules: AutomationRule[] = [
  { id: 1, name: "Auto Cool", condition: "Temperature > 30°C", action: "Turn ON AC", enabled: true, room: "Bedroom 1" },
  { id: 2, name: "Energy Save", condition: "No Motion 20 min", action: "Turn OFF Lights", enabled: true, room: "All Rooms" },
  { id: 3, name: "Sunset Light", condition: "After Sunset", action: "Turn ON Balcony Lights", enabled: true, room: "Balconies" },
  { id: 4, name: "Gas Safety", condition: "Gas Leak Detected", action: "Alert + Turn ON Exhaust", enabled: true, room: "Kitchen" },
  { id: 5, name: "Morning Routine", condition: "6:30 AM Daily", action: "Open Curtains + Turn ON Geyser", enabled: false, room: "Bedroom 1" },
  { id: 6, name: "Sleep Mode", condition: "11:00 PM Daily", action: "Dim Lights + Lock Doors", enabled: true, room: "All Rooms" },
];

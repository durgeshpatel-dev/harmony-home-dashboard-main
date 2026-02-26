/**
 * Device Type Definitions
 * Centralized type definitions for all IoT devices
 */

export type DeviceType = 
  | "light" 
  | "fan" 
  | "ac" 
  | "plug" 
  | "sensor" 
  | "curtain" 
  | "led" 
  | "geyser" 
  | "pump" 
  | "exhaust" 
  | "door" 
  | "smoke" 
  | "fire" 
  | "siren" 
  | "camera";

export type RoomName = 
  | "Living Room" 
  | "Bedroom 1" 
  | "Bedroom 2" 
  | "Kitchen"
  | "Washroom 1" 
  | "Washroom 2" 
  | "Balcony 1" 
  | "Balcony 2" 
  | "Dining Area";

export interface DeviceState {
  id: string;
  name: string;
  room: RoomName;
  type: DeviceType;
  isOn: boolean;
  value?: number;
  extra?: Record<string, any>;
  online: boolean;
  firmware?: string;
  mac?: string;
}

export interface ScheduledTask {
  id: string;
  deviceId: string;
  deviceName: string;
  date: string;
  time: string;
  action: "turn_on" | "turn_off";
  enabled: boolean;
}

export interface AutomationRule {
  id: number;
  name: string;
  condition: string;
  action: string;
  enabled: boolean;
  room: string;
}

export interface Alert {
  id: number;
  type: "warning" | "info" | "success";
  message: string;
  time: string;
  room: string;
}

/**
 * Application Configuration
 * Centralized configuration for the entire application
 */

export const APP_CONFIG = {
  name: 'Harmony Home Dashboard',
  version: '1.0.0',
  description: 'Smart Home IoT Control Dashboard',
  
  server: {
    port: 8080,
    host: 'localhost',
  },
  
  api: {
    // Future backend API endpoint
    baseUrl: process.env.VITE_API_URL || 'http://localhost:3000/api',
    timeout: 30000,
  },
  
  mqtt: {
    // Future MQTT broker config
    broker: process.env.VITE_MQTT_BROKER || 'mqtt://localhost:1883',
    clientId: 'harmony-dashboard',
  },
  
  features: {
    enableMockData: true,
    enableRealTimeSync: false,
    enableNotifications: true,
    enableAnimations: true,
  },
  
  theme: {
    defaultMode: 'dark',
    primaryColor: '#20d4e8',
  },
};

export default APP_CONFIG;

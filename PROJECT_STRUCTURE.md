# 🏠 Harmony Home Dashboard - IoT Smart Home Control System

## 📋 Project Overview

A modern, feature-rich IoT smart home dashboard built with **React**, **TypeScript**, and **Tailwind CSS**. Control and monitor 54+ smart devices across 9 rooms with real-time animations and energy tracking.

---

## ✨ Features

### 🎛️ Core Features
- **54 IoT Devices** - Lights, fans, ACs, sensors, cameras, and more
- **9 Smart Rooms** - Complete home automation coverage
- **Real-time Monitoring** - Live device status and energy consumption
- **Custom Animations** - Framer Motion animations for every device type
- **Energy Tracking** - Daily/Weekly/Monthly consumption charts
- **Automation Rules** - IF-THEN conditional automations
- **Scheduling** - Time-based device control
- **Security System** - Door locks, motion sensors, cameras
- **Multi-user Support** - User management interface
- **Responsive Design** - Works on all screen sizes

### 🎨 UI/UX
- Dark cyberpunk theme with glassmorphism
- Smooth animations and transitions
- Custom animated icons for all device types
- Real-time data visualization with Recharts
- Accessible components with Radix UI

---

## 🛠️ Tech Stack

### Frontend
- **React 18.3** - UI Framework
- **TypeScript 5.8** - Type Safety
- **Vite 5.4** - Build Tool
- **Tailwind CSS 3.4** - Styling
- **Framer Motion 12** - Animations
- **React Router 6** - Navigation
- **Recharts 2.15** - Data Visualization
- **shadcn/ui** - Component Library
- **React Query** - State Management

### Development Tools
- ESLint - Code Linting
- Vitest - Unit Testing
- TypeScript - Type Checking
- Bun/NPM - Package Management

---

## 📁 Project Structure

\`\`\`
harmony-home-dashboard/
├── src/
│   ├── features/              # Feature-based modules
│   │   ├── home/             # Home overview feature
│   │   ├── devices/          # Device management
│   │   ├── energy/           # Energy monitoring
│   │   ├── automation/       # Automation rules
│   │   └── security/         # Security & safety
│   │
│   ├── shared/               # Shared resources
│   │   ├── components/       # Reusable components
│   │   └── animations/       # Device animations
│   │
│   ├── components/           # UI Components
│   │   ├── ui/              # shadcn/ui components (40+)
│   │   ├── animated-icons/  # Device-specific animations
│   │   ├── DashboardLayout.tsx
│   │   ├── AppSidebar.tsx
│   │   └── DeviceCard.tsx
│   │
│   ├── pages/                # Route pages
│   │   ├── HomeOverview.tsx
│   │   ├── RoomControls.tsx
│   │   ├── EnergyMonitoring.tsx
│   │   ├── AutomationRules.tsx
│   │   ├── Scheduling.tsx
│   │   ├── SecuritySafety.tsx
│   │   ├── DeviceManagement.tsx
│   │   ├── LogsReports.tsx
│   │   ├── UserManagement.tsx
│   │   ├── SystemSettings.tsx
│   │   └── About.tsx
│   │
│   ├── types/                # TypeScript definitions
│   │   ├── device.types.ts
│   │   ├── energy.types.ts
│   │   └── index.ts
│   │
│   ├── constants/            # App constants
│   │   ├── rooms.ts
│   │   ├── navigation.ts
│   │   └── index.ts
│   │
│   ├── data/                 # Mock data (temp)
│   │   └── smart-home-data.ts
│   │
│   ├── hooks/                # Custom React hooks
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   │
│   ├── lib/                  # Utilities
│   │   └── utils.ts
│   │
│   ├── config/               # Configuration
│   │
│   ├── App.tsx               # Main app component
│   ├── main.tsx              # Entry point
│   └── index.css             # Global styles
│
├── public/                   # Static assets
├── package.json              # Dependencies
├── tsconfig.json            # TypeScript config
├── tailwind.config.ts       # Tailwind config
├── vite.config.ts           # Vite config
└── README.md                # This file
\`\`\`

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- npm, yarn, or bun

### Installation

\`\`\`bash
# Clone the repository
git clone <repository-url>
cd harmony-home-dashboard-main

# Install dependencies
npm install
# or
bun install

# Start development server
npm run dev
# or
bun dev
\`\`\`

The app will run on **http://localhost:8080**

### Build for Production

\`\`\`bash
# Build the app
npm run build

# Preview production build
npm run preview
\`\`\`

---

## 🎮 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server (port 8080) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests |
| `npm run test:watch` | Run tests in watch mode |

---

## 🏡 Supported Devices

### Device Types (54 Total)
- **Lights** (14) - Main lights, bedside lamps, outdoor
- **Fans** (5) - Ceiling fans with speed control
- **Air Conditioners** (4) - Temperature & mode control
- **LED Strips** (4) - RGB color control
- **Smart Curtains** (4) - Position control
- **Geysers** (2) - Timer-based heating
- **Sensors** (8) - Motion, gas leak detection
- **Smart Plugs** (3) - Binary on/off
- **Exhaust Fans** (3)
- **Water Pumps** (3)
- **Door Locks** (3)
- **Security** (3) - Smoke/fire detectors, siren
- **Cameras** (2)

### Rooms
- Living Room (7 devices)
- Bedroom 1 (6 devices)
- Bedroom 2 (6 devices)
- Kitchen (5 devices)
- Washroom 1 (4 devices)
- Washroom 2 (4 devices)
- Balcony 1 (3 devices)
- Balcony 2 (3 devices)
- Dining Area (2 devices)

---

## 🎯 Key Pages

| Page | Route | Description |
|------|-------|-------------|
| Home Overview | `/` | Dashboard with stats, alerts, active devices |
| Room Controls | `/rooms` | Control devices by room |
| Energy Monitoring | `/energy` | Power consumption charts & analytics |
| Automation Rules | `/automation` | IF-THEN automation rules |
| Scheduling | `/scheduling` | Time-based device scheduling |
| Security & Safety | `/security` | Locks, sensors, cameras |
| Device Management | `/devices` | All devices with firmware info |
| Logs & Reports | `/logs` | Activity logs and reports |
| User Management | `/users` | Multi-user access control |
| System Settings | `/settings` | App configuration |

---

## 🔌 Backend Integration (Future)

Currently, this is a **frontend-only prototype** with mock data. To make it production-ready, implement:

### Required Backend Components
1. **API Server** - REST API for device control
2. **Database** - PostgreSQL/MongoDB for persistence
3. **MQTT Broker** - IoT device communication
4. **WebSocket Server** - Real-time updates
5. **Authentication** - JWT-based user auth
6. **Hardware Integration** - ESP32/ESP8266 firmware

### Architecture Recommendation
\`\`\`
Frontend (React) 
    ↕ HTTP/WebSocket
Backend API (Node.js/Python)
    ↕ MQTT
IoT Devices (ESP32)
    ↕ WiFi
Smart Home Hardware
\`\`\`

---

## 🎨 Design System

### Color Palette
- **Primary**: Cyan/Teal `#20d4e8`
- **Background**: Dark Blue `#0a0f1e`
- **Secondary**: Slate Gray
- **Accent**: Green/Teal
- **Warning**: Orange
- **Success**: Green
- **Destructive**: Red

### Typography
- **Sans**: Inter (300-800)
- **Mono**: JetBrains Mono (400, 500)

---

## 📊 Current Status

| Component | Status | Completeness |
|-----------|--------|--------------|
| Frontend UI | ✅ Complete | 95% |
| Animations | ✅ Complete | 100% |
| Routing | ✅ Complete | 100% |
| Design System | ✅ Complete | 100% |
| Backend | ❌ Not Implemented | 0% |
| IoT Integration | ❌ Not Implemented | 0% |
| Authentication | ❌ Not Implemented | 0% |

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 🔗 Links

- **Built with**: [Lovable.dev](https://lovable.dev)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com)
- **Icons**: [Lucide React](https://lucide.dev)
- **Charts**: [Recharts](https://recharts.org)

---

## 📧 Contact

For questions or suggestions, please open an issue.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**

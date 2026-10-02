# Stock & Scale (AgriBid)

An AI & IoT-enabled agricultural marketplace platform designed to modernize and digitize farm-to-buyer trading.

## 📖 Overview
Stock & Scale bridges the gap between physical produce verification and digital trading, bringing transparency, speed, and fairness to agricultural supply chains. 

Its core innovation is the **Automated Grading Box**—a physical hardware kiosk. Instead of relying on manual quality reviewers, a farmer visits a nearby grading box, authenticates securely, and places a produce sample inside. The box uses simulated IoT sensors (moisture, weight, scale) and AI camera analysis to instantly generate a verified, tamper-proof **Quality Report (Grade A/B/C)**.

Once graded, the produce is immediately published to a live digital marketplace where registered buyers and mills can view the verified IoT reports and purchase the lot via **Live Auctions, Fixed Price, or Direct Negotiation**.

## 🏗️ Project Architecture & Flow
This project is currently a **fully interactive static frontend prototype**, designed to demonstrate the complete end-to-end flow without requiring a live backend or physical hardware.

The architecture is split into three main experiences:
1. **Farmer Dashboard**: A web interface for farmers to track sales, view AI grading reports, and locate physical kiosks.
2. **Hardware Kiosk Demo (`/farmer/grading-box`)**: A standalone, full-screen UI that simulates the touchscreen interface of the physical Grading Box hardware. It uses a 9-step wizard to simulate fingerprint scanning, sensor calibration, AI image analysis, and final grading.
3. **Live Marketplace (Buyer Side)**: A dynamic marketplace where buyers browse IoT-verified listings. It features a simulated live bidding engine using local state and timeouts to mimic real competitor bids, dynamic pricing, and countdown timers.

## 🛠️ Technology Stack

### 🖥️ Frontend (Client-Side)
| Technology | Purpose | Why it was used |
| :--- | :--- | :--- |
| **React 19** | Core UI Library | For building a modular, component-driven user interface. |
| **Vite** | Build Tool | Extremely fast Hot Module Replacement (HMR) and optimized production builds. |
| **TypeScript** | Language | Provides strict static typing, catching errors at compile time and improving code reliability. |
| **Tailwind CSS** | Styling | Utility-first CSS framework for rapid, highly customizable styling without writing custom CSS files. |
| **shadcn/ui & Radix UI** | UI Components | Provides unstyled, highly accessible base components (Cards, Dialogs, Buttons) that are styled with Tailwind. |
| **TanStack Router** | Navigation | Type-safe, file-based routing mechanism for React, ensuring broken links are caught at compile time. |
| **Leaflet & React-Leaflet** | Mapping | An open-source alternative to Google Maps used to display an interactive map of Grading Box locations. |
| **Leaflet Routing Machine** | Routing & Navigation | Uses the OSRM backend to draw accurate driving routes and calculate distances from the farmer to the grading box. |
| **Custom i18n Context** | Localization | Custom built React Context to handle real-time language switching (English, Hindi, Marathi) across the entire platform. |

### ⚙️ Backend (Data Simulation & Logic)
*Note: Because this project is built as a static demonstration prototype, there is no physical backend server (like Node.js or Python) or real database (like PostgreSQL). Instead, backend functionality is heavily simulated on the frontend.*

| Technology/Method | Purpose | How it works in this project |
| :--- | :--- | :--- |
| **React Context API (`AppContext`)** | Global State / Database | Acts as the central "database" for the application, storing listings, user data, transactions, and hardware statuses in memory. |
| **Static Seed Data (`seedData.ts`)** | Mock Database Records | Populates the application with highly realistic mock data (farmers, grading boxes, commodities, and bids) upon loading. |
| **Simulated REST / WebSocket Delays** | Async Operations | Uses JavaScript `setTimeout` and asynchronous functions to perfectly mimic network latency, AI processing times, and live-socket competitor bids during auctions. |
| **Browser LocalStorage** | Session Persistence | Stores light session data (like the selected Grading Box ID and current language preference) across page reloads. |

## 🚀 Running Locally

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open the provided local URL (usually `http://localhost:8081` or `http://localhost:5173`) in your browser.

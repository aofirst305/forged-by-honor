# 🏆 FORGED BY HONOR — The Wealth Operating System

**Financial Literacy, Asset Protection, and Micro-Trading for the Underserved. Powered by Pi Network.**

[![Pi Network](https://img.shields.io/badge/Pi_Network-Hackathon_2026-purple)](https://minepi.com)
[![React](https://img.shields.io/badge/Frontend-React-blue)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-green)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## 📖 Overview
**FORGED BY HONOR** is a mobile-first decentralized application (dApp) built on the Pi Network. It serves as a comprehensive **Wealth Operating System** designed for everyday people, veterans, and returning citizens who have been locked out of traditional banking.

The app bridges the gap between **education** and **execution**. Users learn financial discipline through a 100-part cinematic series (The *FORGED BY HONOR* Pilot) and immediately apply those skills using our built-in trading tools, asset protection templates, and digital catalog.

## 🚀 The Problem
The traditional financial system tracks your past, blocks your access (via SSN flags), and teaches you nothing about how money actually works. Millions are trapped in cycles of poverty because they lack access to:
1.  **Practical Education:** Real financial literacy (not textbook theory).
2.  **Execution Tools:** Access to micro-trading ($100 strategies) and asset building.
3.  **Asset Protection:** Legal structures (Trusts) to protect what they build.

## 💡 The Solution
**FORGED BY HONOR** solves this by combining a cinematic educational curriculum with an active execution dashboard, all secured by the Pi Network's identity and payment rails.

### Key Features:
*   🎬 **Cinematic Education:** Watch the 100-Short movie *FORGED BY HONOR* directly in the app. Learn the "6-Month High/Low" Forex math, Futures tick values, and Crypto risk management by watching real people do it.
*   📈 **The Dock (Execution):** An interactive scanner for Forex, Options, Futures, and Crypto. It enforces risk management (R:R > 1:2) before a user can even place a paper trade.
*   🛡️ **Asset Protection:** Built-in templates for Trust EINs, Service-for-Service agreements, and safe banking practices.
*   🎵 **The Catalog:** A digital storefront featuring a 1,250-track music catalog and physical merchandise (like the *DO IT 4 DADE* collection), purchasable entirely with Pi.

## 🔗 Pi Network Integration
This application heavily utilizes the Pi SDK for a seamless Web3 experience.

### 1. Identity Verification (`Pi.authenticate`)
We use Pi's decentralized identity to bypass traditional, biased credit checks. When a user logs in, the frontend calls `window.Pi.authenticate()`. The backend verifies the `accessToken` against the Pi Platform API (`GET /v2/me`) to ensure the user is a real Pioneer.

### 2. In-App Payments (`Pi.createPayment`)
Users can purchase merchandise, digital courses, and trading tools using Pi. We have implemented the complete server-side approval and completion flow:
*   **Frontend:** `window.Pi.createPayment(data, callbacks)` initiates the transaction.
*   **Backend (`/approve`):** Approves the payment ID within the 60-second window.
*   **Backend (`/complete`):** Verifies the transaction `txid` on the Pi Blockchain via the Horizon API before unlocking the digital asset.

## 🛠️ Tech Stack
*   **Frontend:** React (Next.js), Pi SDK (`window.Pi`)
*   **Backend:** Node.js, Express
*   **Database:** PostgreSQL (or MongoDB)
*   **Blockchain:** Pi Network (Mainnet/Sandbox)

## 💻 Local Development Setup

### Prerequisites
*   Node.js (v18+)
*   A Pi Network Developer Account (for API Keys)

### Installation

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/yourusername/forged-by-honor.git
    cd forged-by-honor
    ```

2.  **Setup the Backend:**
    ```bash
    cd backend
    npm install
    ```
    Create a `.env` file in the `/backend` directory:
    ```env
    PORT=3000
    PI_API_KEY=your_pi_api_key_here
    DATABASE_URL=your_database_url
    ```

3.  **Setup the Frontend:**
    ```bash
    cd ../frontend
    npm install
    ```
    Create a `.env` file in the `/frontend` directory:
    ```env
    REACT_APP_API_URL=http://localhost:3000
    REACT_APP_PI_SANDBOX=true
    ```

4.  **Run the Application:**
    *   Start Backend: `cd backend && npm run dev`
    *   Start Frontend: `cd frontend && npm start`

## 🏛️ The Redland Reserve (Social Impact)
This app is not just a product; it's a movement. A portion of all Pi revenue and trading profits generated within the app is routed to the **F B HORNE TRUST** to fund the **Redland Reserve**—an agricultural and tiny-home community for veterans and returning citizens in Florida and Georgia.

## ⚖️ License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Built from zero. Powered by JusticeChain.*

# 🍽️ Eleven Madison Park - Digital Menu & Admin System

A premium, interactive, and fully responsive digital menu system designed for high-end dining experiences. Inspired by the Michelin-starred **Eleven Madison Park**, this application provides a sophisticated interface for customers to explore culinary selections and a comprehensive admin panel for staff to manage offerings in real-time.

---

## ✨ Features

### 📖 Customer Dining Menu
* **Dynamic Search & Filtering**: Instant search across course titles and ingredient descriptions.
* **Dietary Specificity**: Filter courses by tags such as `Vegan`, `Gluten-Free`, and `Gluten-Free Option`.
* **Category Auto-Scroll**: Fast navigation using a bottom tab bar that smoothly scrolls to the selected category section.
* **Availability Flags**: Real-time "Sold Out" badges and toggles to display only in-stock options.
* **Premium Typography & Visuals**: Gorgeous, high-resolution imagery and elegant layouts matching fine-dining aesthetics.

### ⚙️ Admin Dashboard
* **Secure Staff Authentication**: Clean login screen restricting controls to authorized staff (`admin@bistro.com` / `admin123`).
* **Real-time Restaurant Customization**: Edit the restaurant name and currency symbol on the fly.
* **Category Management (CRUD)**: Create, rename, and delete food categories complete with representative emojis.
* **Menu Item Control (CRUD)**: Create, edit, and delete items. Set descriptions, pricing, image URLs, sort orders, and dietary tag structures.
* **Instant Out-of-Stock Toggle**: Toggle availability switches instantly synced across user sessions.

### 🔄 Architecture & Synchronization
* **HTML5 LocalStorage Engine**: No complex server setup required; data persists locally inside the browser.
* **Event-Driven Reactivity**: Custom update events synchronize multi-window states instantly if multiple views or devices are open simultaneously.
* **Fully Responsive UI**: Mobile-first design focusing on QR-code tableside usage.

---

## 🛠️ Technology Stack

* **Core Framework**: React 18
* **Build Tooling**: Vite
* **Styling**: Modern CSS (featuring custom properties, flex-grid systems, glassmorphism, and premium hover animations)
* **Storage Engine**: HTML5 `localStorage` API with reactive custom dispatch events.

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed.

### Installation

1. Navigate to the project directory:
   ```bash
   cd "restaurant menu"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Launch the development server:
   ```bash
   npm run dev
   ```

4. Open the local link (usually `http://localhost:5173`) in your browser.

---

## 📂 Project Structure

```
restaurant-menu-system/
├── src/
│   ├── components/
│   │   ├── AdminDashboard.jsx  # Admin portal, configuration & items CRUD
│   │   ├── CustomerMenu.jsx    # Interactive guest menu & search filter UI
│   │   └── Login.jsx           # Staff authentication screen
│   ├── context/
│   │   └── DatabaseContext.jsx # LocalStorage CRUD operations & event sync
│   ├── App.jsx                 # Routing and Layout container
│   ├── index.css               # Styling system, variables, and typography
│   └── main.jsx                # React mount entrypoint
├── index.html                  # HTML structure
├── package.json                # Project configurations & scripts
└── vite.config.js              # Vite configuration
```

---

## 🔑 Staff Login Credentials

To access the admin dashboard, scroll to the bottom of the Customer Menu and click **Staff Access**:

* **Email**: `admin@bistro.com`
* **Password**: `admin123`

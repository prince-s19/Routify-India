<div align="center">

<img src="https://raw.githubusercontent.com/prince-s19/Routify-India/main/frontend/css/logo.png" width="60" alt="Routify India Logo" />

# 🗺️ Routify India

**A full-stack, Google Maps-inspired route planner built exclusively for India.**  
Find your way across the nation with turn-by-turn directions, multi-mode transport cost estimation, and pincode-based location lookup.

![GitHub stars](https://img.shields.io/github/stars/prince-s19/Routify-India?style=flat-square)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)
![Python](https://img.shields.io/badge/Backend-Python%20Flask-green?style=flat-square)
![JavaScript](https://img.shields.io/badge/Frontend-HTML%2FCSS%2FJS-yellow?style=flat-square)

</div>

---

## 📸 Preview

![Routify India - Chennai to Coimbatore route](preview.png)

> *Routing from Chennai to Coimbatore — 517 km, 6 hrs 37 mins, ₹3654 estimated fuel cost*

---

## ✨ Features

| Feature | Description |
|---|---|
| 🗺️ **Interactive Full-Screen Map** | Powered by Leaflet.js with Map, Satellite & Dark modes |
| 🔍 **Smart Autocomplete** | Location predictions restricted strictly to India via Geoapify |
| 📍 **Pincode Lookup** | Type any 6-digit Indian pincode to instantly resolve it to a named location |
| 🛣️ **Turn-by-Turn Directions** | Step-by-step navigation instructions drawn live on the map |
| 🚗 **Multi-Mode Transport** | Car, Bike, Bus, Walk — each with distance, time & cost calculations |
| 💰 **State-Aware Fuel Costs** | Fuel prices adjusted based on Indian state-level petrol rates |
| 🛣️ **Highway Detection** | Detects and badges national highway numbers (NH66, NH46, etc.) |
| 🔗 **Route Sharing** | One-click copy of a shareable route link to clipboard |
| 🌐 **Multi-Language UI** | English, Hindi, Tamil, Telugu, Kannada, and Malayalam |
| 📍 **GPS Locate Me** | Uses the browser's Geolocation API to detect your current position |
| ⇵ **Swap Locations** | Instantly reverse start and destination with one click |
| 🌙 **Dark Mode Map** | Premium dark-mode tile layer for night-time navigation |

---

## 🧠 DSA Concepts Applied

Routify India is built on real computer science principles — not just a map wrapper.

### 1. 🔗 Graph Theory & Shortest Path — Dijkstra's Algorithm
The routing engine (OSRM) represents every road in India as a **weighted directed graph** where:
- **Nodes** = road intersections and waypoints
- **Edges** = road segments with weights of distance/speed
- **Algorithm** = Multi-Level Dijkstra + Contraction Hierarchies for near-instant shortest path

This is the same algorithm behind Google Maps and Apple Maps routing.

### 2. 🌲 Spatial Indexing — R-Trees & Bounding Boxes
Leaflet.js renders thousands of geographic data points efficiently using **R-Trees** (spatial tree structures). When the user zooms or pans, only nodes within the current bounding box are queried — making map rendering an O(log n) spatial lookup instead of brute force O(n).

### 3. ⏳ Debouncing — Rate-Limiting Queue
Autocomplete search does not fire an API call on every single keystroke. A **debounce timer (300ms)** is applied:
```
User types → debounce timer resets → timer expires → single API call
```
This is a classic **queue-based time delay** pattern that prevents API rate-limit exhaustion.

### 4. 🗂️ Hash Maps — O(1) State Lookups
The transport cost module uses a **JavaScript object as a Hash Map** to store fuel prices per Indian state, delivering O(1) price lookups at runtime:
```js
const FUEL_PRICES = {
  "Maharashtra": 106.31,
  "Tamil Nadu": 102.63,
  "Delhi": 94.72,
  ...
}
```

### 5. 🔄 Pointer Swap — Constant Time Location Swap
The "Swap Locations" button is a classic **two-variable pointer swap** in O(1):
```js
[State.startCtx, State.endCtx] = [State.endCtx, State.startCtx];
```

### 6. 📐 Haversine Formula — Great-Circle Distance
Distances are validated using the **Haversine formula**, a spherical geometry algorithm that calculates the shortest distance between two latitude/longitude coordinates on the Earth's surface (accounting for Earth's curvature).

---

## 📁 File Structure

```
Routify_India/
│
├── 📂 backend/                   # Python Flask API server
│   ├── app.py                    # Main Flask app & API routes
│   ├── requirements.txt          # Python dependencies
│   ├── .env.example              # Template for environment variables
│   └── 📂 services/
│       ├── geocoder.py           # Geoapify + Pincode resolver
│       ├── router.py             # OSRM routing wrapper
│       └── transport.py          # Multi-mode cost calculator
│
├── 📂 frontend/                  # Static HTML/CSS/JS client
│   ├── index.html                # Main application shell
│   ├── 📂 css/
│   │   └── style.css             # All UI styling (Google Maps-inspired)
│   └── 📂 js/
│       ├── api.js                # Backend fetch wrapper
│       ├── map.js                # Leaflet map setup & controls
│       ├── search.js             # Autocomplete & pincode search logic
│       ├── transport.js          # Transport tab rendering
│       └── route.js              # Route drawing & result display
│
├── start.bat                     # One-click Windows launcher
├── start.sh                      # One-click Mac/Linux launcher
├── .gitignore                    # Excludes .env, venv, __pycache__
├── preview.png                   # App screenshot
└── README.md                     # This file
```

---

## 🛠️ Installation & Setup

### Prerequisites
- Python 3.8+
- Node.js (for `npx serve`)
- A free [Geoapify API key](https://myprojects.geoapify.com)

### Step 1 — Clone the Repository
```bash
git clone https://github.com/prince-s19/Routify-India.git
cd Routify-India
```

### Step 2 — Configure API Keys
```bash
# Copy the example env file
cp backend/.env.example backend/.env
```
Open `backend/.env` and add your key:
```env
GEOAPIFY_KEY=your_geoapify_key_here
FLASK_PORT=5000
```

### Step 3 — Start the Backend Server

**Windows:**
```cmd
.\start.bat
```
**Mac / Linux:**
```bash
bash start.sh
```
> The script automatically creates a Python virtual environment, installs all dependencies (Flask, Flask-CORS, requests, python-dotenv), and starts the server on `http://localhost:5000`.

### Step 4 — Open the Frontend
```bash
npx serve . -p 3000
```
Visit: **[http://localhost:3000/frontend/index.html](http://localhost:3000/frontend/index.html)**

---

## 🚀 Usage

1. **Type a start location** in the "Starting point" box — select from the dropdown.
2. **Type a destination** in the "Destination" box — select from the dropdown.
   > 💡 You can also type a 6-digit pincode directly instead of a city name!
3. Click **"Get Directions"**.
4. The route draws on the map with **A** and **B** markers.
5. Switch between **Car / Bike / Bus / Walk** tabs to see mode-specific cost & time.
6. Scroll the left panel to see step-by-step turn instructions.
7. Click **"🔗 Share Route"** to copy a link to your clipboard.
8. Click **"✕ Clear"** to reset and start a new route.

### Quick Routes (Popular Chips)
Click any quick chip below the search bars to instantly load a popular Indian route:
- Chennai → Coimbatore
- Mumbai → Pune
- Delhi → Agra
- Bengaluru → Mysuru
- Hyderabad → Vijayawada
- Kochi → Trivandrum

---

## 🔌 Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/autocomplete?q={query}` | Returns location suggestions for India |
| `GET` | `/api/pincode/{pincode}` | Resolves a 6-digit Indian pincode |
| `GET` | `/api/reverse-geocode?lat=&lon=` | Converts coordinates to a place name |
| `POST` | `/api/route` | Returns route geometry, steps & distance |
| `GET` | `/api/transport?distance_km=&duration_min=&state=` | Returns multi-mode transport cost breakdown |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Maps** | Leaflet.js 1.9.4 |
| **Backend** | Python 3, Flask, Flask-CORS |
| **Geocoding** | Geoapify Autocomplete API |
| **Routing** | OSRM (Open Source Routing Machine) |
| **Pincode** | India Post Pincode API |

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

**Developed with ❤️ for India**

👨‍💻 **Developer:** Prince S  
🔗 [github.com/prince-s19](https://github.com/prince-s19)

</div>

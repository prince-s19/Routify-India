# Routify India 🇮🇳

**Routify India** is a complete, full-stack India-only route planner that mimics the elegant, intuitive UI/UX of Google Maps. Designed entirely with HTML, CSS, JavaScript, and powered by a robust Python Flask backend, this app provides accurate distance/duration metrics, precise multi-mode transport calculations, and seamless map interactions!

---

## ⚡ Key Features
- **Interactive Full-Screen Map:** A responsive Leaflet.js UI styled precisely like modern mapping services, featuring standard, satellite, and dark-mode views.
- **Intelligent Autocomplete Searches:** Uses Geoapify APIs to predict locations strictly mapped to Indian territories.
- **Turn-by-Turn Navigation & Distance Metrics:** Calculates high-precision driving/riding routes, rendering the path smoothly via GeoJSON.
- **Pincode Lookup:** Type any 6-digit Indian pincode to instantly resolve it to its state and district.
- **Multi-Mode Transport Calculations:** Smartly estimates times and costs across Car, Bike, Bus, and Walking configurations.
- **State-based Cost Algorithms:** Determines fuel costs (₹/L) based accurately on distance and typical mileage approximations for real-world usability.
- **Shareable Links:** Effortless native clipboard sharing for routes.

---

## 🧠 Data Structures & Algorithms Used
Routify India relies on deeply integrated computer science algorithms and external data structures under the hood:

1. **Dijkstra's / Contraction Hierarchies (Routing Algorithm):**
   The Open Source Routing Machine (OSRM) acts as the workhorse for Route parsing. OSRM uses advanced variants of **Dijkstra's algorithm** (specifically Multi-Level Dijkstra and Contraction Hierarchies) to calculate the shortest mathematical path across millions of road nodes across India in less than a second. 

2. **GeoJSON & R-Trees (Spatial Data):**
   The frontend renders the map using `Leaflet.js`. The lines dynamically drawn onto the screen utilize GeoJSON structural graphs. Spatial querying tools (like Bounding Boxes) utilize **R-Trees** arrays to rapidly decide what geographic data should be rendered based on the user's current zoom and grid position.

3. **Debouncing Algorithms (Search Optimization):**
   To prevent API overload and rate-limiting when the user is typing, the Autocomplete searches run on strict **Time-Based Debouncing Queues**, halting arbitrary fetch requests and only utilizing API calls when the user pauses their stroke.

4. **Hash Maps & Graph State Management:**
   Global state structures dictate the interaction models, storing start/end coordinates efficiently within memory pointers, allowing instant 0(1) lookup swaps when the 'Reverse Route' toggle is clicked.

---

## 🛠️ Installation & Setup

1. **Clone or Download** this repository.
2. **Setup Free API Keys:**
   - Grab a free Geoapify token from [myprojects.geoapify.com](https://myprojects.geoapify.com)
3. **Configure Backend:**
   Open `backend/.env.example`, rename it to `.env`, and paste your key inside:
   ```env
   GEOAPIFY_KEY=your_key_here
   FLASK_PORT=5000
   ```
4. **Run the Backend Server:**
   - **On Windows:** Double click `start.bat`
   - **On Mac/Linux:** Run `bash start.sh`
   *(The backend server will automatically install required python packages such as `flask`, `requests`, etc., and boot the server on port 5000).*
5. **Open the Frontend:**
   Use any live server, or specifically navigate into the project directory and run your local node package executor:
   ```cmd
   npx serve . -p 3000
   ```
   Open your browser and navigate to `http://localhost:3000/frontend/index.html`.

Enjoy blazing fast, accurate routing across India!

---
**Developer:** Prince S

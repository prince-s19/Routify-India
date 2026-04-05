// Initialize Leaflet Map
const bounds = L.latLngBounds(L.latLng(6, 68), L.latLng(37.5, 97.5));
window.map = L.map('map', {
    zoomControl: false,
    attributionControl: false,
    maxBounds: bounds,
    maxBoundsViscosity: 1.0,
    minZoom: 4
}).setView([20.5937, 78.9629], 5);

// Map Layers
const layers = {
    map: L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'),
    sat: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'),
    dark: L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png')
};
layers.map.addTo(map);
L.control.scale({ metric: true, imperial: false, position: 'bottomleft' }).addTo(map);

// Global UI Layers
window.routeLayer = null;
window.startMarker = null;
window.endMarker = null;
window.altLayers = [];

const iconCss = (color, text) => L.divIcon({
    className: 'custom-div-icon',
    html: `<div style="background-color: ${color};" class="marker-pin-css ${text==='A'?'marker-a':'marker-b'}"><span>${text}</span></div>`,
    iconSize: [30, 42],
    iconAnchor: [15, 42],
    popupAnchor: [0, -32]
});

window.initMapUI = () => {
    // Zoom buttons
    $('btn-zoom-in').onclick = () => map.zoomIn();
    $('btn-zoom-out').onclick = () => map.zoomOut();

    // Map style
    document.querySelectorAll('.tgl-btn').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.tgl-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            Object.values(layers).forEach(layer => map.removeLayer(layer));
            layers[btn.dataset.style].addTo(map);
        };
    });

    // Locate Me
    $('btn-locate').onclick = () => {
        if (!navigator.geolocation) return alert("Geolocation not supported");
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const { latitude, longitude } = pos.coords;
            const res = await API.reverseGeocode(latitude, longitude);
            if(res && res.name) {
                $('inp-start').value = res.name;
                State.startCtx = { name: res.name, lat: latitude, lon: longitude };
            }
            map.setView([latitude, longitude], 12);
        });
    };
};

window.clearRouteMap = () => {
    if(routeLayer) map.removeLayer(routeLayer);
    if(startMarker) map.removeLayer(startMarker);
    if(endMarker) map.removeLayer(endMarker);
    altLayers.forEach(l => map.removeLayer(l));
    altLayers = [];
    map.closePopup();
    $('btn-clear-map').style.display = 'none';
};

initMapUI();

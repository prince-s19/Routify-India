const BASE_URL = 'http://localhost:5000';

window.State = {
    lang: 'en',
    startCtx: null, 
    endCtx: null,
    routeDist: 0,
    routeDur: 0,
    routeRoads: [],
    mode: 'car'
};

async function fetchAPI(endpoint, options = {}) {
    try {
        const res = await fetch(`${BASE_URL}${endpoint}`, options);
        if (!res.ok) throw new Error('API Error');
        return await res.json();
    } catch (e) {
        console.error('API Call Failed:', e);
        return null;
    }
}

window.API = {
    autocomplete: async (q) => fetchAPI(`/api/autocomplete?q=${encodeURIComponent(q)}`),
    pincode: async (pin) => fetchAPI(`/api/pincode/${pin}`),
    reverseGeocode: async (lat, lon) => fetchAPI(`/api/reverse-geocode?lat=${lat}&lon=${lon}`),
    getRoute: async (data) => fetchAPI('/api/route', { method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data) }),
    getTransport: async (dist, dur, state) => fetchAPI(`/api/transport?distance_km=${dist}&duration_min=${dur}&state=${encodeURIComponent(state)}`)
};

// Utility function to get dom elements
window.$ = (id) => document.getElementById(id);

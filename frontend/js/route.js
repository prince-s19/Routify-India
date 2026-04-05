async function handleDrawRoute() {
    if (!State.startCtx && $('inp-start').value.trim()) {
        const res = await API.autocomplete($('inp-start').value.trim());
        if(res && res.length) State.startCtx = res[0];
    }
    if (!State.endCtx && $('inp-end').value.trim()) {
        const res = await API.autocomplete($('inp-end').value.trim());
        if(res && res.length) State.endCtx = res[0];
    }

    if (!State.startCtx || !State.endCtx) {
        if (!State.startCtx) $('inp-start').classList.add('shake');
        if (!State.endCtx) $('inp-end').classList.add('shake');
        setTimeout(() => {
            $('inp-start').classList.remove('shake');
            $('inp-end').classList.remove('shake');
        }, 400);
        return;
    }

    $('go-spin').style.display = 'block';
    $('go-text').textContent = 'Finding Route...';
    
    // Clear old route
    clearRouteMap();

    const data = {
        from_lat: State.startCtx.lat,
        from_lon: State.startCtx.lon,
        to_lat: State.endCtx.lat,
        to_lon: State.endCtx.lon,
        from_name: State.startCtx.name,
        to_name: State.endCtx.name,
        language: State.lang
    };

    const res = await API.getRoute(data);
    
    $('go-spin').style.display = 'none';
    $('go-text').textContent = 'Get Directions';

    if (!res || !res.geometry) {
        alert("Could not find a route.");
        return;
    }

    State.routeDist = res.distance_km;
    State.routeDur = res.duration_min;
    State.routeRoads = res.roads || [];

    // Draw Map Layers
    window.routeLayer = L.geoJSON(res.geometry, { color: '#1A73E8', weight: 5, opacity: 0.9 }).addTo(map);
    map.fitBounds(routeLayer.getBounds(), { padding: [60, 60] });
    
    if(res.alternatives) {
        res.alternatives.forEach(alt => {
            const altL = L.geoJSON(alt.geometry, { color: '#bdc1c6', weight: 3, opacity: 0.7, dashArray: '5, 10' }).addTo(map);
            altLayers.push(altL);
        });
    }

    window.startMarker = L.marker([State.startCtx.lat, State.startCtx.lon], { icon: iconCss('#34A853', 'A') }).addTo(map);
    window.endMarker = L.marker([State.endCtx.lat, State.endCtx.lon], { icon: iconCss('#EA4335', 'B') }).addTo(map);
    
    // UI update
    $('btn-clear-map').style.display = 'flex';
    $('res-dist').textContent = `📍 ${State.routeDist.toFixed(1)} km`;
    updateTransportUI();
    
    // Removed AI summary

    // Steps
    let stepHtml = '';
    res.steps.forEach(s => {
        const sd = (s.distance_m/1000) > 1 ? (s.distance_m/1000).toFixed(1)+' km' : Math.round(s.distance_m)+' m';
        stepHtml += `<div class="step"><div class="s-icon">➔</div><div class="s-text">${s.instruction}</div><div class="s-dist">${sd}</div></div>`;
    });
    $('steps-list').innerHTML = stepHtml;

    if(State.routeRoads.length > 0) {
        $('roads-box').innerHTML = State.routeRoads.map(r => `<span class="r-chip ${r.startsWith('NH')?'r-nh':'r-sh'}">${r}</span>`).join('');
    }

    let warn = '';
    if(State.routeDist > 100) warn += `<div class="warning">🚂 Consider taking a train on IRCTC for this journey.</div>`;
    if(State.routeDist > 500) warn += `<div class="warning">✈️ Flight may be faster.</div>`;
    $('long-warning').innerHTML = warn;

    $('results').classList.add('show');
}

$('btn-go').onclick = handleDrawRoute;

document.querySelectorAll('.chip').forEach(c => {
    c.onclick = async () => {
        $('inp-start').value = c.dataset.s;
        $('inp-end').value = c.dataset.e;
        
        const sCtx = await API.autocomplete(c.dataset.s);
        const eCtx = await API.autocomplete(c.dataset.e);
        if(sCtx && sCtx.length) State.startCtx = sCtx[0];
        if(eCtx && eCtx.length) State.endCtx = eCtx[0];
        
        handleDrawRoute();
    }
});

const clearAll = () => {
    $('inp-start').value = ''; $('inp-end').value = '';
    State.startCtx = null; State.endCtx = null; State.routeDist = 0;
    $('results').classList.remove('show');
    clearRouteMap();
};
$('btn-clear-res').onclick = clearAll;
$('btn-clear-map').onclick = clearAll;

// Sharing
$('btn-share').onclick = () => {
    if(!State.startCtx) return;
    const url = new URL(window.location.href);
    url.searchParams.set('from', State.startCtx.name);
    navigator.clipboard.writeText(url.toString());
    const t = $('toast'); t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2000);
};

// Clock
setInterval(() => {
    const d = new Date();
    $('clock').textContent = d.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: false }) + ' IST';
}, 1000);

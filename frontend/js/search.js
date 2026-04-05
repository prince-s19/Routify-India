let searchTimeout;

function setupAutocomplete(inputId, listId, isStart) {
    const inp = $(inputId);
    const list = $(listId);
    
    inp.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const val = e.target.value.trim();
        
        if(val.length < 2) {
            list.style.display = 'none';
            return;
        }

        searchTimeout = setTimeout(async () => {
            // Check pincode
            if(/^\d{6}$/.test(val)) {
                const res = await API.pincode(val);
                if(res && res.name) {
                    inp.value = res.name;
                    if(isStart) State.startCtx = res; else State.endCtx = res;
                    list.style.display = 'none';
                }
                return;
            }

            const results = await API.autocomplete(val);
            if(results && results.length > 0) {
                list.innerHTML = results.map(r => `
                    <div class="ac-item" data-lat="${r.lat}" data-lon="${r.lon}" data-name="${r.name}">
                        <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="currentColor"/></svg>
                        ${r.name}
                    </div>
                `).join('');
                list.style.display = 'block';

                list.querySelectorAll('.ac-item').forEach(item => {
                    item.onclick = () => {
                        inp.value = item.dataset.name;
                        const ctx = { name: item.dataset.name, lat: item.dataset.lat, lon: item.dataset.lon };
                        if(isStart) State.startCtx = ctx; else State.endCtx = ctx;
                        list.style.display = 'none';
                    };
                });
            } else {
                list.style.display = 'none';
            }
        }, 300);
    });

    document.addEventListener('click', (e) => {
        if(e.target !== inp && e.target !== list) list.style.display = 'none';
    });
}

setupAutocomplete('inp-start', 'ac-start', true);
setupAutocomplete('inp-end', 'ac-end', false);

// Swap
$('btn-swap').onclick = () => {
    const ts = $('inp-start').value;
    const te = $('inp-end').value;
    $('inp-start').value = te;
    $('inp-end').value = ts;
    
    const tsCtx = State.startCtx;
    State.startCtx = State.endCtx;
    State.endCtx = tsCtx;
};

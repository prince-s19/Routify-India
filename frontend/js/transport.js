function formatTime(m) {
    if(m < 60) return `${Math.round(m)} mins`;
    return `${Math.floor(m/60)} hrs ${Math.round(m%60)} mins`;
}

window.updateTransportUI = async () => {
    const modes = await API.getTransport(State.routeDist, State.routeDur, State.startCtx ? State.startCtx.name : "");
    if(modes && modes[State.mode]) {
        $('res-time').textContent = `⏱️ ${modes[State.mode].time}`;
        $('t-info').textContent = modes[State.mode].info;
    }
};

document.querySelectorAll('.t-tab').forEach(t => {
    t.onclick = () => {
        document.querySelectorAll('.t-tab').forEach(x => x.classList.remove('active'));
        t.classList.add('active');
        State.mode = t.dataset.m;
        if(State.routeDist > 0) updateTransportUI();
    };
});

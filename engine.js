document.addEventListener('DOMContentLoaded', () => {
    // 1. BOOT SEQUENCE
    setTimeout(() => {
        document.querySelector('.progress-fill').style.width = '100%';
        setTimeout(() => {
            document.getElementById('boot-loader').style.display = 'none';
        }, 1000);
    }, 500);

    // 2. INJECT CHANNELS
    const mount = document.getElementById('channel-mount');
    SITE_CONFIG.channels.forEach(ch => {
        const div = document.createElement('div');
        div.className = 'ch-card';
        div.innerHTML = `<h3>${ch.name}</h3><p style="color:#555; font-size:11px;">${ch.tagline}</p>`;
        div.onclick = () => openDetails(ch);
        mount.appendChild(div);
    });

    // 3. INJECT FEATURES
    const featRow = document.getElementById('feature-row');
    SITE_CONFIG.features.forEach(f => {
        featRow.innerHTML += `<div style="margin:20px 40px;"><h4 style="color:var(--red); margin:0;">${f.title}</h4><p style="color:#555; font-size:10px;">${f.desc}</p></div>`;
    });
});

function switchView(viewId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('view-' + viewId).classList.add('active');
    window.scrollTo(0,0);
}

function openDetails(ch) {
    document.getElementById('det-logo').src = ch.logo;
    document.getElementById('det-name').innerText = ch.name;
    document.getElementById('det-tag').innerText = ch.tagline;
    document.getElementById('det-desc').innerText = ch.description;
    document.getElementById('det-link').href = ch.link;
    
    // Theme adjustment
    const btn = document.getElementById('det-link');
    btn.style.background = ch.theme === 'blue' ? 'var(--blue)' : 'var(--red)';
    
    switchView('details');
}

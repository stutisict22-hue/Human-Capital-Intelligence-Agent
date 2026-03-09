const modules = [
    { id: 'intelligence-core', name: 'Swarm Orchestrator', icon: '1' },
    { id: 'talent-acquisition', name: 'Talent Acquisition', icon: '2' },
    { id: 'employer-branding', name: 'Employer Branding', icon: '3' },
    { id: 'hc-operations', name: 'HC Operations', icon: '4' },
    { id: 'talent-management', name: 'Talent Management', icon: '5' },
    { id: 'total-rewards', name: 'Total Rewards', icon: '6' },
    { id: 'org-design', name: 'Org Design', icon: '7' },
];

function initApp() {
    renderSidebar();
    startClock();

    document.getElementById('role-select').addEventListener('change', (e) => {
        AppState.currentRole = e.target.value;
        AppState.auditLogger.logEvent('SYSTEM', 'RBAC_CHANGE', `Role changed to ${e.target.value}`, 'WARNING');
        renderActiveModule();
    });

    // Default load
    switchModule('intelligence-core');
}

function renderSidebar() {
    const nav = document.getElementById('sidebar-nav');
    nav.innerHTML = modules.map(m => `
        <div class="nav-item ${m.id === AppState.activeModule ? 'active' : ''}" onclick="switchModule('${m.id}')">
            <span class="nav-icon">${m.icon}</span>
            <span>${m.name}</span>
        </div>
    `).join('');

    document.getElementById('sidebar-status').innerHTML = `
        <div class="status-card">
            <h4>Agent Metrics</h4>
            <div class="status-row"><span class="label">Latency:</span><span class="value" style="color:var(--success)">${AppState.benchmarkData.latency}ms</span></div>
            <div class="status-row"><span class="label">Explainable ROI:</span><span class="value">${AppState.benchmarkData.explainabilityScore}%</span></div>
            <div class="status-row"><span class="label">Pipeline:</span><span class="value" style="color:var(--primary)">Synced</span></div>
        </div>
    `;
}

function switchModule(id) {
    if (!modules.find(m => m.id === id)) return;
    AppState.activeModule = id;
    renderSidebar();
    renderActiveModule();
}

function renderActiveModule() {
    const titleEl = document.getElementById('page-title');
    const subtitleEl = document.getElementById('page-subtitle');
    const m = modules.find(x => x.id === AppState.activeModule);

    titleEl.innerText = m.name.toUpperCase();
    const subtitles = {
        'intelligence-core': 'Production AI Agent Workflow',
        'talent-acquisition': 'Requisition Tracking & Funnel Analytics',
        'employer-branding': 'Brand Health & EVP Intelligence',
        'total-rewards': 'Compensation Modeling & Market Benchmarking',
        'hc-operations': 'Employee Lifecycle & Compliance Management',
    };
    subtitleEl.innerText = subtitles[m.id] || 'Domain Data Initialization Hub';

    if (AppState.activeModule === 'intelligence-core') {
        if (typeof IntelligenceCore !== 'undefined' && IntelligenceCore.render) IntelligenceCore.render();
    } else if (AppState.activeModule === 'talent-management') {
        if (typeof TalentManagement !== 'undefined' && TalentManagement.render) TalentManagement.render();
    } else if (AppState.activeModule === 'hc-operations') {
        if (typeof HCOperations !== 'undefined' && HCOperations.render) HCOperations.render();
    } else if (AppState.activeModule === 'org-design') {
        if (typeof OrgDesign !== 'undefined' && OrgDesign.render) OrgDesign.render();
    } else if (AppState.activeModule === 'talent-acquisition') {
        if (typeof TalentAcquisition !== 'undefined' && TalentAcquisition.render) TalentAcquisition.render();
    } else if (AppState.activeModule === 'employer-branding') {
        if (typeof EmployerBranding !== 'undefined' && EmployerBranding.render) EmployerBranding.render();
    } else if (AppState.activeModule === 'total-rewards') {
        if (typeof TotalRewards !== 'undefined' && TotalRewards.render) TotalRewards.render();
    } else {
        document.getElementById('content-area').innerHTML = `
            <div class="animate-fade">
                <div class="section-header">
                    <h2 class="section-title">${m.name} Data Sync</h2>
                    <p class="section-desc">Establishing secure connection to the Sovereign LLM infrastructure and verifying payload integrations for the ${m.name} domain.</p>
                </div>
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">Integration Node Status</span>
                    </div>
                    <div id="sync-container-${m.id}" style="font-size: 14px; margin-bottom:20px;">
                        Waiting on datalake streaming payload sync for: <strong>${m.id.toUpperCase()}</strong>.
                    </div>
                    <button id="sync-btn-${m.id}" class="btn btn-primary" onclick="simulateDomainSync('${m.id}', '${m.name}')">Sync Domain Data</button>
                </div>
            </div>
        `;
    }
}

function startClock() {
    setInterval(() => {
        document.getElementById('clock').innerText = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    }, 1000);
}

window.simulateDomainSync = function (id, name) {
    const btn = document.getElementById('sync-btn-' + id);
    const container = document.getElementById('sync-container-' + id);
    if (!btn || !container) return;

    btn.disabled = true;
    btn.innerHTML = `<span class="health-dot" style="display:inline-block;margin-right:8px;background:#f1c40f;animation:none;"></span> Synchronizing...`;

    container.innerHTML = `
        <div style="font-family:var(--font-mono);font-size:12px;color:var(--text-secondary);line-height:1.6;background:var(--bg);padding:16px;border-radius:var(--radius-sm);border:1px solid var(--border);">
            <div style="color:var(--info);">[INFO] Initiating Sovereign LLM handshake...</div>
            <div id="log-1-${id}" style="display:none;color:var(--text-primary);">[SYNC] Connecting to ${name} isolated data lake...</div>
            <div id="log-2-${id}" style="display:none;color:var(--text-primary);">[SYNC] Extrapolating capabilities and dimension vectors...</div>
            <div id="log-3-${id}" style="display:none;color:var(--success);">[OK] Payload synchronized and mapped to Master Router.</div>
        </div>
    `;

    setTimeout(() => { document.getElementById('log-1-' + id).style.display = 'block'; }, 800);
    setTimeout(() => { document.getElementById('log-2-' + id).style.display = 'block'; }, 1800);
    setTimeout(() => {
        const log3 = document.getElementById('log-3-' + id);
        if (log3) log3.style.display = 'block';

        btn.innerHTML = `Sync Complete`;
        btn.classList.add('btn-secondary');
        btn.classList.remove('btn-primary');

        AppState.auditLogger.logEvent('DOMAIN_SYNC', 'COMPLETE', `Synchronized payload for ${name}`);

        setTimeout(() => {
            container.innerHTML += `
                <div style="margin-top:20px;" class="animate-fade">
                    <h4 style="font-family:var(--font-heading);font-size:14px;color:var(--primary);margin-bottom:12px;">Validated Payload Vectors</h4>
                    <table class="data-table" style="width:100%;text-align:left;border-collapse:collapse;font-size:13px;">
                        <thead>
                            <tr style="border-bottom:2px solid var(--border);color:var(--text-muted);">
                                <th style="padding:10px;">Vector ID</th>
                                <th style="padding:10px;">Classification</th>
                                <th style="padding:10px;">AI Confidence</th>
                                <th style="padding:10px;">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom:1px solid var(--border-light);">
                                <td style="padding:10px;font-family:var(--font-mono);color:var(--text-secondary);">REC-942</td>
                                <td style="padding:10px;font-weight:500;">Strategic Alignment Matrix</td>
                                <td style="padding:10px;color:var(--success);">98.4%</td>
                                <td style="padding:10px;"><span class="badge badge-emerald">Verified</span></td>
                            </tr>
                            <tr style="border-bottom:1px solid var(--border-light);">
                                <td style="padding:10px;font-family:var(--font-mono);color:var(--text-secondary);">REC-943</td>
                                <td style="padding:10px;font-weight:500;">Risk Tolerance Assessment</td>
                                <td style="padding:10px;color:var(--success);">94.1%</td>
                                <td style="padding:10px;"><span class="badge badge-emerald">Verified</span></td>
                            </tr>
                            <tr>
                                <td style="padding:10px;font-family:var(--font-mono);color:var(--text-secondary);">REC-944</td>
                                <td style="padding:10px;font-weight:500;">Role Expansion Potential</td>
                                <td style="padding:10px;color:#d4850b;">81.2%</td>
                                <td style="padding:10px;"><span class="badge badge-amber">Flagged</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            `;
        }, 600);
    }, 3000);
};

document.addEventListener('DOMContentLoaded', initApp);

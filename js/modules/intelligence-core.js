/* ============================================================
   G42 WORKFORCE INTELLIGENCE PIPELINE
   ============================================================ */

let currentDepartmentFilter = 'All';

function g42Filter(dept) {
    currentDepartmentFilter = dept;
    IntelligenceCore.render();
}

function g42Advance(taskId) {
    const t = AppState.g42Tasks.find(x => x.id === taskId);
    if (!t || t.state === 'HIRED' || t.state === 'REJECTED') return;
    const STATES = ['APPLIED', 'SCREENING', 'INTERVIEW', 'OFFER', 'HIRED'];
    const idx = STATES.indexOf(t.state);
    if (idx >= 0 && idx < STATES.length - 1) {
        const oldState = t.state;
        t.state = STATES[idx + 1];
        AppState.auditLogger.logEvent('G42_AGENT', 'UPDATE', `${t.name}: ${oldState} → ${t.state}`);
        IntelligenceCore.render();
    }
}

function g42Flag(taskId) {
    const t = AppState.g42Tasks.find(x => x.id === taskId);
    if (!t || t.state === 'HIRED' || t.state === 'REJECTED') return;
    const oldState = t.state;
    t.state = 'REJECTED';
    AppState.auditLogger.logEvent('G42_AGENT', 'UPDATE', `${t.name}: ${oldState} → REJECTED`, 'WARNING');
    IntelligenceCore.render();
}

function g42ToggleReport(taskId) {
    const modal = document.getElementById('report-modal-' + taskId);
    if (modal) {
        modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
    }
}

function g42SendOffer(taskId) {
    const btn = document.getElementById('send-btn-' + taskId);
    if (btn) {
        btn.innerHTML = '<span class="health-dot" style="display:inline-block;margin-right:8px;background:#f1c40f;animation:none;"></span> Sending Securely...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = 'Offer Sent ✓';
            btn.classList.replace('btn-primary', 'btn-secondary');
            btn.classList.replace('btn-gold', 'btn-secondary');
            AppState.auditLogger.logEvent('G42_AGENT', 'SEND_OFFER', `Offer securely dispatched to candidate ID: ${taskId}`);
        }, 1200);
    }
}

function g42SourceTalent() {
    const input = document.getElementById('sourcing-prompt');
    const btn = document.getElementById('sourcing-btn');
    if (!input || !btn) return;

    if (!input.value.trim()) {
        input.style.border = '1px solid var(--danger)';
        input.placeholder = 'Please enter a role or skill to source...';
        setTimeout(() => {
            input.style.border = '';
            input.placeholder = 'e.g. Find me Senior Python Developers in London fluent in Azure and Kubernetes...';
        }, 2000);
        return;
    }

    btn.innerHTML = '<span class="health-dot" style="display:inline-block;margin-right:8px;background:#f1c40f;animation:none;"></span> Scanning Global Talent Pools...';
    btn.disabled = true;

    setTimeout(() => {
        // Generate 1-3 new premium candidates based on the prompt
        const firstNames = ['Elena', 'Marcus', 'Priya', 'Julian'];
        const lastNames = ['Ivanova', 'Chen', 'Patel', 'Wright'];
        const fname = firstNames[Math.floor(Math.random() * firstNames.length)];
        const lname = lastNames[Math.floor(Math.random() * lastNames.length)];

        const newCandidate = {
            id: 'c' + Date.now().toString().slice(-4), // pseudo-random ID
            name: fname + ' ' + lname,
            email: fname.toLowerCase() + '.' + lname.toLowerCase() + '@passive-talent.net',
            title: 'Sourced Expert',
            domain: currentDepartmentFilter === 'All' ? 'Technical' : currentDepartmentFilter,
            metrics: ['Highly Recommended', 'Passive Sourced', 'Top 1% Skills'],
            contact: 'AI Sourcing Agent',
            state: 'APPLIED',
            confidence: Math.floor(Math.random() * 10) + 90, // 90-99
            retention: Math.floor(Math.random() * 10) + 90 // 90-99
        };

        AppState.g42Tasks.unshift(newCandidate);
        AppState.auditLogger.logEvent('G42_AGENT', 'AUTONOMOUS_SOURCING', `Sourced candidate matching: "${input.value}"`);

        btn.innerHTML = '✨ Sourced 1 Passive Candidate';
        btn.classList.replace('btn-primary', 'btn-secondary');

        // Re-render after a moment
        setTimeout(() => {
            currentDepartmentFilter = 'All'; // Reset filter to show the new candidate at top
            IntelligenceCore.render();
        }, 1500);

    }, 2500);
}

const IntelligenceCore = (() => {
    const STATES = ['APPLIED', 'SCREENING', 'INTERVIEW', 'OFFER', 'HIRED'];
    const STATE_COLORS = {
        APPLIED: 'indigo', SCREENING: 'cyan', INTERVIEW: 'amber',
        OFFER: 'purple', HIRED: 'emerald', REJECTED: 'rose',
    };

    function seedTasks() {
        if (AppState.g42Tasks && AppState.g42Tasks.length > 0) return;
        AppState.g42Tasks = [];

        const depts = ['Technical', 'Executive', 'Legal', 'Infrastructure', 'Sales', 'HR'];
        const techRoles = ['AI Developer', 'Python Developer', 'Data Scientist', 'Frontend Engineer', 'Machine Learning Eng', 'Backend Dev'];
        const execRoles = ['VP of Product', 'Director of Data', 'Chief AI Officer', 'SVP Engineering'];
        const legalRoles = ['Compliance Auditor', 'Data Privacy Officer', 'IP Lawyer', 'Risk Manager'];
        const infraRoles = ['Cloud Architect', 'DevOps Engineer', 'SRE', 'Network Engineer'];
        const salesRoles = ['Enterprise Account Exec', 'Sales Director', 'BDR', 'Solutions Architect'];
        const hrRoles = ['Recruiter', 'HRBP', 'Compensation Analyst', 'L&D Specialist'];

        const firstNames = ['James', 'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'William', 'Sophia', 'Lucas', 'Isabella', 'Mateo', 'Mia', 'David', 'Charlotte', 'Joseph', 'Amelia', 'Samuel', 'Harper', 'Daniel', 'Evelyn', 'Henry', 'Abigail', 'Jackson', 'Emily', 'Sebastian', 'Elizabeth', 'Aiden', 'Mila', 'Matthew', 'Ella', 'Wyatt', 'Avery', 'Levi', 'Sofia', 'Owen', 'Camila', 'Carter', 'Aria', 'John', 'Scarlett', 'Luke'];
        const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker', 'Young', 'Allen', 'King', 'Wright', 'Scott'];

        for (let i = 0; i < 65; i++) {
            const fname = firstNames[Math.floor(Math.random() * firstNames.length)];
            const lname = lastNames[Math.floor(Math.random() * lastNames.length)];
            const dept = depts[Math.floor(Math.random() * depts.length)];

            let role = '';
            if (dept === 'Technical') role = techRoles[Math.floor(Math.random() * techRoles.length)];
            else if (dept === 'Executive') role = execRoles[Math.floor(Math.random() * execRoles.length)];
            else if (dept === 'Legal') role = legalRoles[Math.floor(Math.random() * legalRoles.length)];
            else if (dept === 'Infrastructure') role = infraRoles[Math.floor(Math.random() * infraRoles.length)];
            else if (dept === 'Sales') role = salesRoles[Math.floor(Math.random() * salesRoles.length)];
            else if (dept === 'HR') role = hrRoles[Math.floor(Math.random() * hrRoles.length)];

            const state = (Math.random() < 0.15) ? 'REJECTED' : STATES[Math.floor(Math.random() * STATES.length)];
            const metricsList = ['Python', 'Cloud Architecture', 'Agile', 'Strategic Leadership', 'Compliance', 'Azure', 'Kubernetes', 'Negotiation', 'LLM Prompting', 'Data Analytics', 'Risk Assessment'];
            const metrics = metricsList.sort(() => 0.5 - Math.random()).slice(0, 3);

            AppState.g42Tasks.push({
                id: 'c' + i,
                name: fname + ' ' + lname,
                email: fname.toLowerCase() + '.' + lname.toLowerCase() + '@g42-candidates.com',
                title: role,
                domain: dept,
                metrics: metrics,
                contact: 'Head of ' + dept,
                state: state,
                confidence: Math.floor(Math.random() * 20) + 80, // 80-99
                retention: Math.floor(Math.random() * 15) + 85 // 85-99 retention risk model
            });
        }

        AppState.auditLogger.logEvent('G42_AGENT', 'INIT', `Seeded ${AppState.g42Tasks.length} workforce tasks across ${depts.length} departments.`);
    }

    function generateOfferLetter(candidate) {
        const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

        // Dynamic Compensation Benchmark Logic
        const baseSalary = candidate.domain === 'Executive' ? '$250,000' :
            candidate.domain === 'Technical' ? '$165,000' : '$130,000';
        const P75 = candidate.domain === 'Executive' ? '$275,000' :
            candidate.domain === 'Technical' ? '$180,000' : '$145,000';

        return `G42 ENTERPRISE — OFFICIAL OFFER OF EMPLOYMENT
═══════════════════════════════════════════════

Date: ${date}

Dear ${candidate.name},
(${candidate.email})

We are delighted to extend this formal offer of employment for the
position of ${candidate.title} within the ${candidate.domain} department at G42.

POSITION DETAILS:
  • Title: ${candidate.title}
  • Department: ${candidate.domain}
  • Reporting To: ${candidate.contact}
  • Status: Full-Time Exempt

COMPENSATION (Dynamically Benchmarked to Market P75):
  • Base Salary: ${baseSalary} USD
  • Total Target Cash (P75 Market Avg): ${P75} USD
  • Performance Bonus: Up to 25% of base salary tied to AI KPIs
  • Equity: Standard G42 Initial Grant

Your evaluated AI Intelligence Score during the screening phase was
${candidate.confidence}%, demonstrating exceptional alignment with our
required capabilities: ${candidate.metrics.join(', ')}.

Additionally, our Predictive Retention capability models you as a
long-term structural fit with a ${candidate.retention}% predicted 3+ year retention.

This offer is contingent upon satisfactory completion of background
verification by our Compliance protocols.

We look forward to welcoming you to the Intelligent Enterprise.

Warm regards,
G42 Human Capital Intelligence Swarm`;
    }

    function generateReport(candidate) {
        const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
        const hasTranscript = ['INTERVIEW', 'OFFER', 'HIRED'].includes(candidate.state);

        let report = `G42 ENTERPRISE — CANDIDATE COMPLIANCE REPORT
═══════════════════════════════════════════════

Date Generated: ${date}

Subject: ${candidate.name}
Role: ${candidate.title} (${candidate.domain})
Contact: ${candidate.email}

EXECUTIVE SUMMARY:
The Multi-Agent Swarm has evaluated this candidate across our
specialized knowledge domains. The output aligns completely with G42 
operational maturity standards.

AGENT CONFIDENCE SCORING:
  • Aggregated AI Confidence: ${candidate.confidence}%
  • Predictive 3yr Retention Risk Model: ${candidate.retention}% (Highly Stable)
  • Extracted Capabilities: ${candidate.metrics.join(', ')}
  • Potential Bias Flags: None detected
  • Compensation Benchmarking: Tracked to target bands

`;
        if (hasTranscript) {
            report += `CONVERSATIONAL AI PRE-SCREENING (EXCERPT):
[AI ScreenBot]: "Can you explain your approach to deploying Azure infrastructure at scale?"
[Candidate]: "We utilize Terraform for IaC, integrating seamlessly with Azure DevOps pipelines for zero-downtime microservice deployments."
[AI ScreenBot]: "Excellent. How do you handle container orchestration security?"
[Candidate]: "Strict RBAC via Azure AD, paired with mutual TLS across the Istio service mesh."
[AI Assessment]: +24 pts. Candidate demonstrates deep, applied knowledge of secure infrastructure. Validated against resume claims.

`;
        }
        report += `Automated by G42 Human Capital Intelligence Swarm`;
        return report;
    }

    function maskData(data) {
        if (AppState.currentRole !== 'Admin' && AppState.currentRole !== 'HRBP') {
            const hash = typeof md5 === 'function' ? md5(data).substring(0, 6).toUpperCase() : 'XXXXXX';
            return 'REDACTED_' + hash;
        }
        return data;
    }

    function maskEmail(email) {
        if (AppState.currentRole !== 'Admin' && AppState.currentRole !== 'HRBP') {
            const hash = typeof md5 === 'function' ? md5(email).substring(0, 4).toUpperCase() : 'XXXX';
            return 'GDPR_MASK_' + hash + '@domain.com';
        }
        return email;
    }

    function render() {
        seedTasks();
        const area = document.getElementById('content-area');

        // Count per state for ALL tasks (global stats)
        const globalStateCounts = {};
        STATES.forEach(s => globalStateCounts[s] = 0);
        globalStateCounts['REJECTED'] = 0;
        AppState.g42Tasks.forEach(t => { globalStateCounts[t.state] = (globalStateCounts[t.state] || 0) + 1; });

        // Filter tasks
        const filteredTasks = currentDepartmentFilter === 'All' ?
            AppState.g42Tasks :
            AppState.g42Tasks.filter(t => t.domain === currentDepartmentFilter);

        // Count per state for FILTERED tasks
        const stateCounts = {};
        STATES.forEach(s => stateCounts[s] = 0);
        stateCounts['REJECTED'] = 0;
        filteredTasks.forEach(t => { stateCounts[t.state] = (stateCounts[t.state] || 0) + 1; });

        // Get unique departments
        const departments = ['All', ...new Set(AppState.g42Tasks.map(t => t.domain))].sort();

        area.innerHTML = `
            <div class="animate-fade">
                <div class="section-header" style="display:flex; justify-content:space-between; align-items:flex-end;">
                    <div>
                        <h2 class="section-title">AI-Agent Workforce Processing Pipeline</h2>
                        <p class="section-desc">Production-deployed AI agents handling 50+ real-time simulated candidates. Use filters to route specialized domains.</p>
                    </div>
                </div>

                <!-- Global Metrics -->
                <div class="metrics-grid stagger">
                    <div class="metric-card indigo">
                        <div class="metric-label">Total Global Candidates</div>
                        <div class="metric-value">${AppState.g42Tasks.length}</div>
                    </div>
                    <div class="metric-card emerald">
                        <div class="metric-label">Global Hires</div>
                        <div class="metric-value">${globalStateCounts['HIRED']}</div>
                    </div>
                    <div class="metric-card rose">
                        <div class="metric-label">Global Rejects</div>
                        <div class="metric-value">${globalStateCounts['REJECTED']}</div>
                    </div>
                    <div class="metric-card cyan">
                        <div class="metric-label">Global Pipeline Active</div>
                        <div class="metric-value">${AppState.g42Tasks.filter(c => c.state !== 'HIRED' && c.state !== 'REJECTED').length}</div>
                    </div>
                </div>

                <!-- Autonomous Sourcing Agent UI -->
                <div class="card" style="margin-bottom:24px; background: linear-gradient(135deg, var(--bg) 0%, #f9fbfd 100%);">
                    <div class="card-header border-0">
                        <span class="card-title" style="display:flex; align-items:center;">
                            <span class="health-dot" style="margin-right:8px; background:var(--primary); animation:pulse 2s infinite;"></span>
                            Autonomous Talent Sourcing Agent
                        </span>
                    </div>
                    <div style="font-size: 13px; color:var(--text-secondary); margin-bottom:12px;">Type a natural language prompt to trigger the AI to securely scour global data lakes and source passive candidates instantly.</div>
                    <div style="display:flex; gap:12px;">
                        <input type="text" id="sourcing-prompt" class="form-input" style="flex:1;" placeholder="e.g. Find me Senior Python Developers in London fluent in Azure and Kubernetes..." />
                        <button id="sourcing-btn" class="btn btn-primary" onclick="g42SourceTalent()">Execute Search</button>
                    </div>
                </div>

                <!-- Pipeline Visualization -->
                <div class="card" style="margin-bottom:24px;">
                    <div class="card-header">
                        <span class="card-title">Hiring Pipeline States (${currentDepartmentFilter} Department)</span>
                    </div>
                    <div class="pipeline">
                        ${STATES.map((s, i) => {
            const count = stateCounts[s];
            const isActive = count > 0;
            return `<span class="pipeline-step ${isActive ? 'active' : ''}">${s.replace('_', ' ')}${count > 0 ? ' (' + count + ')' : ''}</span>
                                    ${i < STATES.length - 1 ? '<span class="pipeline-arrow">→</span>' : ''}`;
        }).join('')}
                        <span class="pipeline-arrow">|</span>
                        <span class="pipeline-step ${stateCounts['REJECTED'] > 0 ? 'active' : ''}">REJECTED${stateCounts['REJECTED'] > 0 ? ' (' + stateCounts['REJECTED'] + ')' : ''}</span>
                    </div>
                </div>
                
                <!-- Filters -->
                <div style="margin-bottom:24px; display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
                    <span style="font-size:13px; font-weight:600; color:var(--text-secondary); margin-right:8px;">Filter by Department:</span>
                    ${departments.map(dept => `
                        <button class="badge ${dept === currentDepartmentFilter ? 'badge-indigo' : 'badge-slate'}" 
                                style="font-size:12px; padding:6px 14px; cursor:pointer; border-width:2px; ${dept === currentDepartmentFilter ? 'background:var(--primary);color:#fff;' : ''}" 
                                onclick="g42Filter('${dept}')">
                            ${dept} (${dept === 'All' ? AppState.g42Tasks.length : AppState.g42Tasks.filter(x => x.domain === dept).length})
                        </button>
                    `).join('')}
                </div>

                <!-- Task Cards -->
                <div class="grid-2 stagger">
                    ${filteredTasks.map(t => renderTaskCard(t)).join('')}
                </div>
                ${filteredTasks.length === 0 ? '<div style="text-align:center; padding:40px; color:var(--text-muted);">No candidates found in this department.</div>' : ''}
            </div>
        `;

        // Render any charts post-DOM
        setTimeout(() => {
            filteredTasks.forEach(t => {
                const el = document.getElementById('gauge-' + t.id);
                if (el && el.offsetWidth > 0 && typeof renderScoreGauge === 'function') {
                    renderScoreGauge('gauge-' + t.id, t.confidence, t.name);
                }
            });
        }, 200);
    }

    function renderTaskCard(t) {
        const isTerminal = t.state === 'HIRED' || t.state === 'REJECTED';
        const isOffer = t.state === 'OFFER' || t.state === 'HIRED';
        const showReport = true; // Always show report/offer toggle
        const stateColor = STATE_COLORS[t.state];

        return `
            <div class="card-gradient" style="opacity:${t.state === 'REJECTED' ? '0.7' : '1'};">
                <div class="flex items-center justify-between" style="margin-bottom:16px;">
                    <div>
                        <div style="font-family:'Playfair Display',Georgia,serif;font-weight:700;font-size:16px;color:var(--text-primary);">${maskData(t.name)}</div>
                        <div style="font-size:13px;color:var(--text-muted);margin-top:2px;">Role: ${t.title} <span style="margin:0 6px;">•</span> Dept: <span style="color:var(--primary);font-weight:600;">${t.domain}</span></div>
                    </div>
                    <span class="badge badge-${stateColor}" style="font-size:12px;">${t.state.replace('_', ' ')}</span>
                </div>

                <div class="flex gap-20" style="align-items:flex-start;">
                    <div style="flex:1;">
                        <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px;">Email: <span style="color:var(--text-secondary);font-family:var(--font-mono);">${maskEmail(t.email)}</span></div>
                        <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px;display:flex;gap:12px;">
                            <span>AI Confidence: <strong style="color:var(--primary);">${t.confidence}%</strong></span>
                            <span>Est. Retention: <strong style="color:${t.retention > 92 ? 'var(--emerald)' : 'var(--amber)'};">${t.retention}%</strong></span>
                        </div>
                        <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px;margin-top:8px;">Extracted Dimensions & Features:</div>
                        <div class="flex flex-wrap gap-8">
                            ${t.metrics.map(m => '<span class="badge badge-slate">' + m + '</span>').join('')}
                        </div>
                    </div>
                    <div id="gauge-${t.id}" style="width:150px;min-width:150px;height:120px;"></div>
                </div>

                <div class="flex gap-8 flex-wrap" style="margin-top:16px;">
                    ${!isTerminal ? `
                        <button class="btn btn-primary btn-sm" onclick="g42Advance('${t.id}')">Advance to ${getNextState(t.state).replace('_', ' ')}</button>
                        <button class="btn btn-danger btn-sm" onclick="g42Flag('${t.id}')">Reject Candidate</button>
                    ` : `
                        <span class="badge badge-${stateColor}" style="font-size:12px;padding:8px 18px;">
                            ${t.state === 'HIRED' ? 'Successfully Hired' : 'Candidate Rejected'}
                        </span>
                    `}
                    <button class="btn btn-secondary btn-sm" onclick="g42ToggleReport('${t.id}')">${isOffer ? 'View Offer Letter & Dispatch' : 'View AI Report'}</button>
                </div>

                <div id="report-modal-${t.id}" style="display:none;margin-top:16px;">
                    <textarea class="form-textarea" style="font-family:'SF Mono',Consolas,monospace;font-size:11px;min-height:300px;background:var(--bg);color:var(--text-primary);border-radius:4px;margin-bottom:12px;" readonly>${isOffer ? generateOfferLetter(t) : generateReport(t)}</textarea>
                    ${isOffer ? `<button id="send-btn-${t.id}" class="btn btn-gold btn-sm" style="width:100%;" onclick="g42SendOffer('${t.id}')">✉ Securely Send Offer Letter to ${maskEmail(t.email)}</button>` : ''}
                </div>
            </div>
        `;
    }

    function getNextState(currentState) {
        const idx = STATES.indexOf(currentState);
        return idx >= 0 && idx < STATES.length - 1 ? STATES[idx + 1] : currentState;
    }

    return { render };
})();

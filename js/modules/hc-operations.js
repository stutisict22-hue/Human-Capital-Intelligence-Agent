// Human Capital Operations & Lifecycle Management Module
const HCOperations = (() => {
    let activeSection = 'lifecycle';

    const employees = [
        { id: 'EMP-1001', name: 'Aisha Al-Rashidi', role: 'AI Engineer', dept: 'Technical', status: 'Active', stage: 'Onboarded', hireDate: '2025-09-14', manager: 'Dr. Farah Al-Mansouri', complianceStatus: 'Complete', documents: ['Offer Letter', 'NDA', 'Background Check', 'I-9'], onboardingPct: 100 },
        { id: 'EMP-1002', name: 'Rajesh Patel', role: 'Cloud Architect', dept: 'Infrastructure', status: 'Active', stage: 'In Probation', hireDate: '2026-01-08', manager: 'James Wilson', complianceStatus: 'Pending', documents: ['Offer Letter', 'NDA', 'Background Check'], onboardingPct: 75 },
        { id: 'EMP-1003', name: 'Clara Johansson', role: 'Product Manager', dept: 'Technical', status: 'Active', stage: 'Onboarded', hireDate: '2025-06-22', manager: 'David Chen', complianceStatus: 'Complete', documents: ['Offer Letter', 'NDA', 'Background Check', 'I-9', 'Equity Agreement'], onboardingPct: 100 },
        { id: 'EMP-1004', name: 'Omar Farouk', role: 'Data Scientist', dept: 'Technical', status: 'Onboarding', stage: 'Day 1-30', hireDate: '2026-02-24', manager: 'Dr. Farah Al-Mansouri', complianceStatus: 'In Progress', documents: ['Offer Letter', 'NDA'], onboardingPct: 35 },
        { id: 'EMP-1005', name: 'Jennifer Wu', role: 'HRBP', dept: 'HR', status: 'Active', stage: 'Onboarded', hireDate: '2024-11-05', manager: 'Noor Al-Rashid', complianceStatus: 'Complete', documents: ['Offer Letter', 'NDA', 'Background Check', 'I-9', 'RBAC Cert'], onboardingPct: 100 },
        { id: 'EMP-1006', name: 'Luca Moretti', role: 'Sales Director', dept: 'Sales', status: 'Offboarding', stage: 'Exit Process', hireDate: '2023-08-12', manager: 'Sofia Martinez', complianceStatus: 'Exit Pending', documents: ['Offer Letter', 'NDA', 'Non-Compete', 'Exit Clearance'], onboardingPct: 100 },
        { id: 'EMP-1007', name: 'Kenji Tanaka', role: 'DevOps Engineer', dept: 'Infrastructure', status: 'Onboarding', stage: 'Day 1-30', hireDate: '2026-03-01', manager: 'James Wilson', complianceStatus: 'In Progress', documents: ['Offer Letter'], onboardingPct: 15 },
    ];

    const complianceItems = [
        { category: 'Background Verification', total: 548, completed: 541, overdue: 3, status: 'Healthy' },
        { category: 'NDA Execution', total: 548, completed: 548, overdue: 0, status: 'Complete' },
        { category: 'I-9 Employment Auth', total: 548, completed: 532, overdue: 8, status: 'Action Needed' },
        { category: 'RBAC Certification', total: 548, completed: 496, overdue: 12, status: 'Action Needed' },
        { category: 'Data Privacy Training', total: 548, completed: 521, overdue: 5, status: 'Healthy' },
        { category: 'Responsible AI Training', total: 548, completed: 487, overdue: 18, status: 'Critical' },
    ];

    const skillGaps = [
        { id: 1, name: 'Elena Ivanova', role: 'Staff Engineer', gap: 'Advanced MLOps (Azure)', comp: 40, courses: ['AZ-400 Certification Prep', 'Terraform for Azure', 'Sovereign LLM Safeguards'] },
        { id: 2, name: 'Marcus Chen', role: 'Product Manager', gap: 'AI Ethics & Compliance', comp: 15, courses: ['G42 Responsible AI Standards', 'GDPR for AI Products', 'Bias Mitigation 101'] },
        { id: 3, name: 'Sofia Rodriguez', role: 'HRBP', gap: 'Data-Driven Talent Strat', comp: 80, courses: ['People Analytics Mastery', 'Python for HR Data', 'Predictive Attrition Models'] }
    ];

    const lifecycleStats = {
        totalActive: 548,
        onboarding: 14,
        inProbation: 38,
        offboarding: 6,
        avgTimeToProductivity: '18 days',
        complianceRate: 94.2,
        documentCompletionRate: 97.1
    };

    function generateOnboardingReport(emp) {
        return `G42 ENTERPRISE - EMPLOYEE LIFECYCLE REPORT
=============================================

Employee: ${emp.name} (${emp.id})
Role: ${emp.role} | Department: ${emp.dept}
Hire Date: ${emp.hireDate}
Manager: ${emp.manager}
Current Stage: ${emp.stage}

ONBOARDING PROGRESS: ${emp.onboardingPct}%
${'#'.repeat(Math.floor(emp.onboardingPct / 5))}${'_'.repeat(20 - Math.floor(emp.onboardingPct / 5))} ${emp.onboardingPct}%

DOCUMENTS ON FILE:
${emp.documents.map(d => '  [x] ' + d).join('\n')}
${emp.complianceStatus === 'In Progress' ? '  [ ] I-9 Employment Authorization\n  [ ] RBAC Certification\n  [ ] Data Privacy Training' : ''}

COMPLIANCE STATUS: ${emp.complianceStatus}
${emp.complianceStatus === 'In Progress' ? '[ACTION] Outstanding compliance items must be completed within 30 days of hire date.' : emp.complianceStatus === 'Exit Pending' ? '[ACTION] Exit clearance requires: equipment return, access revocation, knowledge transfer sign-off, and final paycheck processing.' : '[OK] All compliance requirements satisfied.'}

AI ASSESSMENT:
${emp.stage === 'Day 1-30' ? 'Employee in critical onboarding window. AI recommends buddy assignment and weekly check-ins for first 90 days.' : emp.stage === 'Exit Process' ? 'Exit interview scheduled via Org Design AI module. Knowledge transfer gaps flagged for ' + emp.dept + ' team.' : 'Employee lifecycle tracking nominal. No interventions required.'}

Automated by G42 HC Operations Intelligence Agent`;
    }

    function toggleEmpReport(id) {
        const modal = document.getElementById('emp-modal-' + id);
        if (modal) {
            modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
            AppState.auditLogger.logEvent('HC_OPS', 'VIEW_LIFECYCLE', `Viewed lifecycle report for ${id}`);
        }
    }

    function generatePath(id) {
        const btn = document.getElementById('assign-btn-' + id);
        if (!btn) return;
        btn.innerHTML = '<span class="health-dot" style="display:inline-block;margin-right:8px;background:#f1c40f;animation:none;"></span> Mapping Skills...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = 'Assigned Path';
            btn.classList.replace('btn-primary', 'btn-secondary');
            document.getElementById('path-details-' + id).style.display = 'block';
            AppState.auditLogger.logEvent('L_AND_D', 'ASSIGN_PATH', `Assigned curated learning journey to employee ID: ${id}`);
        }, 1200);
    }

    function switchSection(section) {
        activeSection = section;
        render();
    }

    function render() {
        const area = document.getElementById('content-area');

        area.innerHTML = `
            <div class="animate-fade">
                <div class="section-header">
                    <h2 class="section-title">Human Capital Operations</h2>
                    <p class="section-desc">Full employee lifecycle management: onboarding, compliance tracking, document management, L&D operations, and offboarding workflows.</p>
                </div>

                <!-- KPI Metrics -->
                <div class="metrics-grid stagger">
                    <div class="metric-card indigo">
                        <div class="metric-label">Active Employees</div>
                        <div class="metric-value">${lifecycleStats.totalActive}</div>
                    </div>
                    <div class="metric-card cyan">
                        <div class="metric-label">Currently Onboarding</div>
                        <div class="metric-value">${lifecycleStats.onboarding}</div>
                    </div>
                    <div class="metric-card emerald">
                        <div class="metric-label">Compliance Rate</div>
                        <div class="metric-value">${lifecycleStats.complianceRate}%</div>
                    </div>
                    <div class="metric-card amber">
                        <div class="metric-label">Avg Time to Productivity</div>
                        <div class="metric-value">${lifecycleStats.avgTimeToProductivity}</div>
                    </div>
                </div>

                <!-- Section Tabs -->
                <div style="display:flex;gap:4px;margin-bottom:24px;border-bottom:2px solid var(--border);padding-bottom:0;">
                    ${['lifecycle', 'compliance', 'learning'].map(s => `
                        <button style="padding:10px 20px;font-size:13px;font-weight:${activeSection === s ? '600' : '400'};
                            border:none;background:${activeSection === s ? 'var(--primary)' : 'transparent'};
                            color:${activeSection === s ? '#fff' : 'var(--text-secondary)'};
                            border-radius:6px 6px 0 0;cursor:pointer;transition:all 0.2s;"
                            onclick="HCOperations.switchSection('${s}')">
                            ${s === 'lifecycle' ? 'Employee Lifecycle' : s === 'compliance' ? 'Compliance Tracker' : 'L&D Operations'}
                        </button>
                    `).join('')}
                </div>

                <div id="section-content"></div>
            </div>
        `;

        const content = document.getElementById('section-content');
        if (activeSection === 'lifecycle') renderLifecycle(content);
        else if (activeSection === 'compliance') renderCompliance(content);
        else if (activeSection === 'learning') renderLearning(content);
    }

    function renderLifecycle(container) {
        const stageCounts = {};
        employees.forEach(e => { stageCounts[e.stage] = (stageCounts[e.stage] || 0) + 1; });

        container.innerHTML = `
            <!-- Lifecycle Pipeline -->
            <div class="card" style="margin-bottom:24px;">
                <div class="card-header">
                    <span class="card-title">Employee Lifecycle Pipeline</span>
                </div>
                <div class="pipeline">
                    ${['Day 1-30', 'In Probation', 'Onboarded', 'Exit Process'].map((stage, i, arr) => {
                        const count = stageCounts[stage] || 0;
                        return `<span class="pipeline-step ${count > 0 ? 'active' : ''}">${stage}${count > 0 ? ' (' + count + ')' : ''}</span>
                            ${i < arr.length - 1 ? '<span class="pipeline-arrow">-></span>' : ''}`;
                    }).join('')}
                </div>
            </div>

            <!-- Employee Cards -->
            <div class="grid-2 stagger">
                ${employees.map(e => {
                    const statusColor = e.status === 'Active' ? 'emerald' : e.status === 'Onboarding' ? 'cyan' : 'amber';
                    const compColor = e.complianceStatus === 'Complete' ? 'var(--success)' : e.complianceStatus === 'In Progress' ? 'var(--amber)' : 'var(--rose)';
                    return `
                    <div class="card-gradient" style="border-left:4px solid ${e.status === 'Offboarding' ? 'var(--rose)' : e.status === 'Onboarding' ? 'var(--info)' : 'var(--success)'};">
                        <div class="flex items-center justify-between" style="margin-bottom:10px;">
                            <div>
                                <div style="font-family:var(--font-heading);font-weight:700;font-size:15px;">${e.name}</div>
                                <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${e.id} | ${e.role} | ${e.dept}</div>
                            </div>
                            <div style="display:flex;gap:6px;">
                                <span class="badge badge-${statusColor}">${e.status}</span>
                                <span class="badge badge-slate">${e.stage}</span>
                            </div>
                        </div>

                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px;margin-bottom:10px;">
                            <div style="background:var(--bg);padding:6px 8px;border-radius:4px;">
                                <span style="color:var(--text-muted);">Hire Date:</span> <strong>${e.hireDate}</strong>
                            </div>
                            <div style="background:var(--bg);padding:6px 8px;border-radius:4px;">
                                <span style="color:var(--text-muted);">Manager:</span> <strong>${e.manager}</strong>
                            </div>
                        </div>

                        <!-- Onboarding Progress -->
                        <div style="margin-bottom:10px;">
                            <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:4px;">
                                <span style="color:var(--text-muted);">Onboarding Progress</span>
                                <span style="font-weight:600;color:var(--primary);">${e.onboardingPct}%</span>
                            </div>
                            <div style="width:100%;height:6px;background:var(--border-light);border-radius:3px;overflow:hidden;">
                                <div style="height:100%;width:${e.onboardingPct}%;background:${e.onboardingPct === 100 ? 'var(--success)' : 'var(--primary)'};border-radius:3px;transition:width 0.5s;"></div>
                            </div>
                        </div>

                        <!-- Compliance & Docs -->
                        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:12px;">
                            <span>Compliance: <strong style="color:${compColor};">${e.complianceStatus}</strong></span>
                            <span style="color:var(--text-muted);">Docs: ${e.documents.length} on file</span>
                        </div>

                        <button class="btn btn-secondary btn-sm" style="width:100%;" onclick="HCOperations.toggleEmpReport('${e.id}')">View Lifecycle Report</button>
                        <div id="emp-modal-${e.id}" style="display:none;margin-top:12px;">
                            <textarea class="form-textarea" style="font-family:var(--font-mono);font-size:11px;min-height:280px;background:var(--bg);color:var(--text-primary);border-radius:4px;" readonly>${generateOnboardingReport(e)}</textarea>
                        </div>
                    </div>`;
                }).join('')}
            </div>
        `;
    }

    function renderCompliance(container) {
        const totalOverdue = complianceItems.reduce((s, c) => s + c.overdue, 0);

        container.innerHTML = `
            <div class="metrics-grid stagger" style="margin-bottom:24px;">
                <div class="metric-card emerald">
                    <div class="metric-label">Doc Completion Rate</div>
                    <div class="metric-value">${lifecycleStats.documentCompletionRate}%</div>
                </div>
                <div class="metric-card rose">
                    <div class="metric-label">Total Overdue Items</div>
                    <div class="metric-value">${totalOverdue}</div>
                </div>
                <div class="metric-card indigo">
                    <div class="metric-label">Categories Tracked</div>
                    <div class="metric-value">${complianceItems.length}</div>
                </div>
                <div class="metric-card amber">
                    <div class="metric-label">Offboarding Queue</div>
                    <div class="metric-value">${lifecycleStats.offboarding}</div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <span class="card-title">Enterprise Compliance Tracker</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:14px;">
                    ${complianceItems.map(c => {
                        const pct = ((c.completed / c.total) * 100).toFixed(1);
                        const statusColor = c.status === 'Complete' ? 'var(--success)' : c.status === 'Healthy' ? 'var(--primary)' : c.status === 'Critical' ? 'var(--rose)' : 'var(--amber)';
                        return `
                        <div style="border:1px solid var(--border-light);border-radius:6px;padding:14px;border-left:4px solid ${statusColor};">
                            <div class="flex items-center justify-between" style="margin-bottom:8px;">
                                <div style="font-weight:600;font-size:14px;">${c.category}</div>
                                <div style="display:flex;gap:12px;font-size:12px;">
                                    <span>${c.completed}/${c.total} completed</span>
                                    ${c.overdue > 0 ? `<span style="color:var(--rose);font-weight:600;">${c.overdue} overdue</span>` : '<span style="color:var(--success);">All clear</span>'}
                                </div>
                            </div>
                            <div style="width:100%;height:8px;background:var(--border-light);border-radius:4px;overflow:hidden;">
                                <div style="height:100%;width:${pct}%;background:${statusColor};border-radius:4px;"></div>
                            </div>
                            <div style="font-size:11px;color:var(--text-muted);margin-top:6px;">
                                ${c.status === 'Critical' ? 'AI Alert: High volume of overdue items. Auto-escalation emails queued to department heads.' : c.status === 'Action Needed' ? 'AI nudge reminders scheduled for outstanding employees.' : 'Tracking nominal. No intervention required.'}
                            </div>
                        </div>`;
                    }).join('')}
                </div>
                <div id="compliance-chart" style="width:100%;height:280px;margin-top:16px;"></div>
            </div>
        `;

        setTimeout(() => {
            const el = document.getElementById('compliance-chart');
            if (el && typeof Plotly !== 'undefined') {
                Plotly.newPlot('compliance-chart', [{
                    type: 'bar', name: 'Completed',
                    x: complianceItems.map(c => c.category.split(' ').slice(0, 2).join(' ')),
                    y: complianceItems.map(c => c.completed),
                    marker: { color: '#10b981' }
                }, {
                    type: 'bar', name: 'Overdue',
                    x: complianceItems.map(c => c.category.split(' ').slice(0, 2).join(' ')),
                    y: complianceItems.map(c => c.overdue),
                    marker: { color: '#f43f5e' }
                }], {
                    barmode: 'stack', paper_bgcolor: 'transparent', plot_bgcolor: 'transparent',
                    font: { family: 'Inter, sans-serif', size: 11, color: '#64748b' },
                    margin: { t: 20, b: 60, l: 50, r: 20 },
                    yaxis: { title: 'Employees', gridcolor: '#e2e8f0' },
                    legend: { orientation: 'h', y: -0.25 }
                }, { responsive: true, displayModeBar: false });
            }
        }, 300);
    }

    function renderLearning(container) {
        container.innerHTML = `
            <div class="card" style="margin-bottom:24px;">
                <div class="card-header border-0">
                    <span class="card-title">Skill Gap Topography</span>
                </div>
                <div style="font-size:13px; color:var(--text-secondary); margin-bottom:12px;">Active AI assessment of the workforce reveals the following immediate upskilling requirements to meet Q4 deliverables:</div>

                <div style="display:flex; flex-direction:column; gap:16px;">
                    ${skillGaps.map(g => `
                        <div style="border:1px solid var(--border-light); border-radius:6px; padding:16px;">
                            <div class="flex items-center justify-between" style="margin-bottom:8px;">
                                <div>
                                    <div style="font-weight:600; font-size:14px;">${g.name} <span style="font-weight:400; color:var(--text-muted);">| ${g.role}</span></div>
                                    <div style="font-size:12px; color:var(--rose); margin-top:4px;">Identified AI Gap: ${g.gap}</div>
                                </div>
                                <button id="assign-btn-${g.id}" class="btn btn-primary btn-sm" onclick="HCOperations.generatePath(${g.id})">Auto-Curate Path</button>
                            </div>
                            <div id="path-details-${g.id}" style="display:none; margin-top:16px; background:var(--bg); padding:12px; border-radius:4px;">
                                <div style="font-size:11px; font-weight:600; color:var(--text-secondary); margin-bottom:8px; display:flex; justify-content:space-between;">
                                    <span>ASSIGNED LEARNING JOURNEY</span>
                                    <span style="color:var(--primary);">${g.comp}% Complete</span>
                                </div>
                                <div style="display:flex; gap:8px;">
                                    ${g.courses.map((c, i) => `
                                        <div style="flex:1; background:var(--card-bg); border:1px solid var(--border); padding:8px; border-radius:4px; font-size:11px; text-align:center;">
                                            <div style="color:var(--text-muted); margin-bottom:4px;">Step ${i + 1}</div>
                                            <div style="font-weight:500;">${c}</div>
                                        </div>
                                    `).join('')}
                                </div>
                                <div style="width:100%; height:4px; background:var(--border-light); border-radius:2px; margin-top:12px; overflow:hidden;">
                                    <div style="height:100%; width:${g.comp}%; background:var(--primary);"></div>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    return { render, toggleEmpReport, generatePath, switchSection };
})();

window.HCOperations = HCOperations;

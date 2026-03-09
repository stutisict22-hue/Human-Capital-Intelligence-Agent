// Talent Acquisition Analytics Module
const TalentAcquisition = (() => {
    const requisitions = [
        { id: 'REQ-1041', title: 'Senior AI Engineer', dept: 'Technical', priority: 'Critical', status: 'Active', applicants: 142, shortlisted: 18, interviewed: 7, offered: 2, daysOpen: 14, source: 'LinkedIn', hiringManager: 'Dr. Farah Al-Mansouri' },
        { id: 'REQ-1042', title: 'Cloud Security Architect', dept: 'Infrastructure', priority: 'High', status: 'Active', applicants: 89, shortlisted: 12, interviewed: 5, offered: 1, daysOpen: 22, source: 'Referral', hiringManager: 'James Wilson' },
        { id: 'REQ-1043', title: 'VP of Data Strategy', dept: 'Executive', priority: 'Critical', status: 'Active', applicants: 34, shortlisted: 6, interviewed: 3, offered: 0, daysOpen: 31, source: 'Executive Search', hiringManager: 'Board Committee' },
        { id: 'REQ-1044', title: 'Compliance Officer', dept: 'Legal', priority: 'Medium', status: 'Active', applicants: 67, shortlisted: 9, interviewed: 4, offered: 1, daysOpen: 18, source: 'Job Board', hiringManager: 'Noor Al-Rashid' },
        { id: 'REQ-1045', title: 'ML Platform Engineer', dept: 'Technical', priority: 'High', status: 'Filled', applicants: 118, shortlisted: 15, interviewed: 6, offered: 2, daysOpen: 26, source: 'LinkedIn', hiringManager: 'David Chen' },
        { id: 'REQ-1046', title: 'Enterprise Account Exec', dept: 'Sales', priority: 'Medium', status: 'Active', applicants: 53, shortlisted: 8, interviewed: 3, offered: 0, daysOpen: 12, source: 'Careers Page', hiringManager: 'Sofia Martinez' },
    ];

    const sourceEffectiveness = [
        { source: 'LinkedIn', applicants: 312, hires: 14, costPerHire: 4200, qualityScore: 91 },
        { source: 'Referral', applicants: 87, hires: 11, costPerHire: 1800, qualityScore: 96 },
        { source: 'Executive Search', applicants: 22, hires: 3, costPerHire: 28000, qualityScore: 94 },
        { source: 'Job Board', applicants: 198, hires: 8, costPerHire: 3100, qualityScore: 82 },
        { source: 'Careers Page', applicants: 245, hires: 6, costPerHire: 900, qualityScore: 78 },
        { source: 'University', applicants: 156, hires: 9, costPerHire: 2400, qualityScore: 85 },
    ];

    function generateReqReport(req) {
        return `G42 ENTERPRISE - REQUISITION INTELLIGENCE REPORT
=============================================

Requisition: ${req.id} | ${req.title}
Department: ${req.dept} | Priority: ${req.priority}
Hiring Manager: ${req.hiringManager}
Days Open: ${req.daysOpen}

FUNNEL ANALYTICS:
  Applied:      ${req.applicants}
  AI Shortlist:  ${req.shortlisted} (${((req.shortlisted/req.applicants)*100).toFixed(1)}% pass rate)
  Interviewed:   ${req.interviewed}
  Offers Made:   ${req.offered}
  Conversion:    ${((req.offered/req.applicants)*100).toFixed(1)}%

SOURCE CHANNEL: ${req.source}

AI RISK ASSESSMENT:
${req.daysOpen > 25 ? '  [WARNING] Requisition aging beyond 25-day SLA. Recommend expanding source channels and adjusting JD keywords for broader reach.' : '  [OK] Requisition within acceptable SLA window.'}
${req.shortlisted < 10 ? '  [FLAG] Low shortlist volume. AI recommends relaxing 1-2 non-critical skill filters.' : '  [OK] Healthy shortlist pipeline.'}

COMPETITIVE INTELLIGENCE:
  Market demand for "${req.title}" roles is ${req.priority === 'Critical' ? 'extremely high' : 'moderate'}.
  Estimated time-to-fill benchmark: ${req.dept === 'Executive' ? '45-60' : '20-35'} days.

Automated by G42 Talent Acquisition Intelligence Agent`;
    }

    function toggleReqReport(id) {
        const modal = document.getElementById('req-modal-' + id);
        if (modal) {
            modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
            AppState.auditLogger.logEvent('TALENT_ACQ', 'VIEW_REPORT', `Viewed requisition report for ${id}`);
        }
    }

    function render() {
        const area = document.getElementById('content-area');
        const totalApplicants = requisitions.reduce((s, r) => s + r.applicants, 0);
        const activeReqs = requisitions.filter(r => r.status === 'Active').length;
        const avgDaysOpen = Math.round(requisitions.filter(r => r.status === 'Active').reduce((s, r) => s + r.daysOpen, 0) / activeReqs);
        const totalOffers = requisitions.reduce((s, r) => s + r.offered, 0);

        area.innerHTML = `
            <div class="animate-fade">
                <div class="section-header">
                    <h2 class="section-title">Talent Acquisition Intelligence</h2>
                    <p class="section-desc">Real-time requisition tracking, funnel analytics, source effectiveness, and AI-driven hiring recommendations across all departments.</p>
                </div>

                <!-- KPI Metrics -->
                <div class="metrics-grid stagger">
                    <div class="metric-card indigo">
                        <div class="metric-label">Active Requisitions</div>
                        <div class="metric-value">${activeReqs}</div>
                    </div>
                    <div class="metric-card cyan">
                        <div class="metric-label">Total Applicants</div>
                        <div class="metric-value">${totalApplicants}</div>
                    </div>
                    <div class="metric-card emerald">
                        <div class="metric-label">Offers Extended</div>
                        <div class="metric-value">${totalOffers}</div>
                    </div>
                    <div class="metric-card amber">
                        <div class="metric-label">Avg Days to Fill</div>
                        <div class="metric-value">${avgDaysOpen}d</div>
                    </div>
                </div>

                <!-- Source Effectiveness -->
                <div class="card" style="margin-bottom:24px;">
                    <div class="card-header">
                        <span class="card-title">Source Channel Effectiveness (AI Benchmarked)</span>
                    </div>
                    <div style="overflow-x:auto;">
                        <table class="data-table" style="width:100%;text-align:left;border-collapse:collapse;font-size:13px;">
                            <thead>
                                <tr style="border-bottom:2px solid var(--border);color:var(--text-muted);">
                                    <th style="padding:10px;">Source</th>
                                    <th style="padding:10px;">Applicants</th>
                                    <th style="padding:10px;">Hires</th>
                                    <th style="padding:10px;">Conversion</th>
                                    <th style="padding:10px;">Cost/Hire</th>
                                    <th style="padding:10px;">Quality Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${sourceEffectiveness.map(s => `
                                    <tr style="border-bottom:1px solid var(--border-light);">
                                        <td style="padding:10px;font-weight:500;">${s.source}</td>
                                        <td style="padding:10px;">${s.applicants}</td>
                                        <td style="padding:10px;color:var(--success);font-weight:600;">${s.hires}</td>
                                        <td style="padding:10px;">${((s.hires/s.applicants)*100).toFixed(1)}%</td>
                                        <td style="padding:10px;font-family:var(--font-mono);">$${s.costPerHire.toLocaleString()}</td>
                                        <td style="padding:10px;">
                                            <span style="color:${s.qualityScore >= 90 ? 'var(--success)' : s.qualityScore >= 85 ? 'var(--primary)' : 'var(--amber)'}; font-weight:600;">${s.qualityScore}%</span>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                    <div id="source-chart" style="width:100%;height:280px;margin-top:16px;"></div>
                </div>

                <!-- Requisition Cards -->
                <h3 style="font-family:var(--font-heading);font-size:16px;margin-bottom:12px;">Active Requisition Pipeline</h3>
                <div class="grid-2 stagger">
                    ${requisitions.map(r => `
                        <div class="card-gradient" style="opacity:${r.status === 'Filled' ? '0.7' : '1'}; border-left:4px solid ${r.priority === 'Critical' ? 'var(--rose)' : r.priority === 'High' ? 'var(--amber)' : 'var(--primary)'};">
                            <div class="flex items-center justify-between" style="margin-bottom:12px;">
                                <div>
                                    <div style="font-family:var(--font-heading);font-weight:700;font-size:15px;color:var(--text-primary);">${r.title}</div>
                                    <div style="font-size:12px;color:var(--text-muted);margin-top:2px;">${r.id} | ${r.dept} | Manager: ${r.hiringManager}</div>
                                </div>
                                <div style="display:flex;gap:6px;">
                                    <span class="badge badge-${r.priority === 'Critical' ? 'rose' : r.priority === 'High' ? 'amber' : 'slate'}">${r.priority}</span>
                                    <span class="badge badge-${r.status === 'Active' ? 'emerald' : 'indigo'}">${r.status}</span>
                                </div>
                            </div>

                            <!-- Mini Funnel -->
                            <div style="display:flex;gap:4px;align-items:center;margin-bottom:12px;font-size:11px;">
                                <div style="flex:1;text-align:center;padding:6px;background:var(--bg);border-radius:4px;">
                                    <div style="color:var(--text-muted);">Applied</div>
                                    <div style="font-weight:700;font-size:16px;color:var(--primary);">${r.applicants}</div>
                                </div>
                                <span style="color:var(--text-muted);">-></span>
                                <div style="flex:1;text-align:center;padding:6px;background:var(--bg);border-radius:4px;">
                                    <div style="color:var(--text-muted);">Shortlisted</div>
                                    <div style="font-weight:700;font-size:16px;color:var(--info);">${r.shortlisted}</div>
                                </div>
                                <span style="color:var(--text-muted);">-></span>
                                <div style="flex:1;text-align:center;padding:6px;background:var(--bg);border-radius:4px;">
                                    <div style="color:var(--text-muted);">Interview</div>
                                    <div style="font-weight:700;font-size:16px;color:var(--amber);">${r.interviewed}</div>
                                </div>
                                <span style="color:var(--text-muted);">-></span>
                                <div style="flex:1;text-align:center;padding:6px;background:var(--bg);border-radius:4px;">
                                    <div style="color:var(--text-muted);">Offered</div>
                                    <div style="font-weight:700;font-size:16px;color:var(--success);">${r.offered}</div>
                                </div>
                            </div>

                            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-secondary);margin-bottom:12px;">
                                <span>Source: <strong>${r.source}</strong></span>
                                <span>Open: <strong style="color:${r.daysOpen > 25 ? 'var(--rose)' : 'var(--success)'};">${r.daysOpen} days</strong></span>
                            </div>

                            <button class="btn btn-secondary btn-sm" style="width:100%;" onclick="TalentAcquisition.toggleReqReport('${r.id}')">View AI Requisition Report</button>

                            <div id="req-modal-${r.id}" style="display:none;margin-top:12px;">
                                <textarea class="form-textarea" style="font-family:var(--font-mono);font-size:11px;min-height:260px;background:var(--bg);color:var(--text-primary);border-radius:4px;" readonly>${generateReqReport(r)}</textarea>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        // Render source chart
        setTimeout(() => {
            const chartEl = document.getElementById('source-chart');
            if (chartEl && typeof Plotly !== 'undefined') {
                Plotly.newPlot('source-chart', [{
                    type: 'bar',
                    x: sourceEffectiveness.map(s => s.source),
                    y: sourceEffectiveness.map(s => s.hires),
                    name: 'Hires',
                    marker: { color: '#4f46e5' }
                }, {
                    type: 'scatter',
                    mode: 'lines+markers',
                    x: sourceEffectiveness.map(s => s.source),
                    y: sourceEffectiveness.map(s => s.qualityScore),
                    name: 'Quality Score',
                    yaxis: 'y2',
                    marker: { color: '#10b981', size: 8 },
                    line: { color: '#10b981', width: 2 }
                }], {
                    paper_bgcolor: 'transparent',
                    plot_bgcolor: 'transparent',
                    font: { family: 'Inter, sans-serif', size: 11, color: '#64748b' },
                    margin: { t: 20, b: 40, l: 40, r: 50 },
                    yaxis: { title: 'Hires', gridcolor: '#e2e8f0' },
                    yaxis2: { title: 'Quality %', overlaying: 'y', side: 'right', range: [60, 100] },
                    legend: { orientation: 'h', y: -0.2 },
                    barmode: 'group'
                }, { responsive: true, displayModeBar: false });
            }
        }, 300);
    }

    return { render, toggleReqReport };
})();

window.TalentAcquisition = TalentAcquisition;

// Total Rewards Modeling & Benchmarking Module
const TotalRewards = (() => {
    const compBands = [
        { level: 'IC1 (Junior)', base: [65, 85], totalCash: [75, 100], equity: '0-5K', headcount: 142 },
        { level: 'IC2 (Mid)', base: [90, 120], totalCash: [110, 150], equity: '5-15K', headcount: 218 },
        { level: 'IC3 (Senior)', base: [130, 170], totalCash: [160, 210], equity: '15-40K', headcount: 164 },
        { level: 'IC4 (Staff)', base: [165, 210], totalCash: [200, 270], equity: '40-80K', headcount: 67 },
        { level: 'IC5 (Principal)', base: [200, 260], totalCash: [250, 340], equity: '80-150K', headcount: 23 },
        { level: 'M1 (Manager)', base: [140, 180], totalCash: [170, 230], equity: '20-50K', headcount: 89 },
        { level: 'M2 (Director)', base: [180, 240], totalCash: [230, 320], equity: '50-120K', headcount: 34 },
        { level: 'E1 (VP+)', base: [250, 350], totalCash: [320, 480], equity: '120-300K', headcount: 12 },
    ];

    const deptSpend = [
        { dept: 'Technical', headcount: 312, avgBase: 148000, avgTotal: 192000, benefitsCost: 18200, compRatio: 1.04 },
        { dept: 'Sales', headcount: 87, avgBase: 125000, avgTotal: 178000, benefitsCost: 16800, compRatio: 0.98 },
        { dept: 'Infrastructure', headcount: 64, avgBase: 142000, avgTotal: 184000, benefitsCost: 17500, compRatio: 1.01 },
        { dept: 'Executive', headcount: 12, avgBase: 285000, avgTotal: 410000, benefitsCost: 24000, compRatio: 1.07 },
        { dept: 'Legal', headcount: 28, avgBase: 155000, avgTotal: 195000, benefitsCost: 17800, compRatio: 0.96 },
        { dept: 'HR', headcount: 45, avgBase: 112000, avgTotal: 138000, benefitsCost: 15600, compRatio: 0.99 },
    ];

    const benefitsUtilization = [
        { benefit: 'Health Insurance (Premium)', enrolled: 94, cost: 12400, satisfaction: 91 },
        { benefit: 'Dental & Vision', enrolled: 88, cost: 2800, satisfaction: 85 },
        { benefit: 'Life & Disability', enrolled: 72, cost: 1600, satisfaction: 78 },
        { benefit: 'Retirement (401K Match)', enrolled: 81, cost: 8200, satisfaction: 92 },
        { benefit: 'Wellness Stipend', enrolled: 67, cost: 3000, satisfaction: 89 },
        { benefit: 'Learning & Dev Budget', enrolled: 58, cost: 5000, satisfaction: 94 },
        { benefit: 'Remote Work Allowance', enrolled: 91, cost: 2400, satisfaction: 96 },
        { benefit: 'Stock Options (RSU)', enrolled: 44, cost: 0, satisfaction: 88 },
    ];

    const marketBenchmark = [
        { role: 'AI Engineer', g42P50: 165, marketP50: 158, marketP75: 182, gap: '+4.4%' },
        { role: 'Cloud Architect', g42P50: 172, marketP50: 168, marketP75: 195, gap: '+2.4%' },
        { role: 'Data Scientist', g42P50: 148, marketP50: 145, marketP75: 170, gap: '+2.1%' },
        { role: 'DevOps Engineer', g42P50: 142, marketP50: 140, marketP75: 162, gap: '+1.4%' },
        { role: 'Product Manager', g42P50: 155, marketP50: 150, marketP75: 175, gap: '+3.3%' },
        { role: 'Sales Director', g42P50: 168, marketP50: 172, marketP75: 198, gap: '-2.3%' },
        { role: 'HRBP', g42P50: 115, marketP50: 110, marketP75: 128, gap: '+4.5%' },
        { role: 'Compliance Officer', g42P50: 138, marketP50: 142, marketP75: 160, gap: '-2.8%' },
    ];

    function generateCompReport(emp) {
        const dept = deptSpend.find(d => d.dept === emp.dept) || deptSpend[0];
        return `G42 ENTERPRISE - TOTAL REWARDS ANALYSIS
=============================================

Department: ${emp.dept}
Headcount: ${dept.headcount}
Generated: ${new Date().toLocaleDateString('en-GB')}

COMPENSATION OVERVIEW:
  Avg Base Salary:      $${dept.avgBase.toLocaleString()}
  Avg Total Cash Comp:  $${dept.avgTotal.toLocaleString()}
  Avg Benefits Cost:    $${dept.benefitsCost.toLocaleString()} per employee/year
  Comp Ratio vs Market: ${dept.compRatio.toFixed(2)} (${dept.compRatio >= 1 ? 'Above' : 'Below'} Market)

TOTAL DEPARTMENT SPEND:
  Base Payroll:   $${(dept.avgBase * dept.headcount / 1000000).toFixed(1)}M
  Total Cash:     $${(dept.avgTotal * dept.headcount / 1000000).toFixed(1)}M
  Benefits Load:  $${(dept.benefitsCost * dept.headcount / 1000000).toFixed(1)}M
  Fully Loaded:   $${((dept.avgTotal + dept.benefitsCost) * dept.headcount / 1000000).toFixed(1)}M

AI RECOMMENDATIONS:
${dept.compRatio < 1 ? `  [WARNING] Comp ratio below 1.0 indicates pay below market median.
  Risk of attrition for high performers. Recommend targeted P75 adjustments.` : `  [OK] Comp ratio healthy at ${dept.compRatio.toFixed(2)}. Maintains competitive positioning.`}
  Total benefits utilization is tracking at 74% avg enrollment.
  Recommend increasing awareness for underutilized programs.

Automated by G42 Total Rewards Intelligence Agent`;
    }

    function toggleDeptReport(dept) {
        const modal = document.getElementById('dept-modal-' + dept.replace(/\s/g, ''));
        if (modal) {
            modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
            AppState.auditLogger.logEvent('TOTAL_REWARDS', 'VIEW_REPORT', `Viewed compensation report for ${dept}`);
        }
    }

    let activeTab = 'overview';

    function switchTab(tab) {
        activeTab = tab;
        render();
    }

    function render() {
        const area = document.getElementById('content-area');
        const totalHeadcount = deptSpend.reduce((s, d) => s + d.headcount, 0);
        const totalPayroll = deptSpend.reduce((s, d) => s + (d.avgTotal * d.headcount), 0);
        const totalBenefits = deptSpend.reduce((s, d) => s + (d.benefitsCost * d.headcount), 0);
        const avgCompRatio = (deptSpend.reduce((s, d) => s + d.compRatio, 0) / deptSpend.length).toFixed(2);

        area.innerHTML = `
            <div class="animate-fade">
                <div class="section-header">
                    <h2 class="section-title">Total Rewards Intelligence</h2>
                    <p class="section-desc">Compensation modeling, market benchmarking, benefits analytics, and AI-driven pay equity recommendations across the enterprise.</p>
                </div>

                <!-- KPI Row -->
                <div class="metrics-grid stagger">
                    <div class="metric-card indigo">
                        <div class="metric-label">Total Workforce</div>
                        <div class="metric-value">${totalHeadcount}</div>
                    </div>
                    <div class="metric-card emerald">
                        <div class="metric-label">Annual Cash Comp</div>
                        <div class="metric-value">$${(totalPayroll / 1000000).toFixed(1)}M</div>
                    </div>
                    <div class="metric-card cyan">
                        <div class="metric-label">Benefits Spend</div>
                        <div class="metric-value">$${(totalBenefits / 1000000).toFixed(1)}M</div>
                    </div>
                    <div class="metric-card purple">
                        <div class="metric-label">Avg Comp Ratio</div>
                        <div class="metric-value">${avgCompRatio}x</div>
                    </div>
                </div>

                <!-- Tab Navigation -->
                <div style="display:flex;gap:4px;margin-bottom:24px;border-bottom:2px solid var(--border);padding-bottom:0;">
                    ${['overview', 'benchmarking', 'benefits'].map(tab => `
                        <button style="padding:10px 20px;font-size:13px;font-weight:${activeTab === tab ? '600' : '400'};
                            border:none;background:${activeTab === tab ? 'var(--primary)' : 'transparent'};
                            color:${activeTab === tab ? '#fff' : 'var(--text-secondary)'};
                            border-radius:6px 6px 0 0;cursor:pointer;transition:all 0.2s;"
                            onclick="TotalRewards.switchTab('${tab}')">
                            ${tab === 'overview' ? 'Comp Bands & Dept Spend' : tab === 'benchmarking' ? 'Market Benchmarking' : 'Benefits Analytics'}
                        </button>
                    `).join('')}
                </div>

                <div id="tab-content"></div>
            </div>
        `;

        const tabContent = document.getElementById('tab-content');
        if (activeTab === 'overview') renderOverview(tabContent);
        else if (activeTab === 'benchmarking') renderBenchmarking(tabContent);
        else if (activeTab === 'benefits') renderBenefits(tabContent);
    }

    function renderOverview(container) {
        container.innerHTML = `
            <!-- Compensation Bands -->
            <div class="card" style="margin-bottom:24px;">
                <div class="card-header">
                    <span class="card-title">Compensation Band Structure (USD $K)</span>
                </div>
                <div style="overflow-x:auto;">
                    <table class="data-table" style="width:100%;text-align:left;border-collapse:collapse;font-size:13px;">
                        <thead>
                            <tr style="border-bottom:2px solid var(--border);color:var(--text-muted);">
                                <th style="padding:10px;">Level</th>
                                <th style="padding:10px;">Base Range ($K)</th>
                                <th style="padding:10px;">Total Cash ($K)</th>
                                <th style="padding:10px;">Equity Grant</th>
                                <th style="padding:10px;">Headcount</th>
                                <th style="padding:10px;">Band Width</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${compBands.map(b => {
                                const width = ((b.base[1] - b.base[0]) / b.base[0] * 100).toFixed(0);
                                return `
                                <tr style="border-bottom:1px solid var(--border-light);">
                                    <td style="padding:10px;font-weight:600;">${b.level}</td>
                                    <td style="padding:10px;font-family:var(--font-mono);">$${b.base[0]}K - $${b.base[1]}K</td>
                                    <td style="padding:10px;font-family:var(--font-mono);color:var(--primary);">$${b.totalCash[0]}K - $${b.totalCash[1]}K</td>
                                    <td style="padding:10px;font-size:12px;">$${b.equity}</td>
                                    <td style="padding:10px;font-weight:600;">${b.headcount}</td>
                                    <td style="padding:10px;">
                                        <div style="display:flex;align-items:center;gap:8px;">
                                            <div style="flex:1;height:6px;background:var(--border-light);border-radius:3px;overflow:hidden;">
                                                <div style="height:100%;width:${Math.min(width, 100)}%;background:var(--primary);border-radius:3px;"></div>
                                            </div>
                                            <span style="font-size:11px;color:var(--text-muted);">${width}%</span>
                                        </div>
                                    </td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
                <div id="band-chart" style="width:100%;height:300px;margin-top:16px;"></div>
            </div>

            <!-- Department Spend -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">Department Compensation Overview</span>
                </div>
                <div class="grid-2 stagger" style="margin-top:8px;">
                    ${deptSpend.map(d => `
                        <div style="border:1px solid var(--border-light);border-radius:6px;padding:16px;border-left:4px solid ${d.compRatio >= 1 ? 'var(--success)' : 'var(--rose)'};">
                            <div class="flex items-center justify-between" style="margin-bottom:10px;">
                                <div style="font-weight:700;font-size:15px;">${d.dept}</div>
                                <div style="display:flex;gap:6px;">
                                    <span class="badge badge-slate">${d.headcount} HC</span>
                                    <span class="badge ${d.compRatio >= 1 ? 'badge-emerald' : 'badge-rose'}">${d.compRatio.toFixed(2)}x</span>
                                </div>
                            </div>
                            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:12px;margin-bottom:12px;">
                                <div style="background:var(--bg);padding:8px;border-radius:4px;">
                                    <div style="color:var(--text-muted);">Avg Base</div>
                                    <div style="font-weight:600;color:var(--text-primary);">$${(d.avgBase/1000).toFixed(0)}K</div>
                                </div>
                                <div style="background:var(--bg);padding:8px;border-radius:4px;">
                                    <div style="color:var(--text-muted);">Avg Total Cash</div>
                                    <div style="font-weight:600;color:var(--primary);">$${(d.avgTotal/1000).toFixed(0)}K</div>
                                </div>
                                <div style="background:var(--bg);padding:8px;border-radius:4px;">
                                    <div style="color:var(--text-muted);">Benefits/Head</div>
                                    <div style="font-weight:600;">$${d.benefitsCost.toLocaleString()}</div>
                                </div>
                                <div style="background:var(--bg);padding:8px;border-radius:4px;">
                                    <div style="color:var(--text-muted);">Fully Loaded</div>
                                    <div style="font-weight:600;color:var(--success);">$${((d.avgTotal + d.benefitsCost) * d.headcount / 1000000).toFixed(1)}M</div>
                                </div>
                            </div>
                            <button class="btn btn-secondary btn-sm" style="width:100%;" onclick="TotalRewards.toggleDeptReport('${d.dept}')">AI Compensation Analysis</button>
                            <div id="dept-modal-${d.dept.replace(/\\s/g, '')}" style="display:none;margin-top:12px;">
                                <textarea class="form-textarea" style="font-family:var(--font-mono);font-size:11px;min-height:240px;background:var(--bg);color:var(--text-primary);border-radius:4px;" readonly>${generateCompReport(d)}</textarea>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        setTimeout(() => {
            const el = document.getElementById('band-chart');
            if (el && typeof Plotly !== 'undefined') {
                Plotly.newPlot('band-chart', [{
                    type: 'bar', name: 'Base Low', x: compBands.map(b => b.level), y: compBands.map(b => b.base[0]),
                    marker: { color: 'rgba(79,70,229,0.3)' }
                }, {
                    type: 'bar', name: 'Base High', x: compBands.map(b => b.level), y: compBands.map(b => b.base[1] - b.base[0]),
                    marker: { color: '#4f46e5' }
                }, {
                    type: 'scatter', mode: 'lines+markers', name: 'Total Cash Mid',
                    x: compBands.map(b => b.level), y: compBands.map(b => (b.totalCash[0] + b.totalCash[1]) / 2),
                    marker: { color: '#10b981', size: 8 }, line: { color: '#10b981', width: 2, dash: 'dot' }
                }], {
                    barmode: 'stack', paper_bgcolor: 'transparent', plot_bgcolor: 'transparent',
                    font: { family: 'Inter, sans-serif', size: 11, color: '#64748b' },
                    margin: { t: 20, b: 60, l: 50, r: 20 },
                    yaxis: { title: 'USD ($K)', gridcolor: '#e2e8f0' },
                    legend: { orientation: 'h', y: -0.25 }
                }, { responsive: true, displayModeBar: false });
            }
        }, 300);
    }

    function renderBenchmarking(container) {
        container.innerHTML = `
            <div class="card" style="margin-bottom:24px;">
                <div class="card-header">
                    <span class="card-title">Market Compensation Benchmarking (Base Salary $K)</span>
                </div>
                <div style="font-size:13px;color:var(--text-secondary);margin-bottom:16px;">
                    AI-powered comparison of G42 pay at P50 vs external market P50 and P75 across key roles. Data sourced from aggregated compensation surveys.
                </div>
                <div style="overflow-x:auto;">
                    <table class="data-table" style="width:100%;text-align:left;border-collapse:collapse;font-size:13px;">
                        <thead>
                            <tr style="border-bottom:2px solid var(--border);color:var(--text-muted);">
                                <th style="padding:10px;">Role</th>
                                <th style="padding:10px;">G42 P50</th>
                                <th style="padding:10px;">Market P50</th>
                                <th style="padding:10px;">Market P75</th>
                                <th style="padding:10px;">Gap vs Market</th>
                                <th style="padding:10px;">Position</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${marketBenchmark.map(m => {
                                const isAbove = m.gap.startsWith('+');
                                const pctOfP75 = ((m.g42P50 / m.marketP75) * 100).toFixed(0);
                                return `
                                <tr style="border-bottom:1px solid var(--border-light);">
                                    <td style="padding:10px;font-weight:500;">${m.role}</td>
                                    <td style="padding:10px;font-family:var(--font-mono);font-weight:600;color:var(--primary);">$${m.g42P50}K</td>
                                    <td style="padding:10px;font-family:var(--font-mono);">$${m.marketP50}K</td>
                                    <td style="padding:10px;font-family:var(--font-mono);">$${m.marketP75}K</td>
                                    <td style="padding:10px;font-weight:600;color:${isAbove ? 'var(--success)' : 'var(--rose)'};">${m.gap}</td>
                                    <td style="padding:10px;">
                                        <div style="display:flex;align-items:center;gap:6px;">
                                            <div style="flex:1;height:6px;background:var(--border-light);border-radius:3px;overflow:hidden;position:relative;">
                                                <div style="height:100%;width:${Math.min(pctOfP75, 100)}%;background:${isAbove ? 'var(--success)' : 'var(--rose)'};border-radius:3px;"></div>
                                            </div>
                                            <span style="font-size:11px;color:var(--text-muted);">${pctOfP75}% of P75</span>
                                        </div>
                                    </td>
                                </tr>`;
                            }).join('')}
                        </tbody>
                    </table>
                </div>
                <div id="benchmark-chart" style="width:100%;height:320px;margin-top:16px;"></div>
            </div>

            <!-- Pay Equity Analysis -->
            <div class="card">
                <div class="card-header">
                    <span class="card-title">AI Pay Equity Analysis</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:14px;">
                    <div style="border:1px solid var(--border-light);border-radius:6px;padding:14px;border-left:4px solid var(--success);">
                        <div style="font-weight:600;font-size:14px;margin-bottom:4px;">Gender Pay Gap</div>
                        <div style="font-size:13px;color:var(--text-secondary);">Adjusted gap: <strong style="color:var(--success);">0.8%</strong> (within acceptable threshold of 2%). No statistically significant disparity detected after controlling for role, level, tenure, and location.</div>
                    </div>
                    <div style="border:1px solid var(--border-light);border-radius:6px;padding:14px;border-left:4px solid var(--success);">
                        <div style="font-weight:600;font-size:14px;margin-bottom:4px;">Ethnicity Pay Parity</div>
                        <div style="font-size:13px;color:var(--text-secondary);">Adjusted gap: <strong style="color:var(--success);">1.2%</strong>. All demographic cohorts within equitable bands. Continuous monitoring via quarterly regression analysis.</div>
                    </div>
                    <div style="border:1px solid var(--border-light);border-radius:6px;padding:14px;border-left:4px solid var(--amber);">
                        <div style="font-weight:600;font-size:14px;margin-bottom:4px;">Tenure-Based Compression</div>
                        <div style="font-size:13px;color:var(--text-secondary);">AI detected <strong style="color:var(--amber);">compression risk</strong> for employees with 3-5yr tenure in Technical dept. New hires entering at similar bands to tenured IC3s. Recommend targeted retention adjustments of 8-12%.</div>
                    </div>
                </div>
            </div>
        `;

        setTimeout(() => {
            const el = document.getElementById('benchmark-chart');
            if (el && typeof Plotly !== 'undefined') {
                Plotly.newPlot('benchmark-chart', [{
                    type: 'bar', name: 'G42 P50', x: marketBenchmark.map(m => m.role), y: marketBenchmark.map(m => m.g42P50),
                    marker: { color: '#4f46e5' }
                }, {
                    type: 'bar', name: 'Market P50', x: marketBenchmark.map(m => m.role), y: marketBenchmark.map(m => m.marketP50),
                    marker: { color: '#94a3b8' }
                }, {
                    type: 'scatter', mode: 'lines+markers', name: 'Market P75',
                    x: marketBenchmark.map(m => m.role), y: marketBenchmark.map(m => m.marketP75),
                    marker: { color: '#f43f5e', size: 7 }, line: { color: '#f43f5e', width: 2, dash: 'dash' }
                }], {
                    barmode: 'group', paper_bgcolor: 'transparent', plot_bgcolor: 'transparent',
                    font: { family: 'Inter, sans-serif', size: 11, color: '#64748b' },
                    margin: { t: 20, b: 80, l: 50, r: 20 },
                    yaxis: { title: 'Base Salary ($K)', gridcolor: '#e2e8f0' },
                    legend: { orientation: 'h', y: -0.3 }
                }, { responsive: true, displayModeBar: false });
            }
        }, 300);
    }

    function renderBenefits(container) {
        const avgEnrollment = Math.round(benefitsUtilization.reduce((s, b) => s + b.enrolled, 0) / benefitsUtilization.length);
        const totalAnnualCost = benefitsUtilization.reduce((s, b) => s + b.cost, 0);

        container.innerHTML = `
            <div class="metrics-grid stagger" style="margin-bottom:24px;">
                <div class="metric-card emerald">
                    <div class="metric-label">Avg Enrollment</div>
                    <div class="metric-value">${avgEnrollment}%</div>
                </div>
                <div class="metric-card indigo">
                    <div class="metric-label">Benefits Cost/Employee</div>
                    <div class="metric-value">$${totalAnnualCost.toLocaleString()}</div>
                </div>
                <div class="metric-card cyan">
                    <div class="metric-label">Top Satisfaction</div>
                    <div class="metric-value">Remote Work</div>
                </div>
                <div class="metric-card amber">
                    <div class="metric-label">Lowest Uptake</div>
                    <div class="metric-value">Stock Options</div>
                </div>
            </div>

            <div class="card" style="margin-bottom:24px;">
                <div class="card-header">
                    <span class="card-title">Benefits Utilization & Satisfaction Matrix</span>
                </div>
                <div style="display:flex;flex-direction:column;gap:12px;">
                    ${benefitsUtilization.map(b => `
                        <div style="border:1px solid var(--border-light);border-radius:6px;padding:14px;">
                            <div class="flex items-center justify-between" style="margin-bottom:8px;">
                                <div style="font-weight:600;font-size:14px;">${b.benefit}</div>
                                <div style="display:flex;gap:12px;font-size:12px;">
                                    <span>Enrolled: <strong style="color:${b.enrolled >= 80 ? 'var(--success)' : b.enrolled >= 60 ? 'var(--amber)' : 'var(--rose)'};">${b.enrolled}%</strong></span>
                                    <span>Satisfaction: <strong style="color:var(--primary);">${b.satisfaction}%</strong></span>
                                    ${b.cost > 0 ? `<span style="color:var(--text-muted);">$${b.cost.toLocaleString()}/yr</span>` : '<span style="color:var(--text-muted);">Equity-based</span>'}
                                </div>
                            </div>
                            <div style="display:flex;gap:8px;height:6px;">
                                <div style="flex:1;background:var(--border-light);border-radius:3px;overflow:hidden;" title="Enrollment">
                                    <div style="height:100%;width:${b.enrolled}%;background:var(--success);border-radius:3px;"></div>
                                </div>
                                <div style="flex:1;background:var(--border-light);border-radius:3px;overflow:hidden;" title="Satisfaction">
                                    <div style="height:100%;width:${b.satisfaction}%;background:var(--primary);border-radius:3px;"></div>
                                </div>
                            </div>
                            <div style="display:flex;gap:8px;font-size:10px;color:var(--text-muted);margin-top:4px;">
                                <span style="flex:1;">Enrollment Rate</span>
                                <span style="flex:1;">Satisfaction Score</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div id="benefits-chart" style="width:100%;height:300px;margin-top:16px;"></div>
            </div>
        `;

        setTimeout(() => {
            const el = document.getElementById('benefits-chart');
            if (el && typeof Plotly !== 'undefined') {
                Plotly.newPlot('benefits-chart', [{
                    type: 'bar', name: 'Enrollment %',
                    x: benefitsUtilization.map(b => b.benefit.split('(')[0].trim()),
                    y: benefitsUtilization.map(b => b.enrolled),
                    marker: { color: '#10b981' }
                }, {
                    type: 'bar', name: 'Satisfaction %',
                    x: benefitsUtilization.map(b => b.benefit.split('(')[0].trim()),
                    y: benefitsUtilization.map(b => b.satisfaction),
                    marker: { color: '#4f46e5' }
                }], {
                    barmode: 'group', paper_bgcolor: 'transparent', plot_bgcolor: 'transparent',
                    font: { family: 'Inter, sans-serif', size: 10, color: '#64748b' },
                    margin: { t: 20, b: 80, l: 40, r: 20 },
                    yaxis: { title: '%', gridcolor: '#e2e8f0', range: [0, 100] },
                    legend: { orientation: 'h', y: -0.35 }
                }, { responsive: true, displayModeBar: false });
            }
        }, 300);
    }

    return { render, toggleDeptReport, switchTab };
})();

window.TotalRewards = TotalRewards;

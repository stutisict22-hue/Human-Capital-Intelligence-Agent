// Employer Branding Analytics Module
const EmployerBranding = (() => {
    const brandMetrics = {
        glassdoorRating: 4.3,
        glassdoorReviews: 1842,
        linkedinFollowers: 284000,
        linkedinGrowthMoM: 3.2,
        candidateNPS: 72,
        offerAcceptRate: 88.4,
        careerPageVisits: 45200,
        avgApplicationTime: '4.2 min',
        socialReach: '1.8M',
        evpScore: 87
    };

    const sentimentTrends = [
        { month: 'Oct', positive: 78, neutral: 14, negative: 8 },
        { month: 'Nov', positive: 81, neutral: 12, negative: 7 },
        { month: 'Dec', positive: 76, neutral: 15, negative: 9 },
        { month: 'Jan', positive: 83, neutral: 11, negative: 6 },
        { month: 'Feb', positive: 85, neutral: 10, negative: 5 },
        { month: 'Mar', positive: 87, neutral: 9, negative: 4 },
    ];

    const evpPillars = [
        { pillar: 'Innovation & AI Culture', score: 94, benchmark: 78, insight: 'Top differentiator. Candidates cite "cutting-edge AI work" as #1 attraction driver.' },
        { pillar: 'Compensation & Benefits', score: 82, benchmark: 80, insight: 'At market parity. Total Rewards module recommends P75 adjustment for technical roles.' },
        { pillar: 'Career Growth', score: 88, benchmark: 75, insight: 'L&D programs rated highly. Internal mobility at 22% exceeds industry avg of 15%.' },
        { pillar: 'Work-Life Balance', score: 71, benchmark: 74, insight: 'Below benchmark. Exit interviews flag workload concerns. Actionable via Org Design module.' },
        { pillar: 'Leadership & Purpose', score: 91, benchmark: 72, insight: 'Strong "Build a Future to Believe In" mission resonance across all candidate cohorts.' },
        { pillar: 'Diversity & Inclusion', score: 85, benchmark: 77, insight: 'Above benchmark. Gender diversity in technical roles at 38%, up 6% YoY.' },
    ];

    const competitorBenchmark = [
        { company: 'G42 (You)', glassdoor: 4.3, nps: 72, acceptRate: 88, evp: 87 },
        { company: 'Competitor A', glassdoor: 4.1, nps: 65, acceptRate: 82, evp: 79 },
        { company: 'Competitor B', glassdoor: 3.9, nps: 58, acceptRate: 78, evp: 74 },
        { company: 'Competitor C', glassdoor: 4.5, nps: 78, acceptRate: 91, evp: 92 },
        { company: 'Industry Avg', glassdoor: 3.8, nps: 55, acceptRate: 76, evp: 71 },
    ];

    function generateBrandReport() {
        return `G42 ENTERPRISE - EMPLOYER BRAND INTELLIGENCE REPORT
=============================================

Generated: ${new Date().toLocaleDateString('en-GB')}
Classification: CONFIDENTIAL - HR Leadership Only

EXECUTIVE SUMMARY:
G42's employer brand health is rated STRONG with an EVP composite
score of ${brandMetrics.evpScore}/100, outperforming industry average by 16 points.

KEY METRICS:
  Glassdoor Rating:     ${brandMetrics.glassdoorRating}/5.0 (${brandMetrics.glassdoorReviews} reviews)
  LinkedIn Followers:   ${(brandMetrics.linkedinFollowers/1000).toFixed(0)}K (+${brandMetrics.linkedinGrowthMoM}% MoM)
  Candidate NPS:        ${brandMetrics.candidateNPS} (Good)
  Offer Accept Rate:    ${brandMetrics.offerAcceptRate}%
  Social Media Reach:   ${brandMetrics.socialReach} impressions/month

SENTIMENT ANALYSIS (6-Month Trend):
  Positive sentiment has improved from 78% to 87% (+9pp).
  Negative sentiment has declined from 8% to 4% (-4pp).
  Primary positive drivers: AI innovation, leadership vision, compensation.
  Primary negative drivers: Work-life balance, onboarding speed.

EVP GAPS IDENTIFIED:
  [ACTION] Work-Life Balance scored 71 vs 74 benchmark.
           -> Cross-reference with Org Design attrition data.
           -> Recommend flexible work policy review.

COMPETITIVE POSITION:
  G42 ranks #2 among tracked competitors.
  Gap to leader (Competitor C): -5 EVP points.
  Strongest differentiation: Innovation & AI Culture (+16 vs industry).

Automated by G42 Employer Branding Intelligence Agent`;
    }

    function toggleBrandReport() {
        const modal = document.getElementById('brand-report-modal');
        if (modal) {
            modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
            AppState.auditLogger.logEvent('EMPLOYER_BRAND', 'VIEW_REPORT', 'Generated comprehensive brand intelligence report');
        }
    }

    function render() {
        const area = document.getElementById('content-area');

        area.innerHTML = `
            <div class="animate-fade">
                <div class="section-header" style="display:flex;justify-content:space-between;align-items:flex-end;">
                    <div>
                        <h2 class="section-title">Employer Branding Analytics</h2>
                        <p class="section-desc">AI-powered brand health monitoring, EVP pillar scoring, candidate sentiment tracking, and competitive benchmarking.</p>
                    </div>
                    <button class="btn btn-primary btn-sm" onclick="EmployerBranding.toggleBrandReport()">Export Full Report</button>
                </div>

                <!-- Top KPIs -->
                <div class="metrics-grid stagger">
                    <div class="metric-card indigo">
                        <div class="metric-label">Glassdoor Rating</div>
                        <div class="metric-value">${brandMetrics.glassdoorRating}/5</div>
                    </div>
                    <div class="metric-card emerald">
                        <div class="metric-label">Candidate NPS</div>
                        <div class="metric-value">+${brandMetrics.candidateNPS}</div>
                    </div>
                    <div class="metric-card cyan">
                        <div class="metric-label">Offer Accept Rate</div>
                        <div class="metric-value">${brandMetrics.offerAcceptRate}%</div>
                    </div>
                    <div class="metric-card purple">
                        <div class="metric-label">EVP Composite</div>
                        <div class="metric-value">${brandMetrics.evpScore}/100</div>
                    </div>
                </div>

                <!-- Brand Report Modal -->
                <div id="brand-report-modal" style="display:none;margin-bottom:24px;">
                    <div class="card">
                        <textarea class="form-textarea" style="font-family:var(--font-mono);font-size:11px;min-height:360px;background:var(--bg);color:var(--text-primary);border-radius:4px;" readonly>${generateBrandReport()}</textarea>
                    </div>
                </div>

                <!-- Social & Digital Metrics -->
                <div class="card" style="margin-bottom:24px;">
                    <div class="card-header">
                        <span class="card-title">Digital Brand Footprint</span>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(180px, 1fr));gap:16px;">
                        <div style="background:var(--bg);padding:14px;border-radius:6px;text-align:center;">
                            <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">LinkedIn Followers</div>
                            <div style="font-size:22px;font-weight:700;color:var(--primary);">${(brandMetrics.linkedinFollowers/1000).toFixed(0)}K</div>
                            <div style="font-size:11px;color:var(--success);">+${brandMetrics.linkedinGrowthMoM}% MoM</div>
                        </div>
                        <div style="background:var(--bg);padding:14px;border-radius:6px;text-align:center;">
                            <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">Career Page Visits</div>
                            <div style="font-size:22px;font-weight:700;color:var(--primary);">${(brandMetrics.careerPageVisits/1000).toFixed(1)}K</div>
                            <div style="font-size:11px;color:var(--text-secondary);">This month</div>
                        </div>
                        <div style="background:var(--bg);padding:14px;border-radius:6px;text-align:center;">
                            <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">Social Reach</div>
                            <div style="font-size:22px;font-weight:700;color:var(--primary);">${brandMetrics.socialReach}</div>
                            <div style="font-size:11px;color:var(--text-secondary);">Impressions/month</div>
                        </div>
                        <div style="background:var(--bg);padding:14px;border-radius:6px;text-align:center;">
                            <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">Avg Apply Time</div>
                            <div style="font-size:22px;font-weight:700;color:var(--success);">${brandMetrics.avgApplicationTime}</div>
                            <div style="font-size:11px;color:var(--text-secondary);">Frictionless UX</div>
                        </div>
                    </div>
                </div>

                <!-- Sentiment Trend Chart -->
                <div class="card" style="margin-bottom:24px;">
                    <div class="card-header">
                        <span class="card-title">Candidate Sentiment Trend (6-Month AI Analysis)</span>
                    </div>
                    <div id="sentiment-chart" style="width:100%;height:280px;"></div>
                </div>

                <!-- EVP Pillars -->
                <div class="card" style="margin-bottom:24px;">
                    <div class="card-header">
                        <span class="card-title">Employee Value Proposition (EVP) Pillar Scores</span>
                    </div>
                    <div style="display:flex;flex-direction:column;gap:14px;">
                        ${evpPillars.map(p => `
                            <div style="border:1px solid var(--border-light);border-radius:6px;padding:14px;">
                                <div class="flex items-center justify-between" style="margin-bottom:8px;">
                                    <div style="font-weight:600;font-size:14px;">${p.pillar}</div>
                                    <div style="display:flex;gap:12px;font-size:12px;">
                                        <span>Score: <strong style="color:${p.score >= p.benchmark ? 'var(--success)' : 'var(--rose)'};">${p.score}</strong></span>
                                        <span style="color:var(--text-muted);">Benchmark: ${p.benchmark}</span>
                                    </div>
                                </div>
                                <div style="width:100%;height:6px;background:var(--border-light);border-radius:3px;margin-bottom:8px;overflow:hidden;position:relative;">
                                    <div style="height:100%;width:${p.score}%;background:${p.score >= p.benchmark ? 'var(--success)' : 'var(--rose)'};border-radius:3px;"></div>
                                    <div style="position:absolute;top:-2px;left:${p.benchmark}%;width:2px;height:10px;background:var(--text-muted);" title="Industry Benchmark"></div>
                                </div>
                                <div style="font-size:11px;color:var(--text-secondary);">${p.insight}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Competitive Benchmark -->
                <div class="card">
                    <div class="card-header">
                        <span class="card-title">Competitive Brand Benchmark</span>
                    </div>
                    <div style="overflow-x:auto;">
                        <table class="data-table" style="width:100%;text-align:left;border-collapse:collapse;font-size:13px;">
                            <thead>
                                <tr style="border-bottom:2px solid var(--border);color:var(--text-muted);">
                                    <th style="padding:10px;">Company</th>
                                    <th style="padding:10px;">Glassdoor</th>
                                    <th style="padding:10px;">Candidate NPS</th>
                                    <th style="padding:10px;">Accept Rate</th>
                                    <th style="padding:10px;">EVP Score</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${competitorBenchmark.map(c => `
                                    <tr style="border-bottom:1px solid var(--border-light);${c.company.includes('G42') ? 'background:rgba(79,70,229,0.05);font-weight:600;' : ''}">
                                        <td style="padding:10px;">${c.company}</td>
                                        <td style="padding:10px;">${c.glassdoor}/5</td>
                                        <td style="padding:10px;">+${c.nps}</td>
                                        <td style="padding:10px;">${c.acceptRate}%</td>
                                        <td style="padding:10px;">
                                            <span style="color:${c.evp >= 85 ? 'var(--success)' : c.evp >= 75 ? 'var(--primary)' : 'var(--text-secondary)'};">${c.evp}/100</span>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                    <div id="competitor-chart" style="width:100%;height:280px;margin-top:16px;"></div>
                </div>
            </div>
        `;

        // Render charts
        setTimeout(() => {
            // Sentiment trend chart
            const sentEl = document.getElementById('sentiment-chart');
            if (sentEl && typeof Plotly !== 'undefined') {
                Plotly.newPlot('sentiment-chart', [
                    { type: 'scatter', mode: 'lines+markers', x: sentimentTrends.map(s => s.month), y: sentimentTrends.map(s => s.positive), name: 'Positive', line: { color: '#10b981', width: 3 }, fill: 'tozeroy', fillcolor: 'rgba(16,185,129,0.08)' },
                    { type: 'scatter', mode: 'lines+markers', x: sentimentTrends.map(s => s.month), y: sentimentTrends.map(s => s.neutral), name: 'Neutral', line: { color: '#6366f1', width: 2 } },
                    { type: 'scatter', mode: 'lines+markers', x: sentimentTrends.map(s => s.month), y: sentimentTrends.map(s => s.negative), name: 'Negative', line: { color: '#f43f5e', width: 2 } }
                ], {
                    paper_bgcolor: 'transparent', plot_bgcolor: 'transparent',
                    font: { family: 'Inter, sans-serif', size: 11, color: '#64748b' },
                    margin: { t: 10, b: 40, l: 40, r: 20 },
                    yaxis: { title: 'Percentage', gridcolor: '#e2e8f0', range: [0, 100] },
                    legend: { orientation: 'h', y: -0.2 }
                }, { responsive: true, displayModeBar: false });
            }

            // Competitor radar chart
            const compEl = document.getElementById('competitor-chart');
            if (compEl && typeof Plotly !== 'undefined') {
                const g42 = competitorBenchmark[0];
                const topComp = competitorBenchmark[3];
                Plotly.newPlot('competitor-chart', [{
                    type: 'scatterpolar', r: [g42.glassdoor * 20, g42.nps, g42.acceptRate, g42.evp, g42.glassdoor * 20],
                    theta: ['Glassdoor', 'Candidate NPS', 'Accept Rate', 'EVP Score', 'Glassdoor'],
                    fill: 'toself', name: 'G42', fillcolor: 'rgba(79,70,229,0.15)', line: { color: '#4f46e5' }
                }, {
                    type: 'scatterpolar', r: [topComp.glassdoor * 20, topComp.nps, topComp.acceptRate, topComp.evp, topComp.glassdoor * 20],
                    theta: ['Glassdoor', 'Candidate NPS', 'Accept Rate', 'EVP Score', 'Glassdoor'],
                    fill: 'toself', name: topComp.company, fillcolor: 'rgba(244,63,94,0.1)', line: { color: '#f43f5e' }
                }], {
                    paper_bgcolor: 'transparent',
                    font: { family: 'Inter, sans-serif', size: 11, color: '#64748b' },
                    margin: { t: 30, b: 30, l: 60, r: 60 },
                    polar: { radialaxis: { visible: true, range: [0, 100], gridcolor: '#e2e8f0' }, bgcolor: 'transparent' },
                    legend: { orientation: 'h', y: -0.1 }
                }, { responsive: true, displayModeBar: false });
            }
        }, 300);
    }

    return { render, toggleBrandReport };
})();

window.EmployerBranding = EmployerBranding;

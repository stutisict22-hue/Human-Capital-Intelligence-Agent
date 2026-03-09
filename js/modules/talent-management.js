// Performance Intelligence Module
const TalentManagement = (() => {
    function generateReview(emp) {
        return `G42 ENTERPRISE — AI PERFORMANCE REPORT
═══════════════════════════════════════════════

Date: ${new Date().toLocaleDateString('en-GB')}
Subject: ${emp.name} | ${emp.role}
Domain: ${emp.domain}

1. DATA INGESTION VECTORS:
   • Slack Workspaces: 14 channels analyzed (12,400 messages)
   • 1:1 Transcripts: 24 weeks mapped
   • O365 / GitHub Activity: High output / velocity

2. AI SENTIMENT & BEHAVIORAL ANALYSIS:
   • Cross-Functional Collaboration: ${emp.collab}% (Top Quartile)
   • Project Execution Velocity: ${emp.velocity}%
   • Toxicity/Bias Markers: None detected

3. BIAS-FREE SUMMARY:
${emp.name} demonstrates exceptional technical leadership without the standard markers of burnout. In Q2, they single-handedly unblocked the ${emp.domain} team by resolving 14 critical path dependencies. The 1:1 sentiment analysis indicates a strong desire for architectural responsibilities. 

4. AI RECOMMENDATION:
[PROMOTION_ELIGIBLE]: Recommend advancing to Senior tier with a 12% compensation adjustment to match internal P75 benchmarks.

Automated by G42 Human Capital Intelligence Swarm`;
    }

    function render() {
        const area = document.getElementById('content-area');
        const employees = [
            { id: 1, name: 'David Chen', role: 'Staff Engineer', domain: 'Technical', collab: 94, velocity: 98, status: 'Ready for Review' },
            { id: 2, name: 'Sarah Jenkins', role: 'DevOps Lead', domain: 'Infrastructure', collab: 88, velocity: 92, status: 'Ready for Review' },
            { id: 3, name: 'Michael Obasi', role: 'Director of Sales', domain: 'Sales', collab: 96, velocity: 85, status: 'Review In Progress' }
        ];

        area.innerHTML = `
            <div class="animate-fade">
                <div class="section-header">
                    <h2 class="section-title">Performance Intelligence</h2>
                    <p class="section-desc">Unifying feedback from Slack, 1:1s, and OKR check-ins to generate data-backed, bias-free performance summaries.</p>
                </div>

                <div class="grid-2 stagger" style="margin-top:20px;">
                    ${employees.map(e => `
                        <div class="card-gradient">
                            <div class="flex items-center justify-between" style="margin-bottom:12px;">
                                <div>
                                    <div style="font-family:var(--font-heading);font-weight:700;font-size:16px;">${e.name}</div>
                                    <div style="font-size:13px;color:var(--text-muted);">${e.role} • ${e.domain}</div>
                                </div>
                                <span class="badge ${e.status === 'Ready for Review' ? 'badge-emerald' : 'badge-amber'}">${e.status}</span>
                            </div>
                            
                            <div style="font-size:12px;color:var(--text-secondary);margin-bottom:16px;background:var(--bg);padding:10px;border-radius:4px;">
                                <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
                                    <span>Slack/Teams Sentiment:</span> <strong style="color:var(--success);">${e.collab}% Positive</strong>
                                </div>
                                <div style="display:flex; justify-content:space-between;">
                                    <span>Code/Task Velocity:</span> <strong style="color:var(--primary);">${e.velocity}% (Top 10%)</strong>
                                </div>
                            </div>

                            <button class="btn btn-secondary btn-sm" style="width:100%;" onclick="document.getElementById('perf-modal-${e.id}').style.display='block'">Generate Bias-Free Appraisal</button>
                            
                            <div id="perf-modal-${e.id}" style="display:none;margin-top:16px;">
                                <textarea class="form-textarea" style="font-family:var(--font-mono);font-size:11px;min-height:280px;background:var(--bg);color:var(--text-primary);border-radius:4px;" readonly>${generateReview(e)}</textarea>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    return { render };
})();

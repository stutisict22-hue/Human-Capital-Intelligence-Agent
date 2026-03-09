// Honest Exit Interview Module
const OrgDesign = (() => {
    function generateTranscript(id) {
        return `G42 ENTERPRISE — HONEST EXIT INTERVIEW TRANSCRIPT
═══════════════════════════════════════════════

Date: ${new Date().toLocaleDateString('en-GB')}
Subject ID: EX-${id}

[AI ExitBot]: "Thank you for taking the time to speak with me. I want to assure you this AI-led interview is confidential. Can you share the primary reason you decided to leave G42?"
[Employee ${id}]: "Honestly, the project velocity is great, but I felt my specific skillset wasn't being utilized. I was hired to do AI Architecture, but ended up doing mostly backend bug fixes for the last 6 months."
[AI Emotion Tag]: <FRUSTRATED> <UNDERUTILIZED>
[AI ExitBot]: "I understand. That misalignment can be frustrating. Did you discuss this with your manager, James?"
[Employee ${id}]: "I tried to bring it up in our 1:1s, but there was always a more pressing fire to put out. It just never felt like the right time."
[AI Emotion Tag]: <DISCOURAGED> <LACK_OF_SUPPORT>
[AI Assessment]: +High structural attrition risk. The manager is prioritizing immediate operational needs over strategic talent alignment. 

RECOMMENDED ACTION FOR HR PARTNER:
Review current workload distribution for Manager <James>. Schedule an intervention to discuss long-term talent retention vs short-term deliverables.`;
    }

    function toggleTranscript(id) {
        const modal = document.getElementById('exit-modal-' + id);
        if (modal) {
            modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
            AppState.auditLogger.logEvent('ORG_DESIGN', 'VIEW_EXIT', `Viewed emotion-tagged AI exit interview for EX-${id}`);
        }
    }

    function render() {
        const area = document.getElementById('content-area');
        const exits = [
            { id: 402, role: 'Senior Cloud Architect', tenure: '1.2 Years', reason: 'Misaligned Responsibilities', sentiment: 'Frustrated', risk: 'High' },
            { id: 415, role: 'Data Scientist', tenure: '2.5 Years', reason: 'Compensation Constraints', sentiment: 'Neutral', risk: 'Medium' },
            { id: 428, role: 'Frontend Engineer', tenure: '8 Months', reason: 'Cultural / Work-Life Balance', sentiment: 'Burnout', risk: 'Critical' }
        ];

        area.innerHTML = `
            <div class="animate-fade">
                <div class="section-header">
                    <h2 class="section-title">Honest Exit Interviews (Attrition Insights)</h2>
                    <p class="section-desc">Capture the real "why" behind exits using AI-led interviews that provide emotion-tagged insights to improve retention and organizational culture.</p>
                </div>

                <div class="metrics-grid stagger" style="margin-top:20px; margin-bottom:24px;">
                    <div class="metric-card amber">
                        <div class="metric-label">Q3 Attrition Rate</div>
                        <div class="metric-value">4.2%</div>
                    </div>
                    <div class="metric-card rose">
                        <div class="metric-label">Primary Driver (AI Tagged)</div>
                        <div class="metric-value" style="font-size:18px;">Burnout / Workload</div>
                    </div>
                    <div class="metric-card indigo">
                        <div class="metric-label">Interviews Conducted</div>
                        <div class="metric-value">14</div>
                    </div>
                </div>

                <h3 style="font-family:var(--font-heading); font-size:16px; margin-bottom:12px;">Recent AI Exit Transcripts</h3>
                
                <div style="display:flex; flex-direction:column; gap:16px;">
                    ${exits.map(e => `
                        <div class="card" style="padding:16px; border-left:4px solid ${e.risk === 'Critical' ? 'var(--rose)' : e.risk === 'High' ? 'var(--amber)' : 'var(--emerald)'}">
                            <div class="flex items-center justify-between" style="margin-bottom:8px;">
                                <div>
                                    <div style="font-weight:600; font-size:14px;">EX-${e.id} <span style="font-weight:400; color:var(--text-muted);">| ${e.role}</span></div>
                                    <div style="font-size:12px; color:var(--text-secondary); margin-top:4px;">Tenure: ${e.tenure} • Extracted Reason: <strong style="color:var(--primary);">${e.reason}</strong></div>
                                </div>
                                <span class="badge badge-slate" style="background:var(--bg); border:1px solid var(--border);">Emotion: ${e.sentiment}</span>
                            </div>
                            
                            <button class="btn btn-secondary btn-sm" style="margin-top:8px;" onclick="OrgDesign.toggleTranscript(${e.id})">View Emotion-Tagged Transcript</button>
                            
                            <div id="exit-modal-${e.id}" style="display:none; margin-top:16px;">
                                <textarea class="form-textarea" style="font-family:var(--font-mono); font-size:11px; min-height:220px; background:#f9fbff; border:1px solid #d0d7e5; color:var(--text-primary); border-radius:4px;" readonly>${generateTranscript(e.id)}</textarea>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    return { render, toggleTranscript };
})();

window.OrgDesign = OrgDesign;

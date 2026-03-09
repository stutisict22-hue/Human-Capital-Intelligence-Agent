// Global AI Copilot Logic
let copilotOpen = false;

function toggleCopilot() {
    const w = document.getElementById('ai-copilot-widget');
    const icon = document.getElementById('copilot-toggle-icon');
    if (!w) return;

    copilotOpen = !copilotOpen;
    if (copilotOpen) {
        w.classList.remove('closed');
        icon.innerText = '▼';
        document.getElementById('copilot-text').focus();
    } else {
        w.classList.add('closed');
        icon.innerText = '▲';
    }
}

function handleCopilotInput(e) {
    if (e.key === 'Enter') {
        sendCopilotMsg();
    }
}

function sendCopilotMsg() {
    const input = document.getElementById('copilot-text');
    const chat = document.getElementById('copilot-chat');
    const text = input.value.trim();
    if (!text) {
        input.style.border = '1px solid var(--danger)';
        setTimeout(() => input.style.border = 'none', 1000);
        return;
    }

    // Add User Message
    chat.insertAdjacentHTML('beforeend', `<div class="chat-msg user">${text}</div>`);
    input.value = '';
    chat.scrollTop = chat.scrollHeight;

    // Simulate AI Thinking
    const typingId = 'typing-' + Date.now();
    chat.insertAdjacentHTML('beforeend', `<div id="${typingId}" class="chat-msg ai typing">Analyzing HR semantics...</div>`);
    chat.scrollTop = chat.scrollHeight;

    setTimeout(() => {
        document.getElementById(typingId).remove();

        let reply = '';
        const lower = text.toLowerCase();

        // Simple Intent Matching
        if (lower.includes('policy') || lower.includes('expense')) {
            reply = 'According to G42 global policy, expenses over $500 require managerial approval via the HC Operations portal. Would you like me to draft that request?';
        } else if (lower.includes('performance') || lower.includes('review')) {
            reply = 'The Performance Intelligence module indicates 14 employees are currently flagged as "Ready for Review" based on top-quartile Slack sentiment and code velocity.';
        } else if (lower.includes('attrition') || lower.includes('exit')) {
            reply = 'Analyzing Q3 exit transcripts... The primary AI-tagged driver for attrition is currently "Burnout". The Org Design dashboard has actionable mitigation steps.';
        } else {
            reply = 'I am your enterprise AI Copilot. I can query our Sovereign LLM for data regarding Talent Acquisition, L&D, Performance, or internal IT/Finance policies. How can I assist?';
        }

        chat.insertAdjacentHTML('beforeend', `<div class="chat-msg ai animate-fade">${reply}</div>`);
        chat.scrollTop = chat.scrollHeight;

        AppState.auditLogger.logEvent('COPILOT', 'QUERY', `Copilot answered user query: "${text.substring(0, 20)}..."`);
    }, 1200);
}

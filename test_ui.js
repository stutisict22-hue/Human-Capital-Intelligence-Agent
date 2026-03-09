const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
    try {
        const browser = await puppeteer.launch({ headless: "new" });
        const page = await browser.newPage();

        // Capture console errors
        page.on('console', msg => console.log('BROWSER_LOG:', msg.text()));
        page.on('pageerror', err => console.log('BROWSER_ERR:', err.toString()));

        const fileUrl = 'file://' + path.resolve(__dirname, 'index.html');
        console.log('Loading:', fileUrl);
        await page.goto(fileUrl, { waitUntil: 'load' });

        // Wait for render
        await page.waitForTimeout(1000);

        // Click Sourcing Button with empty text
        console.log("Empty text sourcing click:");
        await page.click('#sourcing-btn').catch(e => console.log(e.message));

        // Click Sourcing Button with text
        console.log("Valid text sourcing click:");
        await page.type('#sourcing-prompt', 'Test Coder');
        await page.click('#sourcing-btn').catch(e => console.log(e.message));

        await page.waitForTimeout(3000);

        // Click Copilot
        console.log("Opening copilot:");
        await page.click('.copilot-header').catch(e => console.log(e.message));

        console.log("Empty copilot text sending:");
        await page.click('.copilot-input button').catch(e => console.log(e.message));

        console.log("Valid copilot text sending:");
        await page.type('#copilot-text', 'Hello AI Copilot');
        await page.click('.copilot-input button').catch(e => console.log(e.message));

        await page.waitForTimeout(2000);

        await browser.close();
        console.log("DONE TEST");
    } catch (e) {
        console.error(e);
    }
})();

const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    await page.goto('http://localhost:3000/');
    await page.type('input[type="text"]', 'TestName');
    await page.evaluate(() => {
        Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('사주팔자')).click();
    });

    await page.waitForNavigation();
    await page.waitForSelector('input[placeholder*="사주 관련 질문을 자유롭게 입력하세요"]');

    await page.type('input[placeholder*="사주 관련 질문을 자유롭게 입력하세요"]', 'Hello AI');

    await page.evaluate(() => {
        document.querySelector('button[type="submit"]').click();
    });

    await new Promise(r => setTimeout(r, 2000));

    // Scrape the DOM text for the chat messages area
    const html = await page.evaluate(() => {
        // We want to find the container that has flex column gap 20px
        const divs = Array.from(document.querySelectorAll('div'));
        const container = divs.find(d => d.style.gap === '20px' && d.style.overflowY === 'auto');
        if (container) return container.innerHTML;
        return 'NOT_FOUND';
    });

    console.log('--- CHAT HTML ---');
    console.log(html);

    await browser.close();
})();

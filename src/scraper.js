
import { chromium } from "playwright";
import { parseDocument, DomUtils } from "htmlparser2";
import { selectAll, selectOne } from "css-select";
import { normalizeResult } from "./normalize.js";

function getText(element) {
    return element ? DomUtils.textContent(element).trim() : "";
}

function getUrl(element) {
    const href = element?.attribs?.href || "";

    try {
        const url = new URL(href, "https://www.google.cz");

        if (url.pathname === "/url") {
            const target = url.searchParams.get("q")
                || url.searchParams.get("url");

            if (!target) return "";

            const parsed = new URL(target);

            return ["http:", "https:"].includes(parsed.protocol)
                ? parsed.href : "";
        }

        if (!["http:", "https:"].includes(url.protocol)) {
            return "";
        }

        if (/(^|\.)google\.(cz|com)$/.test(url.hostname)) {
            return "";
        }

        return url.href;
    } catch {
        return "";
    }
}

export function parseGoogleHtml(html) {
    const document = parseDocument(html);
    const results = [];
    const seen = new Set();

    const groups = [
        {
            selector: "#tads .uEierd, #bottomads .uEierd",
            type: "paid"
        },
        {
            selector: "#search .g",
            type: "organic"
        }
    ];

    for (const { selector, type } of groups) {
        let position = 0;

        for (const block of selectAll(selector, document)) {
            const heading = selectOne(
                "h3, [role='heading']", block
            );

            const link = selectOne(
                "a:has(h3), a:has([role='heading'])", block
            );

            const snippet = selectOne(
                ".VwiC3b, .IsZvec, .yXK7lf", block
            );

            const title = getText(heading);
            const url = getUrl(link);
            const key = `${type}:${url}`;

            if (!title || !url || seen.has(key)) {
                continue;
            }

            seen.add(key);
            position++;

            results.push(normalizeResult({
                position,
                title,
                url,
                description: getText(snippet)
            }, type, "scraper"));
        }
    }

    return results;
}

async function launchBrowser() {
    const isServerless = Boolean(
        process.env.AWS_LAMBDA_FUNCTION_NAME
        || process.env.SERP_SERVERLESS === "true"
    );

    if (isServerless) {
        console.log("Launching serverless Chromium.");

        const { default: serverlessChromium } =
            await import("@sparticuz/chromium");

        return chromium.launch({
            args: serverlessChromium.args,
            executablePath:
                await serverlessChromium.executablePath(),
            headless: true
        });
    }

    console.log("Launching local Chromium.");

    return chromium.launch({
        headless: true
    });
}

export async function searchScraper(keyword) {
    const params = new URLSearchParams({
        q: keyword,
        hl: "cs",
        gl: "cz",
        start: "0"
    });

    const browser = await launchBrowser();

    try {
        const page = await browser.newPage({
            locale: "cs-CZ"
        });

        await page.goto(
            `https://www.google.cz/search?${params}`,
            {
                waitUntil: "domcontentloaded",
                timeout: 30000
            }
        );

        console.log("Page title:", await page.title());

        if (new URL(page.url()).pathname.startsWith("/sorry")) {
            throw new Error(
                "Google blocked automated search requests."
            );
        }

        await page.waitForSelector("#search", {
            timeout: 10000
        });

        const html = await page.content();
        const results = parseGoogleHtml(html);

        if (results.length === 0) {
            throw new Error(
                "Google returned no readable results."
            );
        }

        return results;

    } finally {
        await browser.close();
    }
}

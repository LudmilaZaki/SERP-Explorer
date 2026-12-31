
import { normalizeResult } from "./normalize.js";

// 1. Parse organic search results

export function parseSerpApiResults(data) {
    const organicResults = data.organic_results || [];

    return organicResults.map(result =>
        normalizeResult(result)
    );
}

// 2. Retrieve Google search results

export async function searchSerpApi(keyword) {
    const apiKey = process.env.SERPAPI_KEY;

    if (!apiKey) {
        throw new Error("Missing SerpApi API key.");
    }

    // Configure Google search parameters.
    const params = new URLSearchParams({
        engine: "google",
        q: keyword,
        google_domain: "google.cz",
        hl: "cs",
        gl: "cz",
        location: "Prague, Czechia",
        device: "desktop",
        start: "0",
        api_key: apiKey
    });

    // Send the request to SerpApi.
    const response = await fetch(
        `https://serpapi.com/search.json?${params}`,
        { signal: AbortSignal.timeout(20000) }
    );

    if (!response.ok) {
        throw new Error(`SerpApi error: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
        throw new Error("SerpApi search failed.");
    }

    // Return only organic search results.
    return parseSerpApiResults(data);
}


import { searchSerpApi } from "../../src/serpapi.js";

// 1. JSON response helper

function jsonResponse(statusCode, data) {
    return {
        statusCode,
        headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "no-store"
        },
        body: JSON.stringify(data)
    };
}

// 2. Search API handler

export async function handler(event) {

    // Allow only POST requests.
    if (event.httpMethod !== "POST") {
        return jsonResponse(405, {
            error: "Method not allowed."
        });
    }

    // Parse the request body.
    let body;

    try {
        body = JSON.parse(event.body || "{}");
    } catch {
        return jsonResponse(400, {
            error: "Invalid JSON."
        });
    }

    // Validate the keyword.
    const keyword = typeof body?.keyword === "string"
        ? body.keyword.trim()
        : "";

    if (!keyword || keyword.length > 200) {
        return jsonResponse(400, {
            error: "Enter a keyword between 1 and 200 characters."
        });
    }

    // Measure search duration.
    const startedAt = Date.now();

    try {

        // Retrieve organic Google search results.
        const results = await searchSerpApi(keyword);

        // Return structured search data.
        return jsonResponse(200, {
            keyword,
            timestamp: new Date().toISOString(),
            durationMs: Date.now() - startedAt,
            results
        });

    } catch (error) {

        console.error("Search error:", error.message);

        return jsonResponse(502, {
            error: "Search failed. Check the API configuration or Google availability."
        });
    }
}

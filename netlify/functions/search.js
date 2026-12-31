import { searchSerpApi } from "../../src/serpapi.js";
import { searchScraper } from "../../src/scraper.js";
import {
  compareResults,
  getStatistics
} from "../../src/compare.js";
import {
  toJson,
  toCsv,
  filterResults
} from "../../src/export.js";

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

export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return jsonResponse(405, {
      error: "Method not allowed."
    });
  }

  let body;

  try {
    body = JSON.parse(event.body || "{}");
  } catch {
    return jsonResponse(400, {
      error: "Invalid JSON."
    });
  }

  const keyword = typeof body?.keyword === "string"
    ? body.keyword.trim()
    : "";

  const mode = body?.mode || "serpapi";
  const filter = body?.filter || "all";

  if (!keyword || keyword.length > 200) {
    return jsonResponse(400, {
      error: "Enter a keyword between 1 and 200 characters."
    });
  }

  if (!["serpapi", "scraper", "compare"].includes(mode)) {
    return jsonResponse(400, {
      error: "Invalid search mode."
    });
  }

  if (!["all", "organic", "paid"].includes(filter)) {
    return jsonResponse(400, {
      error: "Invalid filter."
    });
  }

  const startedAt = Date.now();

  try {
    let results = [];
    let comparison = null;

    if (mode === "serpapi") {
      results = await searchSerpApi(keyword);
    }

    if (mode === "scraper") {
      results = await searchScraper(keyword);
    }

    if (mode === "compare") {
      const [serpapi, scraper] = await Promise.all([
        searchSerpApi(keyword),
        searchScraper(keyword)
      ]);

      comparison = compareResults(serpapi, scraper);
      results = [...serpapi, ...scraper];
    }

    const filtered = filterResults(results, filter);

    return jsonResponse(200, {
      keyword,
      mode,
      filter,
      timestamp: new Date().toISOString(),
      durationMs: Date.now() - startedAt,
      statistics: getStatistics(results),
      results: filtered,
      comparison,
      exports: {
        json: toJson(filtered),
        csv: toCsv(filtered)
      }
    });

} catch (error) {
    console.error("Search error:", error);
    return jsonResponse(502, {
      error: "Search failed. Check the API configuration or Google availability."
    });
  }
}
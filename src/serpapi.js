import { normalizeResult } from "./normalize.js";

export function parseSerpApiResults(data) {
  const organic = (data.organic_results || []).map(
    (result) => normalizeResult(result, "organic", "serpapi")
  );

  const paid = (data.ads || []).map(
    (result) => normalizeResult(result, "paid", "serpapi")
  );

  return [...paid, ...organic];
}

export async function searchSerpApi(keyword) {
  const apiKey = process.env.SERPAPI_KEY;

  if (!apiKey) {
    throw new Error("Missing SerpApi API key.");
  }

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

  const response = await fetch(
    `https://serpapi.com/search.json?${params}`,
    { signal: AbortSignal.timeout(20000) }
  );

  if (!response.ok) {
    throw new Error(`SerpApi error: ${response.status}`);
  }

  const data = await response.json();
  
  console.log("SerpApi fields:", Object.keys(data));
  console.log("Organic count:", data.organic_results?.length);
  console.log("Paid ads:", data.ads);
  if (data.error) {
    throw new Error("SerpApi search failed.");
  }

  return parseSerpApiResults(data);
}
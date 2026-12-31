import { describe, it, expect } from "vitest";
import { parseSerpApiResults } from "../src/serpapi.js";

describe("SerpApi results", () => {
  it("correctly identifies organic and paid results", () => {
    const data = {
      organic_results: [
        {
          position: 1,
          title: "Organic website",
          link: "https://example.com",
          snippet: "Organic search result"
        }
      ],
      ads: [
        {
          position: 1,
          title: "Paid advertisement",
          link: "https://example.org",
          snippet: "Sponsored search result"
        }
      ]
    };

    const results = parseSerpApiResults(data);

    expect(results).toHaveLength(2);
    expect(results[0].type).toBe("paid");
    expect(results[1].type).toBe("organic");
  });

  it("handles missing advertisements", () => {
    const results = parseSerpApiResults({
      organic_results: [],
    });

    expect(results).toEqual([]);
  });
});

import { describe, it, expect } from "vitest";
import { parseSerpApiResults } from "../src/serpapi.js";

describe("SerpApi organic results", () => {
  it("correctly normalizes an organic result", () => {
    const data = {
      organic_results: [
        {
          position: 1,
          title: "Organic website",
          link: "https://www.example.com/page",
          snippet: "Organic search result"
        }
      ]
    };

    expect(parseSerpApiResults(data)).toEqual([
      {
        position: 1,
        title: "Organic website",
        url: "https://www.example.com/page",
        domain: "example.com",
        description: "Organic search result"
      }
    ]);
  });

  it("ignores paid advertisements", () => {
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

    expect(results).toHaveLength(1);
    expect(results[0].title).toBe("Organic website");
    expect(results[0].url).toBe("https://example.com");
  });

  it("preserves the order of organic results", () => {
    const data = {
      organic_results: [
        {
          position: 1,
          title: "First result",
          link: "https://example.com"
        },
        {
          position: 2,
          title: "Second result",
          link: "https://example.org"
        }
      ]
    };

    const results = parseSerpApiResults(data);

    expect(results).toHaveLength(2);
    expect(results.map(result => result.position))
      .toEqual([1, 2]);
    expect(results.map(result => result.title))
      .toEqual(["First result", "Second result"]);
  });

  it("handles empty organic results", () => {
    expect(parseSerpApiResults({
      organic_results: []
    })).toEqual([]);
  });

  it("handles missing organic results", () => {
    expect(parseSerpApiResults({})).toEqual([]);
  });

  it("handles missing result fields", () => {
    const results = parseSerpApiResults({
      organic_results: [{}]
    });

    expect(results).toEqual([
      {
        position: null,
        title: "",
        url: "",
        domain: "",
        description: ""
      }
    ]);
  });

  it("handles invalid URLs", () => {
    const results = parseSerpApiResults({
      organic_results: [
        {
          position: 1,
          title: "Invalid URL example",
          link: "invalid-url"
        }
      ]
    });

    expect(results[0].domain).toBe("");
  });

  it("trims unnecessary whitespace", () => {
    const results = parseSerpApiResults({
      organic_results: [
        {
          position: 1,
          title: "  Example website  ",
          link: "  https://example.com  ",
          snippet: "  Example description  "
        }
      ]
    });

    expect(results[0]).toEqual({
      position: 1,
      title: "Example website",
      url: "https://example.com",
      domain: "example.com",
      description: "Example description"
    });
  });
});

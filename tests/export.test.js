
import { describe, it, expect } from "vitest";
import {
  toJson,
  toCsv,
  filterResults
} from "../src/export.js";

const results = [
  {
    position: 1,
    title: "Organic result",
    url: "https://example.com",
    domain: "example.com",
    description: "Organic description",
    type: "organic",
    isPaid: false,
    source: "serpapi"
  },
  {
    position: 1,
    title: "Paid advertisement",
    url: "https://example.org",
    domain: "example.org",
    description: "Sponsored result",
    type: "paid",
    isPaid: true,
    source: "serpapi"
  }
];

describe("JSON export", () => {
  it("exports valid JSON with correct data", () => {
    const json = toJson(results);

    expect(JSON.parse(json)).toEqual(results);
  });
});

describe("CSV export", () => {
  it("exports correct headers and values", () => {
    const csv = toCsv(results);

    expect(csv).toBe([
      "position,title,url,domain,description,type,isPaid,source",
      '"1","Organic result","https://example.com","example.com","Organic description","organic","false","serpapi"',
      '"1","Paid advertisement","https://example.org","example.org","Sponsored result","paid","true","serpapi"'
    ].join("\r\n"));
  });

  it("correctly escapes commas and quotes", () => {
    const csv = toCsv([
      {
        ...results[0],
        title: 'Shoes, "Sport"'
      }
    ]);

    expect(csv).toContain('"Shoes, ""Sport"""');
  });

  it("handles empty results", () => {
    expect(toCsv([])).toBe(
      "position,title,url,domain,description,type,isPaid,source"
    );
  });

  it("protects against CSV formula injection", () => {
    const csv = toCsv([
      {
        ...results[0],
        title: "=1+1"
      }
    ]);

    expect(csv).toContain("\"'=1+1\"");
  });
});

describe("Result filtering", () => {
  it("returns all results", () => {
    expect(filterResults(results, "all"))
      .toEqual(results);
  });

  it("returns only organic results", () => {
    expect(filterResults(results, "organic"))
      .toEqual([results[0]]);
  });

  it("returns only paid results", () => {
    expect(filterResults(results, "paid"))
      .toEqual([results[1]]);
  });
});

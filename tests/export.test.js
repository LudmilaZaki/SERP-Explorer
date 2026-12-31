
import { describe, it, expect } from "vitest";
import { toJson, toCsv } from "../public/export.js";

const results = [
  {
    position: 1,
    title: "First organic result",
    url: "https://example.com",
    domain: "example.com",
    description: "First description"
  },
  {
    position: 2,
    title: "Second organic result",
    url: "https://example.org",
    domain: "example.org",
    description: "Second description"
  }
];

describe("JSON export", () => {
  it("exports valid JSON with correct data", () => {
    const json = toJson(results);

    expect(JSON.parse(json)).toEqual(results);
  });

  it("handles empty results", () => {
    expect(JSON.parse(toJson([]))).toEqual([]);
  });
});

describe("CSV export", () => {
  it("exports correct headers and values", () => {
    const csv = toCsv(results);

    expect(csv).toBe([
      "position,title,url,domain,description",
      '"1","First organic result","https://example.com","example.com","First description"',
      '"2","Second organic result","https://example.org","example.org","Second description"'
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

  it("correctly handles line breaks", () => {
    const csv = toCsv([
      {
        ...results[0],
        description: "First line\nSecond line"
      }
    ]);

    expect(csv).toContain('"First line\nSecond line"');
  });

  it("handles empty results", () => {
    expect(toCsv([])).toBe(
      "position,title,url,domain,description"
    );
  });

  it("handles missing and null values", () => {
    const csv = toCsv([
      {
        position: 1,
        title: "Example",
        url: "https://example.com",
        description: null
      }
    ]);

    expect(csv).toBe([
      "position,title,url,domain,description",
      '"1","Example","https://example.com","",""'
    ].join("\r\n"));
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

  it("preserves Czech characters", () => {
    const csv = toCsv([
      {
        ...results[0],
        title: "Přírodní kosmetika",
        description: "České výrobky pro každodenní péči"
      }
    ]);

    expect(csv).toContain("Přírodní kosmetika");
    expect(csv).toContain("České výrobky pro každodenní péči");
  });
});

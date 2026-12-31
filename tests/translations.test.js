
import { describe, it, expect } from "vitest";
import { translations, translate } from "../public/translations.js";

describe("Language translations", () => {
    it("supports Czech and English", () => {
        expect(Object.keys(translations).sort())
            .toEqual(["cs", "en"]);
    });

    it("returns the correct English translation", () => {
        expect(translate("en", "searchButton"))
            .toBe("Analyze");
    });

    it("returns the correct Czech translation", () => {
        expect(translate("cs", "searchButton"))
            .toBe("Analyzovat");
    });

    it("contains the same translation keys in both languages", () => {
        expect(Object.keys(translations.cs).sort())
            .toEqual(Object.keys(translations.en).sort());
    });

    it("contains no empty translations", () => {
        for (const dictionary of Object.values(translations)) {
            for (const value of Object.values(dictionary)) {
                expect(typeof value).toBe("string");
                expect(value.trim().length).toBeGreaterThan(0);
            }
        }
    });

    it("falls back to English for unsupported languages", () => {
        expect(translate("de", "searchButton"))
            .toBe("Analyze");
    });

    it("returns the key when a translation does not exist", () => {
        expect(translate("cs", "nonexistentKey"))
            .toBe("nonexistentKey");
    });

    it("correctly translates dynamic error messages", () => {
        expect(translate("en", "searchFailed"))
            .toBe("Search failed. Please try again.");

        expect(translate("cs", "searchFailed"))
            .toBe("Vyhledávání se nezdařilo. Zkuste to znovu.");
    });
});

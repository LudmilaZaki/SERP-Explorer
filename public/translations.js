
export const translations = {
    en: {
        brandSubtitle: "Google Search Analytics",
        eyebrow: "SEARCH INTELLIGENCE",
        heroTitle: "Explore search results.",
        heroDescription: "Analyze and export organic Google search results.",
        searchLabel: "Search keyword",
        searchPlaceholder: "Enter a keyword or phrase...",
        searchButton: "Analyze",
        overviewTitle: "Search overview",
        organicResults: "Organic results",
        searchDuration: "Search duration",
        resultsTitle: "Search results",
        downloadJson: "Download JSON",
        downloadCsv: "Download CSV",
        footer: "SERP Explorer · Google Search Analysis Tool",

        languageLabel: "Language",
        searching: "Searching Google...",
        analyzing: "Analyzing...",
        searchCompleted: "Search completed successfully.",
        emptyKeyword: "Please enter a keyword or phrase.",
        invalidKeyword: "Enter a keyword between 1 and 200 characters.",
        searchFailed: "Search failed. Please try again.",
        networkError: "Unable to connect to the server.",
        invalidResponse: "Invalid server response.",
        noResults: "No organic results found.",
        noExportResults: "There are no results to export.",
        position: "Position",
        unknownPosition: "Unknown position",
        untitledResult: "Untitled result",
        seconds: "s"
    },

    cs: {
        brandSubtitle: "Analýza vyhledávání Google",
        eyebrow: "ANALÝZA VYHLEDÁVÁNÍ",
        heroTitle: "Prozkoumejte výsledky vyhledávání.",
        heroDescription: "Analyzujte a exportujte organické výsledky vyhledávání Google.",
        searchLabel: "Klíčové slovo",
        searchPlaceholder: "Zadejte klíčové slovo nebo frázi...",
        searchButton: "Analyzovat",
        overviewTitle: "Přehled vyhledávání",
        organicResults: "Organické výsledky",
        searchDuration: "Doba vyhledávání",
        resultsTitle: "Výsledky vyhledávání",
        downloadJson: "Stáhnout JSON",
        downloadCsv: "Stáhnout CSV",
        footer: "SERP Explorer · Nástroj pro analýzu vyhledávání Google",

        languageLabel: "Jazyk",
        searching: "Vyhledávání na Googlu...",
        analyzing: "Probíhá analýza...",
        searchCompleted: "Vyhledávání bylo úspěšně dokončeno.",
        emptyKeyword: "Zadejte klíčové slovo nebo frázi.",
        invalidKeyword: "Zadejte klíčové slovo o délce 1 až 200 znaků.",
        searchFailed: "Vyhledávání se nezdařilo. Zkuste to znovu.",
        networkError: "Nepodařilo se připojit k serveru.",
        invalidResponse: "Neplatná odpověď serveru.",
        noResults: "Nebyly nalezeny žádné organické výsledky.",
        noExportResults: "Nejsou k dispozici žádné výsledky k exportu.",
        position: "Pozice",
        unknownPosition: "Neznámá pozice",
        untitledResult: "Výsledek bez názvu",
        seconds: "s"
    }
};

export function translate(language, key) {
    return translations[language]?.[key]
        ?? translations.en[key]
        ?? key;
}

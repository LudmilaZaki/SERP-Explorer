
import { toJson, toCsv } from "./export.js";
import { translate } from "./translations.js";

// 1. DOM elements

const form = document.getElementById("search-form");
const keywordInput = document.getElementById("keyword");
const searchButton = document.getElementById("search-button");
const status = document.getElementById("status");
const dashboard = document.getElementById("dashboard");
const resultsList = document.getElementById("results-list");

const languageButtons = document.querySelectorAll(".language-button");

let currentResults = [];
let currentKeyword = "";
let currentDuration = null;
let currentStatusKey = "";
let currentStatusError = false;
let isSearching = false;
let currentLanguage = "en";

// 2. Language management

try {
    const savedLanguage = localStorage.getItem("serp-language");

    if (["cs", "en"].includes(savedLanguage)) {
        currentLanguage = savedLanguage;
    }
} catch {
    // Use English if localStorage is unavailable.
}

function t(key) {
    return translate(currentLanguage, key);
}

function applyLanguage() {
    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {
            element.textContent = t(element.dataset.i18n);
        });

    document.querySelectorAll("[data-i18n-placeholder]")
        .forEach(element => {
            element.placeholder = t(
                element.dataset.i18nPlaceholder
            );
        });

    document.getElementById("meta-description")
        .setAttribute("content", t("heroDescription"));

    document.querySelector(".language-switcher")
        .setAttribute("aria-label", t("languageLabel"));

    languageButtons.forEach(button => {
        const isActive =
            button.dataset.lang === currentLanguage;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );
    });

    updateSearchButton();
    renderStatus();

    if (!dashboard.hidden) {
        updateDashboard();
        renderResults();
    }
}

function setLanguage(language) {
    if (!["cs", "en"].includes(language)) {
        return;
    }

    currentLanguage = language;

    try {
        localStorage.setItem("serp-language", language);
    } catch {
        // Language switching still works without storage.
    }

    applyLanguage();
}

languageButtons.forEach(button => {
    button.addEventListener("click", () => {
        setLanguage(button.dataset.lang);
    });
});

// 3. Status messages

function showStatus(key, isError = false) {
    currentStatusKey = key;
    currentStatusError = isError;

    renderStatus();
}

function renderStatus() {
    status.textContent = currentStatusKey
        ? t(currentStatusKey)
        : "";

    status.classList.toggle(
        "error",
        currentStatusError
    );
}

function updateSearchButton() {
    searchButton.disabled = isSearching;

    searchButton.textContent = isSearching
        ? t("analyzing")
        : t("searchButton");
}

// 4. Search request

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSearching) {
        return;
    }

    const keyword = keywordInput.value.trim();

    if (!keyword) {
        showStatus("emptyKeyword", true);
        return;
    }

    if (keyword.length > 200) {
        showStatus("invalidKeyword", true);
        return;
    }

    isSearching = true;
    updateSearchButton();

    dashboard.hidden = true;

    currentResults = [];
    currentKeyword = "";
    currentDuration = null;

    resultsList.replaceChildren();

    showStatus("searching");

    try {
        const response = await fetch("/api/search", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                keyword
            })
        });

        if (!response.ok) {
            showStatus("searchFailed", true);
            return;
        }

        let data;

        try {
            data = await response.json();
        } catch {
            showStatus("invalidResponse", true);
            return;
        }

        if (!Array.isArray(data?.results)) {
            showStatus("invalidResponse", true);
            return;
        }

        currentResults = data.results.map(result => ({
            position: result.position,
            title: result.title,
            url: result.url,
            domain: result.domain,
            description: result.description
        }));

        currentKeyword = keyword;

        currentDuration = Number.isFinite(data.durationMs)
            ? data.durationMs
            : null;

        updateDashboard();
        renderResults();

        dashboard.hidden = false;

        showStatus(
            currentResults.length > 0
                ? "searchCompleted"
                : "noResults"
        );

    } catch (error) {
        console.error("Search request failed:", error);

        showStatus(
            error instanceof TypeError
                ? "networkError"
                : "searchFailed",
            true
        );

    } finally {
        isSearching = false;
        updateSearchButton();
    }
});

// 5. Dashboard statistics

function updateDashboard() {
    document.getElementById("organic-count").textContent =
        currentResults.length;

    const locale = currentLanguage === "cs"
        ? "cs-CZ"
        : "en-US";

    const duration = currentDuration !== null
        ? new Intl.NumberFormat(locale, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(currentDuration / 1000)
        : null;

    document.getElementById("duration").textContent =
        duration !== null
            ? `${duration} ${t("seconds")}`
            : "—";

    document.getElementById("export-json").disabled =
        currentResults.length === 0;

    document.getElementById("export-csv").disabled =
        currentResults.length === 0;
}

// 6. Display search results

function renderResults() {
    resultsList.replaceChildren();

    if (currentResults.length === 0) {
        resultsList.textContent = t("noResults");
        return;
    }

    for (const result of currentResults) {
        const card = document.createElement("article");
        card.className = "result-card";

        const meta = document.createElement("div");
        meta.className = "result-meta";

        const position = document.createElement("span");

        position.textContent =
            result.position !== null &&
            result.position !== undefined
                ? `${t("position")}: ${result.position}`
                : t("unknownPosition");

        meta.appendChild(position);

        const title = document.createElement("h3");
        const link = document.createElement("a");

        link.textContent =
            result.title ||
            result.url ||
            t("untitledResult");

        try {
            const url = new URL(result.url);

            if (["http:", "https:"].includes(url.protocol)) {
                link.href = url.href;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
            }
        } catch {
            // Invalid URL: display title without a link.
        }

        title.appendChild(link);

        const domain = document.createElement("p");
        domain.textContent =
            result.domain || result.url || "";

        const description = document.createElement("p");
        description.textContent =
            result.description || "";

        card.append(meta, title, domain, description);

        resultsList.appendChild(card);
    }
}

// 7. Download helper

function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], {
        type: mimeType
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function getFilename(extension) {
    const safeKeyword = currentKeyword
        .replace(/[^\p{L}\p{N}-]+/gu, "_")
        .slice(0, 80);

    return `serp-${safeKeyword || "results"}.${extension}`;
}

// 8. JSON export

document.getElementById("export-json")
    .addEventListener("click", () => {
        if (currentResults.length === 0) {
            showStatus("noExportResults", true);
            return;
        }

        downloadFile(
            toJson(currentResults),
            getFilename("json"),
            "application/json;charset=utf-8"
        );
    });

// 9. CSV export

document.getElementById("export-csv")
    .addEventListener("click", () => {
        if (currentResults.length === 0) {
            showStatus("noExportResults", true);
            return;
        }

        downloadFile(
            "\uFEFF" + toCsv(currentResults),
            getFilename("csv"),
            "text/csv;charset=utf-8"
        );
    });

// 10. Initialize application

applyLanguage();

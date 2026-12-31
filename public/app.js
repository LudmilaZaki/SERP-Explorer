// 1. DOM elements

const form = document.getElementById("search-form");
const keywordInput = document.getElementById("keyword");
const searchButton = document.getElementById("search-button");
const status = document.getElementById("status");
const dashboard = document.getElementById("dashboard");
const resultFilter = document.getElementById("result-filter");
const resultsList = document.getElementById("results-list");

let currentResults = [];
let currentKeyword = "";

// 2. Status messages

function showStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("error", isError);
}

// 3. Search request

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const keyword = keywordInput.value.trim();
    const mode = new FormData(form).get("mode");

    if (!keyword) {
        showStatus("Please enter a keyword.", true);
        return;
    }

    searchButton.disabled = true;
    searchButton.textContent = "Analyzing...";
    dashboard.hidden = true;

    showStatus("Retrieving Google search results...");

    try {
        const response = await fetch("/api/search", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                keyword,
                mode,
                filter: "all"
            })
        });
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Search failed.");
        }

        currentResults = data.results;
        currentKeyword = keyword;

        updateDashboard(data);
        renderResults();

        dashboard.hidden = false;
        showStatus("Analysis completed successfully.");

    } catch (error) {
        showStatus(error.message, true);

    } finally {
        searchButton.disabled = false;
        searchButton.textContent = "Analyze";
    }
});

// 4. Dashboard statistics

function updateDashboard(data) {
    const total = currentResults.length;

    const organic = currentResults.filter(
        result => result.type === "organic"
    ).length;

    const paid = currentResults.filter(
        result => result.type === "paid"
    ).length;

    document.getElementById("total-count").textContent = total;
    document.getElementById("organic-count").textContent = organic;
    document.getElementById("paid-count").textContent = paid;

    document.getElementById("duration").textContent =
        `Completed in ${(data.durationMs / 1000).toFixed(2)} s`;

    const overlap = data.comparison?.overlapPercentage;

    document.getElementById("overlap").textContent =
        overlap == null ? "—" : `${overlap}%`;

    const organicPercent = total
        ? Math.round((organic / total) * 100)
        : 0;

    const paidPercent = total
        ? Math.round((paid / total) * 100)
        : 0;

    document.getElementById("organic-bar").style.width =
        `${organicPercent}%`;

    document.getElementById("paid-bar").style.width =
        `${paidPercent}%`;

    document.getElementById("distribution-legend").textContent =
        `Organic: ${organicPercent}% | Paid: ${paidPercent}%`;

    renderComparison(data.comparison);
}

// 5. Source comparison

function renderComparison(comparison) {
    const panel = document.getElementById("comparison-panel");
    const content = document.getElementById("comparison-results");

    panel.hidden = !comparison;
    content.replaceChildren();

    if (!comparison) return;

    const rows = [
        ["Matching results", comparison.common?.length ?? 0],
        ["Only SerpApi", comparison.onlySerpApi?.length ?? 0],
        ["Only Web Scraper", comparison.onlyScraper?.length ?? 0]
    ];

    for (const [label, value] of rows) {
        const paragraph = document.createElement("p");
        paragraph.textContent = `${label}: ${value}`;
        content.appendChild(paragraph);
    }
}

// 6. Filtering

function getFilteredResults() {
    const filter = resultFilter.value;

    if (filter === "all") {
        return currentResults;
    }

    return currentResults.filter(
        result => result.type === filter
    );
}

resultFilter.addEventListener("change", renderResults);

// 7. Display search results

function renderResults() {
    const results = getFilteredResults();

    resultsList.replaceChildren();

    if (results.length === 0) {
        resultsList.textContent = "No matching results.";
        return;
    }

    for (const result of results) {
        const card = document.createElement("article");
        card.className = "result-card";

        const meta = document.createElement("div");
        meta.className = "result-meta";

        const badge = document.createElement("span");
        const isPaid = result.type === "paid";

        badge.className = isPaid
            ? "badge paid"
            : "badge organic";

        badge.textContent = isPaid
            ? "Paid advertisement"
            : "Organic result";

        const source = document.createElement("span");
        source.textContent = `Source: ${result.source}`;

        const position = document.createElement("span");
        position.textContent = `Position: ${result.position ?? "—"}`;

        meta.append(badge, source, position);

        const title = document.createElement("h3");
        const link = document.createElement("a");

        link.textContent = result.title || result.url;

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
        domain.textContent = result.domain || result.url;

        const description = document.createElement("p");
        description.textContent = result.description || "";

        card.append(meta, title, domain, description);
        resultsList.appendChild(card);
    }
}

// 8. Download helper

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

    return `serp-${safeKeyword}.${extension}`;
}

// 9. JSON export

document.getElementById("export-json")
    .addEventListener("click", () => {
        const results = getFilteredResults();

        downloadFile(
            JSON.stringify(results, null, 2),
            getFilename("json"),
            "application/json;charset=utf-8"
        );
    });

// 10. CSV export

function escapeCsv(value) {
    let text = String(value ?? "");

    // Protect spreadsheet applications from formula injection.
    if (/^\s*[=+\-@]|^[\t\r\n]/.test(text)) {
        text = "'" + text;
    }

    return `"${text.replace(/"/g, '""')}"`;
}

document.getElementById("export-csv")
    .addEventListener("click", () => {
        const results = getFilteredResults();

        const columns = [
            "position",
            "title",
            "url",
            "domain",
            "description",
            "type",
            "isPaid",
            "source"
        ];

        const rows = results.map(result =>
            columns.map(column =>
                escapeCsv(result[column])
            ).join(",")
        );

        const csv = [
            columns.join(","),
            ...rows
        ].join("\r\n");

        downloadFile(
            "\uFEFF" + csv,
            getFilename("csv"),
            "text/csv;charset=utf-8"
        );
    });
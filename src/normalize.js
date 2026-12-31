
// Normalize an organic search result into a consistent structure.

export function normalizeResult(result) {
    const url = String(result.url || result.link || "").trim();

    let domain = "";

    // Extract the domain from the result URL.
    try {
        domain = new URL(url).hostname.replace(/^www\./, "");
    } catch {
        domain = "";
    }

    return {
        position: result.position ?? null,
        title: String(result.title || "").trim(),
        url,
        domain,
        description: String(
            result.description || result.snippet || ""
        ).trim()
    };
}

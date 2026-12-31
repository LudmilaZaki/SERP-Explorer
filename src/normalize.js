export function normalizeResult(result, type, source) {
    const url = String(result.url || result.link || "").trim();
  
    let domain = "";
  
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
      ).trim(),
      type,
      isPaid: type === "paid",
      source
    };
  }
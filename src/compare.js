function getUrlKey(url) {
    try {
      const parsed = new URL(url);
  
      parsed.hash = "";
  
      return parsed.href.replace(/\/$/, "");
    } catch {
      return "";
    }
  }
  
  export function getStatistics(results) {
    const organic = results.filter(
      (result) => result.type === "organic"
    ).length;
  
    const paid = results.filter(
      (result) => result.type === "paid"
    ).length;
  
    return {
      total: results.length,
      organic,
      paid,
      uniqueDomains: new Set(
        results.map((result) => result.domain).filter(Boolean)
      ).size
    };
  }
  
  export function compareResults(serpapi, scraper) {
    const createMap = (results) => new Map(
      results
        .map((result) => [
          `${result.type}:${getUrlKey(result.url)}`,
          result
        ])
        .filter(([, result]) => getUrlKey(result.url))
    );
  
    const apiMap = createMap(serpapi);
    const scraperMap = createMap(scraper);
  
    const common = [];
    const onlySerpApi = [];
    const onlyScraper = [];
  
    for (const [key, result] of apiMap) {
      if (scraperMap.has(key)) {
        const match = scraperMap.get(key);
  
        common.push({
          title: result.title,
          url: result.url,
          domain: result.domain,
          type: result.type,
          serpapiPosition: result.position,
          scraperPosition: match.position,
          positionDifference:
            Number.isFinite(result.position) &&
            Number.isFinite(match.position)
              ? match.position - result.position
              : null
        });
      } else {
        onlySerpApi.push(result);
      }
    }
  
    for (const [key, result] of scraperMap) {
      if (!apiMap.has(key)) {
        onlyScraper.push(result);
      }
    }
  
    const totalUnique =
      common.length +
      onlySerpApi.length +
      onlyScraper.length;
  
    const overlapPercentage = totalUnique
      ? Math.round((common.length / totalUnique) * 100)
      : null;
  
    return {
      serpapi: getStatistics(serpapi),
      scraper: getStatistics(scraper),
      common,
      onlySerpApi,
      onlyScraper,
      overlapPercentage
    };
  }
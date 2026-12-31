export function toJson(results) {
    return JSON.stringify(results, null, 2);
  }
  
  function escapeCsv(value) {
    let text = String(value ?? "");
  
    // Protection against CSV formula injection
    if (/^[\s]*[=+\-@]|^[\t\r\n]/.test(text)) {
      text = "'" + text;
    }
  
    return `"${text.replace(/"/g, '""')}"`;
  }
  
  export function toCsv(results) {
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
  
    const header = columns.join(",");
  
    const rows = results.map((result) =>
      columns.map((column) =>
        escapeCsv(result[column])
      ).join(",")
    );
  
    return [header, ...rows].join("\r\n");
  }
  
  export function filterResults(results, type = "all") {
    if (type === "all") {
      return results;
    }
  
    return results.filter(
      (result) => result.type === type
    );
  }
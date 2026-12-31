
// 1. JSON export

export function toJson(results) {
  return JSON.stringify(results, null, 2);
}

// 2. Escape CSV values

function escapeCsv(value) {
  let text = String(value ?? "");

  // Protect spreadsheet applications from formula injection.
  if (/^\s*[=+\-@]|^[\t\r\n]/.test(text)) {
      text = "'" + text;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

// 3. CSV export

export function toCsv(results) {
  const columns = [
      "position",
      "title",
      "url",
      "domain",
      "description"
  ];

  const header = columns.join(",");

  const rows = results.map(result =>
      columns.map(column =>
          escapeCsv(result[column])
      ).join(",")
  );

  return [header, ...rows].join("\r\n");
}

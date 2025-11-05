// src/utils/csv.ts
import Papa, { ParseError, ParseResult } from 'papaparse';
import { Row } from '../types';

/**
 * Parse a CSV File into an array of Row objects.
 * Each parsed row receives a generated `id` to keep them unique.
 */
export function parseCSV(file: File): Promise<{ data: Row[]; errors: ParseError[] }> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results: ParseResult<any>) => {
        const prefix = Date.now();
        const data: Row[] = (results.data as any[]).map((r, i) => {
          // convert fields as needed (optional): e.g. numeric strings -> numbers
          return { id: `${prefix}-${i}`, ...r } as Row;
        });
        resolve({ data, errors: results.errors });
      },
      error: (err) => reject(err),
    });
  });
}

/**
 * Convert rows to a CSV string using the provided columns (keys).
 * Properly escapes quotes, commas and newlines per RFC4180.
 */
export function toCSV(rows: Record<string, any>[], columns: string[]): string {
  const escapeCell = (value: any) => {
    if (value === null || value === undefined) return '';
    const str = String(value);
    // If the cell contains a quote, comma, or newline, wrap in quotes and escape existing quotes.
    if (str.includes('"')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    if (str.includes(',') || str.includes('\n') || str.includes('\r')) {
      return `"${str}"`;
    }
    return str;
  };

  // Header row (use column keys or labels as required)
  const header = columns.map(escapeCell).join(',');
  const csvRows = [header];

  for (const r of rows) {
    const row = columns.map((c) => escapeCell(r[c]));
    csvRows.push(row.join(','));
  }

  return csvRows.join('\r\n'); // CRLF is common for CSV files
}

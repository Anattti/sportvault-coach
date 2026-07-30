import ExcelJS from 'exceljs';
import { SHEET_NAMES } from '@/lib/excel/schema';

function stripBom(text: string): string {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

function detectDelimiter(sample: string): ',' | ';' | '\t' {
  const firstLine = sample.split(/\r?\n/, 1)[0] ?? '';
  let inQuotes = false;
  let commas = 0;
  let semis = 0;
  let tabs = 0;

  for (const ch of firstLine) {
    if (ch === '"') {
      inQuotes = !inQuotes;
      continue;
    }
    if (inQuotes) continue;
    if (ch === ',') commas += 1;
    else if (ch === ';') semis += 1;
    else if (ch === '\t') tabs += 1;
  }

  if (tabs >= commas && tabs >= semis && tabs > 0) return '\t';
  if (semis >= commas) return ';';
  return ',';
}

/** RFC 4180-ish CSV parser that also supports semicolon and tab delimiters. */
export function parseCsv(text: string): string[][] {
  const input = stripBom(text);
  const delimiter = detectDelimiter(input);
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    const next = input[i + 1];

    if (inQuotes) {
      if (ch === '"') {
        if (next === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
      continue;
    }

    if (ch === delimiter) {
      row.push(field);
      field = '';
      continue;
    }

    if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      continue;
    }

    if (ch === '\r') {
      if (next === '\n') continue;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      continue;
    }

    field += ch;
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  // Drop trailing empty rows
  while (rows.length > 0 && rows[rows.length - 1].every((cell) => cell.trim() === '')) {
    rows.pop();
  }

  return rows;
}

function cellToString(value: ExcelJS.CellValue): string {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === 'object') {
    if ('text' in value && typeof value.text === 'string') return value.text;
    if ('result' in value && value.result != null) {
      return cellToString(value.result as ExcelJS.CellValue);
    }
    if ('richText' in value && Array.isArray(value.richText)) {
      return value.richText.map((part) => part.text).join('');
    }
    if ('error' in value) return '';
  }
  return String(value);
}

async function readXlsxRows(buffer: Buffer): Promise<string[][]> {
  const workbook = new ExcelJS.Workbook();
  // exceljs typings expect Buffer-like input; Node Buffer works at runtime
  await workbook.xlsx.load(buffer as unknown as ExcelJS.Buffer);

  const preferred =
    workbook.getWorksheet(SHEET_NAMES.plan) ??
    workbook.worksheets.find(
      (sheet) => sheet.name.trim().toLowerCase() === SHEET_NAMES.plan.toLowerCase(),
    ) ??
    workbook.worksheets[0];

  if (!preferred) {
    throw new Error('Tiedostosta ei löytynyt yhtään välilehteä');
  }

  const rows: string[][] = [];
  preferred.eachRow({ includeEmpty: false }, (row) => {
    const values = row.values as Array<ExcelJS.CellValue | undefined>;
    // exceljs uses 1-based indexing; values[0] is empty
    const cells = values.slice(1).map((cell) => cellToString(cell ?? null));
    // Trim trailing empty cells
    while (cells.length > 0 && cells[cells.length - 1].trim() === '') {
      cells.pop();
    }
    if (cells.some((cell) => cell.trim() !== '')) {
      rows.push(cells);
    }
  });

  return rows;
}

export async function readSheetRows(
  buffer: Buffer,
  fileName: string,
): Promise<string[][]> {
  const lower = fileName.toLowerCase();
  if (lower.endsWith('.csv') || lower.endsWith('.txt')) {
    return parseCsv(buffer.toString('utf8'));
  }

  if (lower.endsWith('.xlsx') || lower.endsWith('.xlsm') || lower.endsWith('.xls')) {
    return readXlsxRows(buffer);
  }

  // Sniff: ZIP/xlsx starts with PK
  if (buffer[0] === 0x50 && buffer[1] === 0x4b) {
    return readXlsxRows(buffer);
  }

  return parseCsv(buffer.toString('utf8'));
}

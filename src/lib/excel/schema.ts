import type { TargetType } from '@/lib/types/workout';

export const PLAN_FORMAT_VERSION = 1;

export const SHEET_NAMES = {
  guide: 'Ohje',
  plan: 'Treenisuunnitelma',
  historySets: 'Tehdyt treenit',
  sessions: 'Treenikerrat',
} as const;

export const PLAN_COLUMNS = [
  'Viikko',
  'Kevennys',
  'Liike #',
  'Liike',
  'Kategoria',
  'Sarja #',
  'Tyyppi',
  'Toistot',
  'Paino (kg)',
  'Oma paino',
  'RPE',
  'Palautus (s)',
  'Sarjan huomio',
  'Liikkeen huomio',
] as const;

export type PlanColumn = (typeof PLAN_COLUMNS)[number];

export const HISTORY_SET_COLUMNS = [
  'Pvm',
  'Viikko',
  'Liike',
  'Sarja #',
  'Paino (kg)',
  'Kehon paino (kg)',
  'Toistot',
  'RPE',
  'e1RM (kg)',
] as const;

export type HistorySetColumn = (typeof HISTORY_SET_COLUMNS)[number];

export const SESSION_COLUMNS = [
  'Pvm',
  'Viikko',
  'Kesto (min)',
  'Volyymi (kg)',
  'Ka. RPE',
  'Fiilis',
  'Syke ka',
  'Syke max',
  'Liikkeitä',
] as const;

export type SessionColumn = (typeof SESSION_COLUMNS)[number];

export type ColumnAlign = 'left' | 'center' | 'right';

export interface ColumnFormat {
  numFmt?: string;
  align?: ColumnAlign;
}

/** Shared number formats / alignments for export sheets. */
export const COLUMN_FORMATS: Record<string, ColumnFormat> = {
  Viikko: { numFmt: '0', align: 'center' },
  Kevennys: { align: 'center' },
  'Liike #': { numFmt: '0', align: 'center' },
  Liike: { align: 'left' },
  Kategoria: { align: 'left' },
  'Sarja #': { numFmt: '0', align: 'center' },
  Tyyppi: { align: 'center' },
  Toistot: { numFmt: '0', align: 'right' },
  'Paino (kg)': { numFmt: '0.#', align: 'right' },
  'Oma paino': { align: 'center' },
  RPE: { numFmt: '0.#', align: 'right' },
  'Palautus (s)': { numFmt: '0', align: 'right' },
  'Sarjan huomio': { align: 'left' },
  'Liikkeen huomio': { align: 'left' },
  Pvm: { align: 'left' },
  'Kehon paino (kg)': { numFmt: '0.#', align: 'right' },
  'e1RM (kg)': { numFmt: '0.#', align: 'right' },
  'Kesto (min)': { numFmt: '0', align: 'right' },
  'Volyymi (kg)': { numFmt: '# ##0', align: 'right' },
  'Ka. RPE': { numFmt: '0.#', align: 'right' },
  Fiilis: { numFmt: '0', align: 'right' },
  'Syke ka': { numFmt: '0', align: 'right' },
  'Syke max': { numFmt: '0', align: 'right' },
  Liikkeitä: { numFmt: '0', align: 'right' },
};

export const TARGET_TYPE_LABELS: Record<TargetType, string> = {
  reps: 'Toistot',
  meters: 'Metrit',
  seconds: 'Sekunnit',
};

const TARGET_TYPE_ALIASES: Record<string, TargetType> = {
  toistot: 'reps',
  reps: 'reps',
  toisto: 'reps',
  metrit: 'meters',
  meters: 'meters',
  metri: 'meters',
  m: 'meters',
  sekunnit: 'seconds',
  seconds: 'seconds',
  sekunti: 'seconds',
  s: 'seconds',
};

const TRUTHY_VALUES = new Set([
  'kyllä',
  'kylla',
  'k',
  'x',
  'true',
  '1',
  'yes',
  'y',
  'oma paino',
]);

const FALSY_VALUES = new Set(['ei', 'e', 'false', '0', 'no', 'n', '']);

export function normalizeHeader(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.]/g, '');
}

const PLAN_HEADER_ALIASES: Record<string, PlanColumn> = {
  viikko: 'Viikko',
  week: 'Viikko',
  cycleweek: 'Viikko',
  kevennys: 'Kevennys',
  deload: 'Kevennys',
  'liike #': 'Liike #',
  'liike nro': 'Liike #',
  liikenumero: 'Liike #',
  exercise: 'Liike',
  liike: 'Liike',
  kategoria: 'Kategoria',
  category: 'Kategoria',
  'sarja #': 'Sarja #',
  'sarja nro': 'Sarja #',
  sarjanumero: 'Sarja #',
  set: 'Sarja #',
  tyyppi: 'Tyyppi',
  targettype: 'Tyyppi',
  target: 'Tyyppi',
  toistot: 'Toistot',
  määrä: 'Toistot',
  maara: 'Toistot',
  reps: 'Toistot',
  amount: 'Toistot',
  'paino (kg)': 'Paino (kg)',
  paino: 'Paino (kg)',
  weight: 'Paino (kg)',
  'oma paino': 'Oma paino',
  bodyweight: 'Oma paino',
  isbodyweight: 'Oma paino',
  rpe: 'RPE',
  'palautus (s)': 'Palautus (s)',
  palautus: 'Palautus (s)',
  rest: 'Palautus (s)',
  resttime: 'Palautus (s)',
  'sarjan huomio': 'Sarjan huomio',
  setnotes: 'Sarjan huomio',
  'liikkeen huomio': 'Liikkeen huomio',
  notes: 'Liikkeen huomio',
  'exercise notes': 'Liikkeen huomio',
};

export function resolvePlanColumn(header: string): PlanColumn | null {
  const key = normalizeHeader(header);
  return PLAN_HEADER_ALIASES[key] ?? null;
}

export function formatTargetType(type: TargetType): string {
  return TARGET_TYPE_LABELS[type] ?? TARGET_TYPE_LABELS.reps;
}

export function parseTargetType(raw: string | undefined | null): TargetType | null {
  if (raw == null || raw.trim() === '') return 'reps';
  const key = normalizeHeader(raw);
  return TARGET_TYPE_ALIASES[key] ?? null;
}

export function formatYesNo(value: boolean): string {
  return value ? 'Kyllä' : 'Ei';
}

export function parseYesNo(raw: string | undefined | null): boolean | null {
  if (raw == null) return false;
  const key = normalizeHeader(raw);
  if (TRUTHY_VALUES.has(key)) return true;
  if (FALSY_VALUES.has(key)) return false;
  return null;
}

/** Parse a number that may use comma or period as decimal separator. */
export function parseLooseNumber(raw: string | undefined | null): number | null {
  if (raw == null) return null;
  const trimmed = String(raw).trim();
  if (trimmed === '') return null;

  // Finnish: "1 234,5" or "1234,5" / English: "1,234.5" or "1234.5"
  let normalized = trimmed.replace(/\s/g, '');
  if (normalized.includes(',') && normalized.includes('.')) {
    // Assume last separator is decimal
    if (normalized.lastIndexOf(',') > normalized.lastIndexOf('.')) {
      normalized = normalized.replace(/\./g, '').replace(',', '.');
    } else {
      normalized = normalized.replace(/,/g, '');
    }
  } else if (normalized.includes(',')) {
    normalized = normalized.replace(',', '.');
  }

  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

export function numberToCellString(value: number | null | undefined): string {
  if (value == null || !Number.isFinite(value)) return '';
  return String(value);
}

/** Guide rows after program meta — Muotoversio lives only in infoRows. */
export const GUIDE_ROWS: Array<[string, string]> = [
  ['Tuontiohje', 'Vain "Treenisuunnitelma"-välilehti luetaan tuonnissa.'],
  ['', 'Älä muuta otsikkorivin sarakkeiden nimiä.'],
  ['', 'Jokainen rivi = yksi sarja.'],
  ['', 'Järjestä rivit: Viikko → Liike # → Sarja #.'],
  ['', ''],
  ['Sarakkeet', 'Selitys'],
  ['Viikko', 'Jakson viikkonumero (1–104). Oletus 1.'],
  ['Kevennys', 'Kyllä / Ei – merkitseekö viikko kevennykseksi.'],
  ['Liike #', 'Liikkeen järjestysnumero treenissä.'],
  ['Liike', 'Liikkeen nimi (pakollinen).'],
  ['Kategoria', 'Vapaaehtoinen kategoria.'],
  ['Sarja #', 'Sarjan järjestysnumero viikon sisällä. Jos tyhjä, johdetaan rivijärjestyksestä.'],
  ['Tyyppi', 'Toistot | Metrit | Sekunnit'],
  ['Toistot', 'Toistot / metrit / sekunnit (määrä).'],
  ['Paino (kg)', 'Kuorma kilogrammoina. Oma paino -liikkeissä voi olla tyhjä.'],
  ['Oma paino', 'Kyllä / Ei'],
  ['RPE', 'Tavoite-RPE (esim. 7 tai 7,5).'],
  ['Palautus (s)', 'Palautusaika sekunteina. Oletus 60.'],
  ['Sarjan huomio', 'Huomio tälle sarjalle.'],
  ['Liikkeen huomio', 'Huomio koko liikkeelle (toistetaan jokaisella rivillä).'],
  ['', ''],
  [
    'Kehon paino (kg)',
    'Urheilijan nykyinen paino (Tehdyt treenit). Sama arvo kaikilla riveillä — painohistoriaa ei tallenneta.',
  ],
];

import ExcelJS from 'exceljs';
import type { ExerciseData } from '@/lib/types/workout';
import type {
  WorkoutHistoryData,
  WorkoutHistorySession,
} from '@/types';
import {
  COLUMN_FORMATS,
  GUIDE_ROWS,
  HISTORY_SET_COLUMNS,
  PLAN_COLUMNS,
  PLAN_FORMAT_VERSION,
  SESSION_COLUMNS,
  SHEET_NAMES,
  formatTargetType,
  formatYesNo,
} from '@/lib/excel/schema';

export interface WorkbookMeta {
  programName: string;
  workoutType: string;
  notes: string;
  cycleWeeks: number;
  deloadCycle: number;
  programmedDeloads: number[];
  clientName?: string;
  clientWeight?: number | null;
  exportedAt?: string;
}

export interface BuildProgramWorkbookInput {
  meta: WorkbookMeta;
  exercises: ExerciseData[];
  history?: WorkoutHistoryData | null;
}

const HEADER_FILL: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FF1A1A1A' },
};

const HEADER_FONT: Partial<ExcelJS.Font> = {
  bold: true,
  color: { argb: 'FFFFFFFF' },
  size: 11,
};

/** Soft zebra bands that stay readable in Excel and Numbers. */
const ZEBRA_A: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FFFFFFFF' },
};

const ZEBRA_B: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: 'FFE8EEF5' },
};

/** Excel-safe semantic palette (darker text for light backgrounds). */
const SEMANTIC = {
  positive: { text: 'FF047857', fill: 'FFD1FAE5' },
  caution: { text: 'FF92400E', fill: 'FFFEF3C7' },
  warning: { text: 'FF9A3412', fill: 'FFFFEDD5' },
  critical: { text: 'FF991B1B', fill: 'FFFEE2E2' },
} as const;

const LINE_COLOR = 'FFE2E8F0';

type RpeBand = keyof typeof SEMANTIC;

const DELOAD_FILL: ExcelJS.Fill = {
  type: 'pattern',
  pattern: 'solid',
  fgColor: { argb: SEMANTIC.warning.fill },
};

const WEEK_TOP_BORDER: Partial<ExcelJS.Borders> = {
  top: { style: 'medium', color: { argb: 'FF94A3B8' } },
};

const GROUP_TOP_BORDER: Partial<ExcelJS.Borders> = {
  top: { style: 'thin', color: { argb: 'FFCBD5E1' } },
};

const CELL_BORDER: Partial<ExcelJS.Borders> = {
  left: { style: 'thin', color: { argb: LINE_COLOR } },
  right: { style: 'thin', color: { argb: LINE_COLOR } },
  top: { style: 'thin', color: { argb: LINE_COLOR } },
  bottom: { style: 'thin', color: { argb: LINE_COLOR } },
};

function zebraFill(bandIndex: number): ExcelJS.Fill {
  return bandIndex % 2 === 0 ? ZEBRA_A : ZEBRA_B;
}

/** Same thresholds as getRpeColor in src/lib/rpe.ts. */
function rpeBand(rpe: number | null | undefined): RpeBand | null {
  if (rpe == null || !Number.isFinite(rpe) || rpe <= 0) return null;
  if (rpe >= 9) return 'critical';
  if (rpe >= 8) return 'warning';
  if (rpe >= 7) return 'caution';
  return 'positive';
}

function applyRowFill(row: ExcelJS.Row, fill: ExcelJS.Fill, columnCount: number) {
  for (let col = 1; col <= columnCount; col++) {
    row.getCell(col).fill = fill;
  }
}

function applyCellBorders(row: ExcelJS.Row, columnCount: number) {
  for (let col = 1; col <= columnCount; col++) {
    const cell = row.getCell(col);
    cell.border = { ...CELL_BORDER, ...cell.border };
  }
}

function applyColumnFormats(row: ExcelJS.Row, headers: readonly string[]) {
  headers.forEach((header, index) => {
    const format = COLUMN_FORMATS[header];
    if (!format) return;
    const cell = row.getCell(index + 1);
    if (format.numFmt) cell.numFmt = format.numFmt;
    if (format.align) {
      cell.alignment = {
        ...cell.alignment,
        horizontal: format.align,
        vertical: 'middle',
      };
    }
  });
}

function styleRpeCell(cell: ExcelJS.Cell, rpe: number | null | undefined) {
  const band = rpeBand(typeof rpe === 'number' ? rpe : null);
  if (!band) return;
  const colors = SEMANTIC[band];
  cell.font = {
    ...cell.font,
    bold: true,
    color: { argb: colors.text },
  };
}

function styleHeaderRow(row: ExcelJS.Row) {
  row.font = HEADER_FONT;
  row.fill = HEADER_FILL;
  row.alignment = { vertical: 'middle', wrapText: true };
  row.height = 22;
}

function freezeAndFilter(
  sheet: ExcelJS.Worksheet,
  columnCount: number,
  xSplit = 0,
) {
  sheet.views = [{ state: 'frozen', ySplit: 1, xSplit }];
  sheet.autoFilter = {
    from: { row: 1, column: 1 },
    to: { row: 1, column: columnCount },
  };
}

function collectPlanRows(
  exercises: ExerciseData[],
  programmedDeloads: number[],
): Array<Array<string | number | boolean | null>> {
  type FlatRow = {
    week: number;
    exerciseIndex: number;
    exercise: ExerciseData;
    setIndex: number;
    block: ExerciseData['setBlocks'][number];
  };

  const flats: FlatRow[] = [];

  exercises.forEach((exercise, exerciseIndex) => {
    const byWeek = new Map<number, typeof exercise.setBlocks>();
    for (const block of exercise.setBlocks) {
      const week = block.cycleWeek ?? 1;
      const list = byWeek.get(week) ?? [];
      list.push(block);
      byWeek.set(week, list);
    }

    for (const [week, blocks] of [...byWeek.entries()].sort((a, b) => a[0] - b[0])) {
      blocks.forEach((block, setIndex) => {
        flats.push({ week, exerciseIndex, exercise, setIndex, block });
      });
    }
  });

  flats.sort((a, b) => {
    if (a.week !== b.week) return a.week - b.week;
    if (a.exerciseIndex !== b.exerciseIndex) return a.exerciseIndex - b.exerciseIndex;
    return a.setIndex - b.setIndex;
  });

  return flats.map(({ week, exerciseIndex, exercise, setIndex, block }) => {
    const weightNum = block.isBodyweight
      ? null
      : block.weight.trim() === ''
        ? null
        : Number(block.weight.replace(',', '.'));
    const repsNum =
      block.reps.trim() === '' ? null : Number(block.reps.replace(',', '.'));
    const rpeNum =
      (block.targetRpe ?? '').trim() === ''
        ? null
        : Number((block.targetRpe ?? '').replace(',', '.'));
    const restNum =
      block.restTime.trim() === ''
        ? 60
        : Number(block.restTime.replace(',', '.'));

    return [
      week,
      formatYesNo(programmedDeloads.includes(week)),
      exerciseIndex + 1,
      exercise.name,
      exercise.category || '',
      setIndex + 1,
      formatTargetType(block.targetType),
      repsNum != null && Number.isFinite(repsNum) ? repsNum : block.reps || null,
      weightNum != null && Number.isFinite(weightNum) ? weightNum : null,
      formatYesNo(block.isBodyweight),
      rpeNum != null && Number.isFinite(rpeNum) ? rpeNum : null,
      restNum != null && Number.isFinite(restNum) ? restNum : 60,
      block.notes || '',
      exercise.notes || '',
    ];
  });
}

function collectHistorySetRows(
  history: WorkoutHistoryData,
  clientWeight: number | null | undefined,
): Array<Array<string | number | null>> {
  const rows: Array<{
    date: string;
    week: number | null;
    name: string;
    orderIndex: number;
    setIndex: number;
    weight: number | null;
    reps: number | null;
    rpe: number | null;
    e1rm: number | null;
  }> = [];

  for (const exercise of history.exercises) {
    for (const row of exercise.rows) {
      rows.push({
        date: row.date,
        week: row.cycleWeek,
        name: exercise.name,
        orderIndex: exercise.orderIndex,
        setIndex: row.displaySetIndex,
        weight: row.weightUsed,
        reps: row.repsCompleted,
        rpe: row.rpe,
        e1rm: row.e1rm,
      });
    }
  }

  rows.sort((a, b) => {
    if (a.orderIndex !== b.orderIndex) return a.orderIndex - b.orderIndex;
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.setIndex - b.setIndex;
  });

  const weightValue =
    clientWeight != null && Number.isFinite(clientWeight) ? clientWeight : null;

  return rows.map((row) => [
    row.date.slice(0, 10),
    row.week,
    row.name,
    row.setIndex,
    row.weight,
    weightValue,
    row.reps,
    row.rpe,
    row.e1rm != null ? Math.round(row.e1rm * 10) / 10 : null,
  ]);
}

function collectSessionRows(
  history: WorkoutHistoryData,
): Array<Array<string | number | null>> {
  const sessions: WorkoutHistorySession[] = history.isFlatTimeline
    ? history.flatSessions
    : history.cycleRuns.flatMap((run) => run.weeks.flatMap((week) => week.sessions));

  const unique = new Map<string, WorkoutHistorySession>();
  for (const session of sessions) {
    unique.set(session.id, session);
  }

  const sorted = [...unique.values()].sort((a, b) => a.date.localeCompare(b.date));

  return sorted.map((session) => [
    session.date.slice(0, 10),
    session.cycleWeek,
    session.duration > 0 ? Math.round(session.duration / 60) : null,
    session.totalVolume > 0 ? Math.round(session.totalVolume) : null,
    session.rpeAverage,
    session.feeling,
    session.heartRateAvg,
    session.heartRateMax,
    session.exerciseCount,
  ]);
}

function addGuideSheet(workbook: ExcelJS.Workbook, meta: WorkbookMeta) {
  const sheet = workbook.addWorksheet(SHEET_NAMES.guide);
  sheet.columns = [{ width: 24 }, { width: 78 }];

  const banner = sheet.addRow(['Sportvault Coach — Excel-vienti', '']);
  banner.font = HEADER_FONT;
  banner.fill = HEADER_FILL;
  banner.height = 24;
  sheet.mergeCells(1, 1, 1, 2);

  const weightLabel =
    meta.clientWeight != null && Number.isFinite(meta.clientWeight)
      ? String(meta.clientWeight)
      : '';

  const infoRows: Array<[string, string]> = [
    ['Ohjelman nimi', meta.programName || ''],
    ['Asiakas', meta.clientName || ''],
    ['Kehon paino (kg)', weightLabel],
    ['Tyyppi', meta.workoutType || ''],
    ['Jakson pituus (vko)', String(meta.cycleWeeks)],
    [
      'Kevennysviikot',
      meta.programmedDeloads.length > 0
        ? meta.programmedDeloads.join(', ')
        : meta.deloadCycle > 0
          ? `joka ${meta.deloadCycle}. vko`
          : 'Ei',
    ],
    ['Muistiinpanot', meta.notes || ''],
    ['Viety', meta.exportedAt || new Date().toISOString()],
    ['Muotoversio', String(PLAN_FORMAT_VERSION)],
    ['', ''],
  ];

  for (const [key, value] of infoRows) {
    const row = sheet.addRow([key, value]);
    if (key) {
      row.getCell(1).font = { bold: true };
    }
    row.getCell(2).alignment = { wrapText: true, vertical: 'top' };
  }

  for (const [key, value] of GUIDE_ROWS) {
    const row = sheet.addRow([key, value]);
    if (key === 'Tuontiohje' || key === 'Sarakkeet') {
      row.getCell(1).font = { bold: true, size: 12 };
      row.getCell(1).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFF1F5F9' },
      };
      row.getCell(2).fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFF1F5F9' },
      };
    } else if (key) {
      row.getCell(1).font = { bold: true };
    }
    row.getCell(2).alignment = { wrapText: true, vertical: 'top' };
  }
}

function addPlanSheet(
  workbook: ExcelJS.Workbook,
  exercises: ExerciseData[],
  programmedDeloads: number[],
) {
  const sheet = workbook.addWorksheet(SHEET_NAMES.plan);
  sheet.columns = PLAN_COLUMNS.map((header) => ({
    header,
    width:
      header === 'Liike'
        ? 28
        : header === 'Liikkeen huomio' || header === 'Sarjan huomio'
          ? 24
          : header === 'Kategoria'
            ? 14
            : header === 'Tyyppi'
              ? 12
              : 11,
  }));

  styleHeaderRow(sheet.getRow(1));
  freezeAndFilter(sheet, PLAN_COLUMNS.length, 4);

  const rpeCol = PLAN_COLUMNS.indexOf('RPE') + 1;
  const deloadCol = PLAN_COLUMNS.indexOf('Kevennys') + 1;
  const nameCol = PLAN_COLUMNS.indexOf('Liike') + 1;

  const dataRows = collectPlanRows(exercises, programmedDeloads);
  let prevWeek: number | null = null;
  let prevExercise: number | null = null;

  for (const values of dataRows) {
    const row = sheet.addRow(values);
    const week = values[0] as number;
    const exerciseIndex = values[2] as number;
    const isNewWeek = week !== prevWeek;
    const isNewExercise = exerciseIndex !== prevExercise;
    const isDeload = programmedDeloads.includes(week);

    applyRowFill(
      row,
      isDeload ? DELOAD_FILL : zebraFill(week - 1),
      PLAN_COLUMNS.length,
    );
    applyCellBorders(row, PLAN_COLUMNS.length);
    applyColumnFormats(row, PLAN_COLUMNS);

    const rpeValue = values[rpeCol - 1];
    if (typeof rpeValue === 'number') {
      styleRpeCell(row.getCell(rpeCol), rpeValue);
    }

    if (isDeload) {
      const deloadCell = row.getCell(deloadCol);
      deloadCell.font = {
        ...deloadCell.font,
        bold: true,
        color: { argb: SEMANTIC.warning.text },
      };
    }

    if (isNewExercise || isNewWeek) {
      const nameCell = row.getCell(nameCol);
      nameCell.font = { ...nameCell.font, bold: true };
    }

    if ((isNewWeek || isNewExercise) && prevWeek != null) {
      const border = isNewWeek ? WEEK_TOP_BORDER : GROUP_TOP_BORDER;
      for (let col = 1; col <= PLAN_COLUMNS.length; col++) {
        const cell = row.getCell(col);
        cell.border = { ...CELL_BORDER, ...cell.border, ...border };
      }
    }

    prevWeek = week;
    prevExercise = exerciseIndex;
  }
}

function addHistorySetsSheet(
  workbook: ExcelJS.Workbook,
  history: WorkoutHistoryData,
  clientWeight: number | null | undefined,
) {
  const sheet = workbook.addWorksheet(SHEET_NAMES.historySets);
  sheet.columns = HISTORY_SET_COLUMNS.map((header) => ({
    header,
    width:
      header === 'Liike'
        ? 28
        : header === 'Kehon paino (kg)'
          ? 14
          : 12,
  }));
  styleHeaderRow(sheet.getRow(1));
  freezeAndFilter(sheet, HISTORY_SET_COLUMNS.length, 3);

  const rpeCol = HISTORY_SET_COLUMNS.indexOf('RPE') + 1;
  const nameCol = HISTORY_SET_COLUMNS.indexOf('Liike') + 1;
  const weekCol = HISTORY_SET_COLUMNS.indexOf('Viikko') + 1;

  let prevName: string | null = null;
  let prevDate: string | null = null;
  let prevWeek: number | null = null;

  for (const values of collectHistorySetRows(history, clientWeight)) {
    const row = sheet.addRow(values);
    const name = String(values[2] ?? '');
    const date = String(values[0] ?? '');
    const weekRaw = values[weekCol - 1];
    const week = typeof weekRaw === 'number' ? weekRaw : null;
    const isNewExercise = prevName != null && name !== prevName;
    const isNewDate = prevDate != null && date !== prevDate;
    const isNewWeek = prevWeek != null && week != null && week !== prevWeek;

    // Zebra by cycle week so week 1 / week 2 of the same exercise are distinct.
    const zebraIndex = week != null && week > 0 ? week - 1 : 0;
    applyRowFill(row, zebraFill(zebraIndex), HISTORY_SET_COLUMNS.length);
    applyCellBorders(row, HISTORY_SET_COLUMNS.length);
    applyColumnFormats(row, HISTORY_SET_COLUMNS);

    const rpeValue = values[rpeCol - 1];
    if (typeof rpeValue === 'number') {
      styleRpeCell(row.getCell(rpeCol), rpeValue);
    }

    if (isNewExercise || prevName == null) {
      row.getCell(nameCol).font = { bold: true };
    }

    if (isNewExercise || isNewDate || isNewWeek) {
      const border =
        isNewExercise || isNewWeek
          ? GROUP_TOP_BORDER
          : { top: { style: 'thin' as const, color: { argb: LINE_COLOR } } };
      for (let col = 1; col <= HISTORY_SET_COLUMNS.length; col++) {
        const cell = row.getCell(col);
        cell.border = { ...CELL_BORDER, ...cell.border, ...border };
      }
    }

    prevName = name;
    prevDate = date;
    prevWeek = week;
  }
}

function addSessionsSheet(workbook: ExcelJS.Workbook, history: WorkoutHistoryData) {
  const sheet = workbook.addWorksheet(SHEET_NAMES.sessions);
  sheet.columns = SESSION_COLUMNS.map((header) => ({
    header,
    width: 14,
  }));
  styleHeaderRow(sheet.getRow(1));
  freezeAndFilter(sheet, SESSION_COLUMNS.length);

  const rpeCol = SESSION_COLUMNS.indexOf('Ka. RPE') + 1;

  collectSessionRows(history).forEach((values, index) => {
    const row = sheet.addRow(values);
    applyRowFill(row, zebraFill(index), SESSION_COLUMNS.length);
    applyCellBorders(row, SESSION_COLUMNS.length);
    applyColumnFormats(row, SESSION_COLUMNS);

    const rpeValue = values[rpeCol - 1];
    if (typeof rpeValue === 'number') {
      styleRpeCell(row.getCell(rpeCol), rpeValue);
    }
  });
}

export async function buildProgramWorkbook(
  input: BuildProgramWorkbookInput,
): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  workbook.creator = 'Sportvault Coach';
  workbook.created = new Date();

  addGuideSheet(workbook, input.meta);
  addPlanSheet(workbook, input.exercises, input.meta.programmedDeloads);

  if (input.history) {
    addHistorySetsSheet(workbook, input.history, input.meta.clientWeight);
    addSessionsSheet(workbook, input.history);
  }

  const arrayBuffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(arrayBuffer);
}

export function sanitizeFilename(name: string): string {
  const cleaned = name
    .trim()
    .replace(/[^\w\u00C0-\u024F\s-]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 60);
  return cleaned || 'treeniohjelma';
}

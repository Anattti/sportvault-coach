import type {
  ExerciseData,
  ImportedProgram,
  ParseIssue,
  SetBlock,
  TargetType,
} from '@/lib/types/workout';
import { MAX_CYCLE_WEEKS } from '@/lib/workouts/set-blocks';
import {
  type PlanColumn,
  parseLooseNumber,
  parseTargetType,
  parseYesNo,
  resolvePlanColumn,
} from '@/lib/excel/schema';

export interface ParsePlanResult {
  exercises: ExerciseData[];
  cycleWeeks: number;
  programmedDeloads: number[];
  errors: ParseIssue[];
  warnings: ParseIssue[];
}

type ColumnMap = Partial<Record<PlanColumn, number>>;

type RawPlanRow = {
  sourceRow: number;
  week: number;
  isDeload: boolean;
  exerciseOrder: number;
  name: string;
  category: string;
  setOrder: number;
  targetType: TargetType;
  reps: string;
  weight: string;
  isBodyweight: boolean;
  targetRpe: string;
  restTime: string;
  setNotes: string;
  exerciseNotes: string;
};

function cell(row: string[], index: number | undefined): string {
  if (index == null) return '';
  return (row[index] ?? '').trim();
}

function buildColumnMap(headerRow: string[]): {
  map: ColumnMap;
  errors: ParseIssue[];
} {
  const map: ColumnMap = {};
  const errors: ParseIssue[] = [];
  const seen = new Set<PlanColumn>();

  headerRow.forEach((header, index) => {
    if (!header.trim()) return;
    const resolved = resolvePlanColumn(header);
    if (!resolved) return;
    if (seen.has(resolved)) {
      errors.push({
        row: 1,
        column: resolved,
        message: `Sarake "${resolved}" esiintyy otsikossa useammin kuin kerran`,
      });
      return;
    }
    seen.add(resolved);
    map[resolved] = index;
  });

  if (map['Liike'] == null) {
    errors.push({
      row: 1,
      column: 'Liike',
      message: 'Pakollinen sarake "Liike" puuttuu otsikkoriviltä',
    });
  }

  return { map, errors };
}

function parseRow(
  row: string[],
  sourceRow: number,
  columns: ColumnMap,
  inferredSetOrder: number,
  errors: ParseIssue[],
  warnings: ParseIssue[],
): RawPlanRow | null {
  const name = cell(row, columns['Liike']);
  if (!name) {
    // Completely empty data row → skip quietly
    const hasAny = row.some((value) => value.trim() !== '');
    if (!hasAny) return null;
    errors.push({
      row: sourceRow,
      column: 'Liike',
      message: 'Liikkeen nimi puuttuu',
    });
    return null;
  }

  const weekRaw = cell(row, columns['Viikko']);
  let week = 1;
  if (weekRaw) {
    const parsed = parseLooseNumber(weekRaw);
    if (parsed == null || !Number.isInteger(parsed) || parsed < 1) {
      errors.push({
        row: sourceRow,
        column: 'Viikko',
        message: `Virheellinen viikkonumero "${weekRaw}"`,
      });
      return null;
    }
    week = parsed;
    if (week > MAX_CYCLE_WEEKS) {
      errors.push({
        row: sourceRow,
        column: 'Viikko',
        message: `Viikko ${week} ylittää maksimin (${MAX_CYCLE_WEEKS})`,
      });
      return null;
    }
  }

  const deloadRaw = cell(row, columns['Kevennys']);
  let isDeload = false;
  if (deloadRaw) {
    const parsed = parseYesNo(deloadRaw);
    if (parsed == null) {
      warnings.push({
        row: sourceRow,
        column: 'Kevennys',
        message: `Tuntematon kevennysarvo "${deloadRaw}", tulkitaan Ei`,
      });
    } else {
      isDeload = parsed;
    }
  }

  const exerciseOrderRaw = cell(row, columns['Liike #']);
  let exerciseOrder = 0;
  if (exerciseOrderRaw) {
    const parsed = parseLooseNumber(exerciseOrderRaw);
    if (parsed == null || !Number.isInteger(parsed) || parsed < 1) {
      warnings.push({
        row: sourceRow,
        column: 'Liike #',
        message: `Virheellinen liikenumero "${exerciseOrderRaw}", käytetään rivijärjestystä`,
      });
    } else {
      exerciseOrder = parsed;
    }
  }

  const setOrderRaw = cell(row, columns['Sarja #']);
  let setOrder = inferredSetOrder;
  if (setOrderRaw) {
    const parsed = parseLooseNumber(setOrderRaw);
    if (parsed == null || !Number.isInteger(parsed) || parsed < 1) {
      warnings.push({
        row: sourceRow,
        column: 'Sarja #',
        message: `Virheellinen sarjanumero "${setOrderRaw}", käytetään rivijärjestystä`,
      });
    } else {
      setOrder = parsed;
    }
  }

  const typeRaw = cell(row, columns['Tyyppi']);
  const targetType = parseTargetType(typeRaw || 'Toistot');
  if (targetType == null) {
    errors.push({
      row: sourceRow,
      column: 'Tyyppi',
      message: `Tuntematon tyyppi "${typeRaw}" (sallitut: Toistot, Metrit, Sekunnit)`,
    });
    return null;
  }

  const bodyweightRaw = cell(row, columns['Oma paino']);
  let isBodyweight = false;
  if (bodyweightRaw) {
    const parsed = parseYesNo(bodyweightRaw);
    if (parsed == null) {
      warnings.push({
        row: sourceRow,
        column: 'Oma paino',
        message: `Tuntematon oma paino -arvo "${bodyweightRaw}", tulkitaan Ei`,
      });
    } else {
      isBodyweight = parsed;
    }
  }

  const repsRaw = cell(row, columns['Toistot']);
  const weightRaw = cell(row, columns['Paino (kg)']);
  const rpeRaw = cell(row, columns['RPE']);
  const restRaw = cell(row, columns['Palautus (s)']);

  let reps = repsRaw;
  if (repsRaw) {
    const parsed = parseLooseNumber(repsRaw);
    if (parsed == null) {
      warnings.push({
        row: sourceRow,
        column: 'Toistot',
        message: `Virheellinen toistomäärä "${repsRaw}"`,
      });
    } else {
      reps = String(parsed);
    }
  }

  let weight = weightRaw;
  if (weightRaw) {
    const parsed = parseLooseNumber(weightRaw);
    if (parsed == null) {
      warnings.push({
        row: sourceRow,
        column: 'Paino (kg)',
        message: `Virheellinen paino "${weightRaw}"`,
      });
    } else {
      weight = String(parsed);
    }
  }

  let targetRpe = rpeRaw;
  if (rpeRaw) {
    const parsed = parseLooseNumber(rpeRaw);
    if (parsed == null) {
      warnings.push({
        row: sourceRow,
        column: 'RPE',
        message: `Virheellinen RPE "${rpeRaw}"`,
      });
      targetRpe = '';
    } else {
      targetRpe = String(parsed);
    }
  }

  let restTime = '60';
  if (restRaw) {
    const parsed = parseLooseNumber(restRaw);
    if (parsed == null) {
      warnings.push({
        row: sourceRow,
        column: 'Palautus (s)',
        message: `Virheellinen palautus "${restRaw}", käytetään 60`,
      });
    } else {
      restTime = String(Math.round(parsed));
    }
  }

  return {
    sourceRow,
    week,
    isDeload,
    exerciseOrder,
    name,
    category: cell(row, columns['Kategoria']),
    setOrder,
    targetType,
    reps,
    weight: isBodyweight ? '' : weight,
    isBodyweight,
    targetRpe,
    restTime,
    setNotes: cell(row, columns['Sarjan huomio']),
    exerciseNotes: cell(row, columns['Liikkeen huomio']),
  };
}

function exerciseKey(name: string, order: number): string {
  return `${order}::${name.trim().toLowerCase()}`;
}

export function parsePlanRows(rows: string[][]): ParsePlanResult {
  const errors: ParseIssue[] = [];
  const warnings: ParseIssue[] = [];

  if (rows.length === 0) {
    return {
      exercises: [],
      cycleWeeks: 1,
      programmedDeloads: [],
      errors: [{ row: 0, message: 'Tiedosto on tyhjä' }],
      warnings,
    };
  }

  // Find header row: first non-empty row that resolves at least "Liike"
  let headerIndex = -1;
  let columns: ColumnMap = {};
  for (let i = 0; i < Math.min(rows.length, 20); i++) {
    const { map, errors: headerErrors } = buildColumnMap(rows[i]);
    if (map['Liike'] != null) {
      headerIndex = i;
      columns = map;
      errors.push(...headerErrors);
      break;
    }
  }

  if (headerIndex < 0) {
    return {
      exercises: [],
      cycleWeeks: 1,
      programmedDeloads: [],
      errors: [
        {
          row: 1,
          column: 'Liike',
          message: 'Otsikkoriviä ei löytynyt (puuttuva sarake "Liike")',
        },
      ],
      warnings,
    };
  }

  const rawRows: RawPlanRow[] = [];
  const setCounters = new Map<string, number>();

  for (let i = headerIndex + 1; i < rows.length; i++) {
    const sourceRow = i + 1;
    const row = rows[i];
    const name = cell(row, columns['Liike']);
    const weekRaw = cell(row, columns['Viikko']) || '1';
    const counterKey = `${weekRaw}::${name.trim().toLowerCase()}`;
    const inferred = (setCounters.get(counterKey) ?? 0) + 1;

    const parsed = parseRow(row, sourceRow, columns, inferred, errors, warnings);
    if (!parsed) continue;

    setCounters.set(
      `${parsed.week}::${parsed.name.trim().toLowerCase()}`,
      Math.max(inferred, parsed.setOrder),
    );
    rawRows.push(parsed);
  }

  if (rawRows.length === 0 && errors.length === 0) {
    errors.push({ row: headerIndex + 2, message: 'Tiedostossa ei ole yhtään sarjariviä' });
  }

  // Group into exercises preserving first-seen order
  const exerciseOrderKeys: string[] = [];
  const exerciseMap = new Map<
    string,
    {
      name: string;
      category: string;
      notes: string;
      preferredOrder: number;
      blocks: SetBlock[];
    }
  >();

  const deloadWeeks = new Set<number>();
  let maxWeek = 1;

  // Assign sequential order when Liike # missing: first appearance order
  let nextAutoOrder = 1;
  const autoOrderByName = new Map<string, number>();

  for (const raw of rawRows) {
    maxWeek = Math.max(maxWeek, raw.week);
    if (raw.isDeload) deloadWeeks.add(raw.week);

    let order = raw.exerciseOrder;
    if (order < 1) {
      const nameKey = raw.name.trim().toLowerCase();
      const existing = autoOrderByName.get(nameKey);
      if (existing != null) {
        order = existing;
      } else {
        order = nextAutoOrder;
        autoOrderByName.set(nameKey, order);
        nextAutoOrder += 1;
      }
    }

    const key = exerciseKey(raw.name, order);
    let entry = exerciseMap.get(key);
    if (!entry) {
      entry = {
        name: raw.name,
        category: raw.category,
        notes: raw.exerciseNotes,
        preferredOrder: order,
        blocks: [],
      };
      exerciseMap.set(key, entry);
      exerciseOrderKeys.push(key);
    } else {
      if (!entry.category && raw.category) entry.category = raw.category;
      if (!entry.notes && raw.exerciseNotes) entry.notes = raw.exerciseNotes;
    }

    entry.blocks.push({
      id: `import-${raw.sourceRow}-${raw.setOrder}`,
      reps: raw.reps,
      weight: raw.weight,
      restTime: raw.restTime,
      targetType: raw.targetType,
      isBodyweight: raw.isBodyweight,
      targetRpe: raw.targetRpe,
      cycleWeek: raw.week,
      notes: raw.setNotes,
    });
  }

  // Sort exercises by preferred order, then name
  const sortedKeys = [...exerciseOrderKeys].sort((a, b) => {
    const ea = exerciseMap.get(a)!;
    const eb = exerciseMap.get(b)!;
    if (ea.preferredOrder !== eb.preferredOrder) {
      return ea.preferredOrder - eb.preferredOrder;
    }
    return ea.name.localeCompare(eb.name, 'fi');
  });

  const exercises: ExerciseData[] = sortedKeys.map((key, index) => {
    const entry = exerciseMap.get(key)!;
    const blocks = [...entry.blocks].sort((a, b) => {
      const weekDiff = (a.cycleWeek ?? 1) - (b.cycleWeek ?? 1);
      if (weekDiff !== 0) return weekDiff;
      // Keep original relative order within week via id suffix
      return a.id.localeCompare(b.id);
    });

    return {
      id: `import-ex-${index + 1}`,
      name: entry.name,
      category: entry.category,
      notes: entry.notes,
      setBlocks: blocks,
    };
  });

  return {
    exercises,
    cycleWeeks: maxWeek,
    programmedDeloads: [...deloadWeeks].sort((a, b) => a - b),
    errors,
    warnings,
  };
}

export function toImportedProgram(result: ParsePlanResult): ImportedProgram | null {
  if (result.errors.length > 0 || result.exercises.length === 0) return null;
  return {
    exercises: result.exercises,
    cycleWeeks: result.cycleWeeks,
    programmedDeloads: result.programmedDeloads,
  };
}

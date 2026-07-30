import {
  AddWeekMode,
  ApplyExerciseFromHistoryPayload,
  ExerciseData,
  SetBlock,
  TargetType,
} from '@/lib/types/workout';

/** Soft upper bound (~2 years) to catch typos; not a product rule. */
export const MAX_CYCLE_WEEKS = 104;

function createEmptySetBlock(week: number): SetBlock {
  return {
    id: Math.random().toString(),
    reps: '',
    weight: '',
    restTime: '60',
    targetType: 'reps',
    isBodyweight: false,
    cycleWeek: week,
    notes: '',
  };
}

function cloneBlocksForWeek(sourceBlocks: SetBlock[], toWeek: number): SetBlock[] {
  return sourceBlocks.map((block) => ({
    ...block,
    id: Math.random().toString(),
    cycleWeek: toWeek,
  }));
}

function buildBlocksForWeek(
  setBlocks: SetBlock[],
  fromWeek: number,
  toWeek: number,
  mode: AddWeekMode,
): SetBlock[] {
  if (mode === 'copy') {
    const sourceBlocks = setBlocks.filter((b) => (b.cycleWeek ?? 1) === fromWeek);
    if (sourceBlocks.length > 0) {
      return cloneBlocksForWeek(sourceBlocks, toWeek);
    }
  }
  return [createEmptySetBlock(toWeek)];
}

export function buildSetBlocksForExercise(
  sets: ApplyExerciseFromHistoryPayload['sets'],
  cycleWeeks: number,
  activeCycleWeek: number,
): SetBlock[] {
  const buildSetsForWeek = (week: number, usePayload: boolean): SetBlock[] => {
    if (usePayload && sets.length > 0) {
      return sets.map((s) => ({
        id: Math.random().toString(),
        reps: s.reps,
        weight: s.weight,
        restTime: s.restTime || '60',
        targetRpe: s.targetRpe || '',
        targetType: s.targetType || 'reps',
        isBodyweight: s.isBodyweight || false,
        cycleWeek: week,
        notes: '',
      }));
    }
    return [
      {
        id: Math.random().toString(),
        reps: '',
        weight: '',
        restTime: '60',
        targetType: 'reps' as TargetType,
        isBodyweight: false,
        cycleWeek: week,
        notes: '',
      },
    ];
  };

  const allSets: SetBlock[] = [];
  for (let w = 1; w <= cycleWeeks; w++) {
    allSets.push(...buildSetsForWeek(w, w === activeCycleWeek));
  }
  return allSets;
}

export function createEmptyExerciseSetBlocks(cycleWeeks: number): SetBlock[] {
  const allSets: SetBlock[] = [];
  for (let w = 1; w <= cycleWeeks; w++) {
    allSets.push(createEmptySetBlock(w));
  }
  return allSets;
}

/** Append a single new week to every exercise (copy previous week or empty). */
export function appendWeekToExercises(
  exercises: ExerciseData[],
  fromWeek: number,
  toWeek: number,
  mode: AddWeekMode,
): ExerciseData[] {
  return exercises.map((ex) => ({
    ...ex,
    setBlocks: [
      ...ex.setBlocks,
      ...buildBlocksForWeek(ex.setBlocks, fromWeek, toWeek, mode),
    ],
  }));
}

/**
 * Fill any missing weeks when cycle length jumps upward (e.g. 3 → 20).
 * Existing weeks are left untouched; each new week is filled from the previous week
 * (or empty when mode is 'empty' / source has no blocks).
 */
export function fillMissingWeeks(
  exercises: ExerciseData[],
  cycleWeeks: number,
  mode: AddWeekMode = 'copy',
): ExerciseData[] {
  return exercises.map((ex) => {
    const normalized = ex.setBlocks.map((s) =>
      !s.cycleWeek ? { ...s, cycleWeek: 1 } : s,
    );
    const working = [...normalized];
    const existingWeeks = new Set(working.map((b) => b.cycleWeek ?? 1));

    for (let week = 1; week <= cycleWeeks; week++) {
      if (existingWeeks.has(week)) continue;
      const sourceWeek = week - 1 >= 1 ? week - 1 : 1;
      const newBlocks = buildBlocksForWeek(working, sourceWeek, week, mode);
      working.push(...newBlocks);
      existingWeeks.add(week);
    }

    return {
      ...ex,
      setBlocks: working,
    };
  });
}

/** Trim set blocks (and normalize cycleWeek) down to `newWeeks`. */
export function trimExercisesToWeeks(
  exercises: ExerciseData[],
  newWeeks: number,
): ExerciseData[] {
  return exercises.map((ex) => ({
    ...ex,
    setBlocks: ex.setBlocks
      .map((s) => (!s.cycleWeek ? { ...s, cycleWeek: 1 } : s))
      .filter((s) => (s.cycleWeek ?? 1) <= newWeeks),
  }));
}

/** True if any set block belongs to a week above `newWeeks` and has non-empty data. */
export function hasDataBeyondWeek(
  exercises: ExerciseData[],
  newWeeks: number,
): boolean {
  return exercises.some((ex) =>
    ex.setBlocks.some((b) => {
      const week = b.cycleWeek ?? 1;
      if (week <= newWeeks) return false;
      return Boolean(
        b.reps.trim() ||
          b.weight.trim() ||
          (b.targetRpe ?? '').trim() ||
          (b.notes ?? '').trim(),
      );
    }),
  );
}

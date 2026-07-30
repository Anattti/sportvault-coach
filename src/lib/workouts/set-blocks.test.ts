import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  appendWeekToExercises,
  fillMissingWeeks,
  hasDataBeyondWeek,
  trimExercisesToWeeks,
} from './set-blocks';
import type { ExerciseData } from '@/lib/types/workout';

function makeExercise(weeks: number[]): ExerciseData {
  return {
    id: 'ex1',
    name: 'Squat',
    category: '',
    setBlocks: weeks.map((week) => ({
      id: `b${week}`,
      reps: '5',
      weight: '100',
      restTime: '60',
      targetType: 'reps' as const,
      isBodyweight: false,
      cycleWeek: week,
      notes: '',
    })),
  };
}

describe('appendWeekToExercises', () => {
  it('copies blocks from previous week', () => {
    const result = appendWeekToExercises([makeExercise([1, 2])], 2, 3, 'copy');
    const week3 = result[0].setBlocks.filter((b) => b.cycleWeek === 3);
    assert.equal(week3.length, 1);
    assert.equal(week3[0].reps, '5');
    assert.equal(week3[0].weight, '100');
    assert.notEqual(week3[0].id, 'b2');
  });

  it('creates empty block when mode is empty', () => {
    const result = appendWeekToExercises([makeExercise([1])], 1, 2, 'empty');
    const week2 = result[0].setBlocks.filter((b) => b.cycleWeek === 2);
    assert.equal(week2.length, 1);
    assert.equal(week2[0].reps, '');
    assert.equal(week2[0].weight, '');
  });
});

describe('fillMissingWeeks', () => {
  it('fills a jump by chaining copies from previous weeks', () => {
    const result = fillMissingWeeks([makeExercise([1, 2])], 5, 'copy');
    const weeks = result[0].setBlocks.map((b) => b.cycleWeek).sort();
    assert.deepEqual(weeks, [1, 2, 3, 4, 5]);
    const week5 = result[0].setBlocks.find((b) => b.cycleWeek === 5)!;
    assert.equal(week5.reps, '5');
    assert.equal(week5.weight, '100');
  });
});

describe('trimExercisesToWeeks / hasDataBeyondWeek', () => {
  it('detects data beyond week and trims it', () => {
    const exercises = [makeExercise([1, 2, 3])];
    assert.equal(hasDataBeyondWeek(exercises, 2), true);
    assert.equal(hasDataBeyondWeek(exercises, 3), false);

    const trimmed = trimExercisesToWeeks(exercises, 2);
    assert.deepEqual(
      trimmed[0].setBlocks.map((b) => b.cycleWeek),
      [1, 2],
    );
  });
});

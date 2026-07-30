import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { PLAN_COLUMNS } from './schema';
import { parseCsv } from './read-sheet';
import { parsePlanRows } from './parse-plan';

function headerRow(): string[] {
  return [...PLAN_COLUMNS];
}

describe('parseCsv', () => {
  it('parses comma-separated values with quotes', () => {
    const rows = parseCsv('a,b,"c,d"\n1,2,"3,4"\n');
    assert.deepEqual(rows, [
      ['a', 'b', 'c,d'],
      ['1', '2', '3,4'],
    ]);
  });

  it('detects semicolon delimiter (Numbers FI)', () => {
    const rows = parseCsv('Viikko;Liike;Toistot\n1;Squat;5\n');
    assert.deepEqual(rows, [
      ['Viikko', 'Liike', 'Toistot'],
      ['1', 'Squat', '5'],
    ]);
  });

  it('strips BOM', () => {
    const rows = parseCsv('\uFEFFViikko,Liike\n1,Squat\n');
    assert.equal(rows[0][0], 'Viikko');
  });
});

describe('parsePlanRows', () => {
  it('parses a minimal valid plan', () => {
    const rows = [
      headerRow(),
      ['1', 'Ei', '1', 'Squat', 'Jalat', '1', 'Toistot', '5', '100', 'Ei', '7', '90', '', ''],
      ['1', 'Ei', '1', 'Squat', 'Jalat', '2', 'Toistot', '5', '100', 'Ei', '7', '90', '', ''],
      ['1', 'Ei', '2', 'Bench', '', '1', 'Toistot', '8', '60', 'Ei', '', '60', '', 'Rinta'],
    ];

    const result = parsePlanRows(rows);
    assert.equal(result.errors.length, 0);
    assert.equal(result.exercises.length, 2);
    assert.equal(result.cycleWeeks, 1);
    assert.equal(result.exercises[0].name, 'Squat');
    assert.equal(result.exercises[0].setBlocks.length, 2);
    assert.equal(result.exercises[0].setBlocks[0].weight, '100');
    assert.equal(result.exercises[0].setBlocks[0].targetRpe, '7');
    assert.equal(result.exercises[1].name, 'Bench');
    assert.equal(result.exercises[1].notes, 'Rinta');
  });

  it('accepts decimal comma for weight and RPE', () => {
    const rows = [
      headerRow(),
      ['1', 'Ei', '1', 'Squat', '', '1', 'Toistot', '5', '102,5', 'Ei', '7,5', '60', '', ''],
    ];
    const result = parsePlanRows(rows);
    assert.equal(result.errors.length, 0);
    assert.equal(result.exercises[0].setBlocks[0].weight, '102.5');
    assert.equal(result.exercises[0].setBlocks[0].targetRpe, '7.5');
  });

  it('infers set order and defaults week to 1 when missing', () => {
    const rows = [
      ['Liike', 'Toistot', 'Paino (kg)'],
      ['Squat', '5', '100'],
      ['Squat', '5', '105'],
      ['Bench', '8', '60'],
    ];
    const result = parsePlanRows(rows);
    assert.equal(result.errors.length, 0);
    assert.equal(result.exercises.length, 2);
    assert.equal(result.exercises[0].setBlocks.length, 2);
    assert.equal(result.exercises[0].setBlocks[0].cycleWeek, 1);
    assert.equal(result.exercises[0].setBlocks[1].weight, '105');
  });

  it('collects deload weeks', () => {
    const rows = [
      headerRow(),
      ['1', 'Ei', '1', 'Squat', '', '1', 'Toistot', '5', '100', 'Ei', '', '60', '', ''],
      ['4', 'Kyllä', '1', 'Squat', '', '1', 'Toistot', '5', '80', 'Ei', '', '60', '', ''],
    ];
    const result = parsePlanRows(rows);
    assert.equal(result.errors.length, 0);
    assert.equal(result.cycleWeeks, 4);
    assert.deepEqual(result.programmedDeloads, [4]);
  });

  it('rejects weeks above MAX_CYCLE_WEEKS', () => {
    const rows = [
      headerRow(),
      ['200', 'Ei', '1', 'Squat', '', '1', 'Toistot', '5', '100', 'Ei', '', '60', '', ''],
    ];
    const result = parsePlanRows(rows);
    assert.ok(result.errors.some((e) => e.column === 'Viikko'));
    assert.equal(result.exercises.length, 0);
  });

  it('errors when Liike column is missing', () => {
    const rows = [
      ['Viikko', 'Toistot'],
      ['1', '5'],
    ];
    const result = parsePlanRows(rows);
    assert.ok(result.errors.length > 0);
    assert.ok(result.errors.some((e) => e.column === 'Liike'));
  });

  it('errors on invalid target type', () => {
    const rows = [
      headerRow(),
      ['1', 'Ei', '1', 'Squat', '', '1', 'foobar', '5', '100', 'Ei', '', '60', '', ''],
    ];
    const result = parsePlanRows(rows);
    assert.ok(result.errors.some((e) => e.column === 'Tyyppi'));
  });

  it('accepts English target type aliases and bodyweight flags', () => {
    const rows = [
      headerRow(),
      ['1', 'no', '1', 'Pull-up', '', '1', 'reps', '8', '', 'yes', '', '60', '', ''],
      ['1', 'no', '2', 'Sprint', '', '1', 'meters', '100', '', 'FALSE', '', '90', '', ''],
    ];
    const result = parsePlanRows(rows);
    assert.equal(result.errors.length, 0);
    assert.equal(result.exercises[0].setBlocks[0].isBodyweight, true);
    assert.equal(result.exercises[0].setBlocks[0].targetType, 'reps');
    assert.equal(result.exercises[1].setBlocks[0].targetType, 'meters');
  });

  it('round-trips exported header order', () => {
    const rows = [
      headerRow(),
      ['2', 'Ei', '1', 'Deadlift', 'Selkä', '1', 'Toistot', '3', '140', 'Ei', '8', '180', 'Raskas', 'Selkäliike'],
      ['2', 'Ei', '1', 'Deadlift', 'Selkä', '2', 'Toistot', '3', '140', 'Ei', '8', '180', '', 'Selkäliike'],
      ['1', 'Ei', '1', 'Deadlift', 'Selkä', '1', 'Toistot', '5', '120', 'Ei', '7', '120', '', 'Selkäliike'],
    ];
    const result = parsePlanRows(rows);
    assert.equal(result.errors.length, 0);
    assert.equal(result.cycleWeeks, 2);
    const blocks = result.exercises[0].setBlocks;
    assert.equal(blocks[0].cycleWeek, 1);
    assert.equal(blocks[0].weight, '120');
    assert.equal(blocks[1].cycleWeek, 2);
    assert.equal(blocks[2].cycleWeek, 2);
    assert.equal(result.exercises[0].notes, 'Selkäliike');
  });

  it('accepts legacy Määrä header as Toistot alias', () => {
    const rows = [
      ['Liike', 'Määrä', 'Paino (kg)'],
      ['Squat', '5', '100'],
    ];
    const result = parsePlanRows(rows);
    assert.equal(result.errors.length, 0);
    assert.equal(result.exercises[0].setBlocks[0].reps, '5');
  });

  it('warns on bad numeric values but still imports row', () => {
    const rows = [
      headerRow(),
      ['1', 'Ei', '1', 'Squat', '', '1', 'Toistot', 'viisi', 'abc', 'Ei', 'xyz', '60', '', ''],
    ];
    const result = parsePlanRows(rows);
    assert.equal(result.errors.length, 0);
    assert.ok(result.warnings.length >= 2);
    assert.equal(result.exercises.length, 1);
  });
});

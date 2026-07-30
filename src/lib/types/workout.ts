import type React from 'react';

export type TargetType = 'reps' | 'meters' | 'seconds';

export interface SetBlock {
  id: string;
  reps: string;
  weight: string;
  restTime: string;
  targetType: TargetType;
  isBodyweight: boolean;
  targetRpe?: string;
  cycleWeek?: number;
  notes?: string;
}

export interface ExerciseData {
  id: string;
  name: string;
  category: string;
  setBlocks: SetBlock[];
  notes?: string;
}

export interface WorkoutTypeOption {
  id: string;
  label: string;
  icon?: React.ElementType; // To hold Lucide icon component
  color: string;
}

export interface ExerciseCategory {
  id: string;
  label: string;
  icon?: React.ElementType;
}

export type WeekViewMode = 'focused' | 'all';

export type AddWeekMode = 'copy' | 'empty';

export interface HistorySetPayload {
  weight: string;
  reps: string;
  targetRpe?: string;
  restTime?: string;
  isBodyweight?: boolean;
  targetType?: TargetType;
}

export interface ApplyExerciseFromHistoryPayload {
  name: string;
  sets: Array<HistorySetPayload>;
}

export interface ApplyWorkoutFromHistoryPayload {
  exercises: Array<{
    name: string;
    notes?: string;
    sets: Array<HistorySetPayload>;
  }>;
}

export interface ExerciseNameSuggestion {
  name: string;
  sessionCount: number;
  lastDate: string;
}

export interface ParseIssue {
  row: number;
  column?: string;
  message: string;
}

export interface ImportedProgram {
  exercises: ExerciseData[];
  cycleWeeks: number;
  programmedDeloads: number[];
  programName?: string;
  workoutType?: string;
  notes?: string;
}

export interface ProgramSnapshot {
  programName: string;
  workoutType: string;
  notes: string;
  cycleWeeks: number;
  deloadCycle: number;
  programmedDeloads: number[];
  exercises: ExerciseData[];
}

export interface ReplaceProgramPayload {
  exercises: ExerciseData[];
  cycleWeeks: number;
  programmedDeloads?: number[];
  programName?: string;
  workoutType?: string;
  notes?: string;
}

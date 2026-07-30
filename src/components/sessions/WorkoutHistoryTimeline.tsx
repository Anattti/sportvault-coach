'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { parseISO } from 'date-fns';
import {
  BatteryLow,
  Dumbbell,
  MessageSquareText,
  Plus,
  TrendingDown,
  TrendingUp,
  Trophy,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  buildBlankExercisePayloadFromHistory,
  buildExercisePayloadFromWorkoutHistorySession,
} from '@/lib/workouts/history-payload';
import { ApplyExerciseFromHistoryPayload, ApplyWorkoutFromHistoryPayload } from '@/lib/types/workout';
import { formatCycleWeekLabel } from '@/lib/sessions/format';
import { formatSessionDateTimeFi } from '@/lib/dates/fi';
import { primaryActiveClassName } from '@/config/navigation';
import RpeBadge from '@/components/sessions/RpeBadge';
import SessionNoteIcons from '@/components/sessions/SessionNoteIcons';
import { StatusChip } from '@/components/ui/status-chip';
import { MetricCell } from '@/components/ui/metric-cell';
import { WorkoutExerciseHistory, WorkoutExerciseSetRow, WorkoutHistoryData } from '@/types';
import { cn } from '@/lib/utils';

interface WorkoutHistoryTimelineProps {
  data: WorkoutHistoryData;
  clientId: string;
  variant?: 'full' | 'embedded';
  onSessionSelect?: (sessionId: string) => void;
  onCopySession?: (payload: ApplyWorkoutFromHistoryPayload) => void;
  buildSessionPayload?: (sessionId: string) => ApplyWorkoutFromHistoryPayload;
  onCopyExercise?: (payload: ApplyExerciseFromHistoryPayload) => void;
}

type ExerciseFilter = 'all' | 'program';

const filterOptions: Array<{ value: ExerciseFilter; label: string }> = [
  { value: 'all', label: 'Kaikki' },
  { value: 'program', label: 'Jakson liikkeet' },
];

function hasMultiWeekProgram(cycleWeeks: number | null): boolean {
  return cycleWeeks != null && cycleWeeks > 2;
}

function isFirstRowOfSession(rows: WorkoutExerciseSetRow[], index: number): boolean {
  if (index === 0) return true;
  return rows[index].sessionId !== rows[index - 1].sessionId;
}

function getSessionBlockIndex(rows: WorkoutExerciseSetRow[], index: number): number {
  let block = 0;
  for (let i = 1; i <= index; i++) {
    if (rows[i].sessionId !== rows[i - 1].sessionId) block++;
  }
  return block;
}

function buildSessionWeightChangePercent(
  rows: WorkoutExerciseSetRow[],
): Map<string, number | null> {
  const sessionOrder: string[] = [];
  const maxWeightBySession = new Map<string, number>();

  for (const row of rows) {
    if (!sessionOrder.includes(row.sessionId)) {
      sessionOrder.push(row.sessionId);
    }
    if (row.weightUsed == null) continue;
    const current = maxWeightBySession.get(row.sessionId) ?? 0;
    maxWeightBySession.set(row.sessionId, Math.max(current, row.weightUsed));
  }

  const changes = new Map<string, number | null>();
  for (let i = 1; i < sessionOrder.length; i++) {
    const sessionId = sessionOrder[i];
    const prevMax = maxWeightBySession.get(sessionOrder[i - 1]);
    const currMax = maxWeightBySession.get(sessionId);
    if (prevMax == null || currMax == null || prevMax <= 0) {
      changes.set(sessionId, null);
      continue;
    }
    changes.set(sessionId, Math.round(((currMax - prevMax) / prevMax) * 1000) / 10);
  }

  return changes;
}

function WeekBadge({
  row,
  isDeload,
}: {
  row: WorkoutExerciseSetRow;
  isDeload: boolean;
}) {
  const label = formatCycleWeekLabel(row.cycleWeek, row.cycleWeeks);
  if (!label) return <span className="text-muted-foreground/50">—</span>;

  return (
    <StatusChip
      variant={isDeload ? 'warning' : 'info'}
      size="sm"
      title={
        row.cycleWeekInferred && row.storedCycleWeek != null
          ? `Päätelty viikko (tallennettu ${formatCycleWeekLabel(row.storedCycleWeek, row.cycleWeeks) ?? row.storedCycleWeek})`
          : isDeload
            ? 'Deload-viikko'
            : undefined
      }
      icon={
        isDeload ? (
          <BatteryLow className="h-3 w-3 shrink-0" aria-hidden="true" />
        ) : undefined
      }
      className={row.cycleWeekInferred ? 'border-dashed' : undefined}
    >
      {label}
      {row.cycleWeekInferred && (
        <span className="text-[11px] opacity-70" aria-hidden="true">
          *
        </span>
      )}
    </StatusChip>
  );
}

function WeightChangeChip({ percent }: { percent: number | null }) {
  if (percent == null || percent === 0) return null;

  const isUp = percent > 0;
  const Icon = isUp ? TrendingUp : TrendingDown;

  return (
    <StatusChip
      variant={isUp ? 'positive' : 'warning'}
      size="sm"
      className="ml-1.5"
      icon={<Icon className="h-3 w-3" aria-hidden="true" />}
    >
      {isUp ? '+' : ''}
      {percent} %
    </StatusChip>
  );
}

function TableLegend({ showInferredNote }: { showInferredNote: boolean }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line-subtle bg-surface-1 px-4 py-2.5 text-[11px] text-muted-strong">
      <span className="inline-flex items-center gap-1.5">
        <span className="h-3 w-[3px] rounded-full bg-info/60" aria-hidden="true" />
        Uusi treeni
      </span>
      <span className="inline-flex items-center gap-1.5">
        <StatusChip variant="info" size="sm">
          2/4
        </StatusChip>
        Viikko
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Trophy className="h-3 w-3 text-positive" aria-hidden="true" />
        Ennätys e1RM
      </span>
      <span className="inline-flex items-center gap-1.5">
        <MessageSquareText className="h-3 w-3 text-info" aria-hidden="true" />
        Urheilijan muistiinpano
      </span>
      {showInferredNote && (
        <span>
          <span className="text-info">*</span> = viikko päätelty
        </span>
      )}
    </div>
  );
}

function SessionDateLink({
  sessionId,
  clientId,
  dateLabel,
  embedded,
  onSessionSelect,
}: {
  sessionId: string;
  clientId: string;
  dateLabel: string;
  embedded: boolean;
  onSessionSelect?: (sessionId: string) => void;
}) {
  if (embedded && onSessionSelect) {
    return (
      <button
        type="button"
        onClick={() => onSessionSelect(sessionId)}
        className="font-medium tabular-nums text-foreground transition-colors hover:text-primary hover:underline"
      >
        {dateLabel}
      </button>
    );
  }

  return (
    <Link
      href={`/clients/${clientId}/sessions/${sessionId}`}
      className="font-medium tabular-nums text-foreground transition-colors hover:text-primary hover:underline"
    >
      {dateLabel}
    </Link>
  );
}

function ExerciseHistoryTable({
  exercise,
  clientId,
  programmedDeloads,
  showInferredNote,
  sessionNotesById,
  embedded,
  onSessionSelect,
  onCopyExercise,
}: {
  exercise: WorkoutExerciseHistory;
  clientId: string;
  programmedDeloads: number[];
  showInferredNote: boolean;
  sessionNotesById: WorkoutHistoryData['sessionNotesById'];
  embedded: boolean;
  onSessionSelect?: (sessionId: string) => void;
  onCopyExercise?: (payload: ApplyExerciseFromHistoryPayload) => void;
}) {
  const sessionWeightChanges = useMemo(
    () => buildSessionWeightChangePercent(exercise.rows),
    [exercise.rows],
  );

  return (
    <section
      aria-labelledby={`exercise-${exercise.name}`}
      className={cn(
        'overflow-hidden',
        embedded ? 'rounded-xl ring-1 ring-line-subtle' : 'glass-panel rounded-2xl',
      )}
    >
      <div
        className={cn(
          'flex flex-col gap-2 border-b border-line-subtle sm:flex-row sm:items-center sm:justify-between',
          embedded ? 'px-3 py-2.5' : 'px-5 py-4',
        )}
      >
        <div className="flex min-w-0 items-center gap-3">
          <div
            className={cn(
              'flex shrink-0 items-center justify-center rounded-xl bg-info/10 ring-1 ring-info/20',
              embedded ? 'h-6 w-6' : 'h-8 w-8',
            )}
          >
            <Dumbbell className={cn('text-info', embedded ? 'h-3 w-3' : 'h-4 w-4')} />
          </div>
          <div className="min-w-0">
            <h3
              id={`exercise-${exercise.name}`}
              className={cn(
                'truncate font-semibold text-foreground',
                embedded ? 'text-sm' : 'text-base',
              )}
            >
              {exercise.name}
            </h3>
            <p className={cn('text-muted-foreground', embedded ? 'text-[11px]' : 'text-xs')}>
              {exercise.sessionCount}{' '}
              {exercise.sessionCount === 1 ? 'suoritus' : 'suoritusta'}
              {exercise.bestE1rm != null && (
                <span className="text-positive">
                  {' '}
                  · Ennätys {exercise.bestE1rm} kg
                </span>
              )}
            </p>
          </div>
        </div>
        {onCopyExercise && (
          <Button
            type="button"
            size="sm"
            title="Lisää blankkona"
            onClick={() => onCopyExercise(buildBlankExercisePayloadFromHistory(exercise))}
            className="h-7 shrink-0 bg-primary/15 px-2 text-primary hover:bg-primary/25"
          >
            <Plus className="mr-1 h-3.5 w-3.5" />
            Lisää
          </Button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className={cn('w-full', embedded ? 'min-w-[520px] text-xs' : 'min-w-[640px] text-sm')}>
          <thead>
            <tr
              className={cn(
                'sticky top-0 z-10 border-b border-line-subtle bg-elevated/95 text-left uppercase tracking-wider text-muted-strong backdrop-blur-md',
                embedded ? 'text-[11px]' : 'text-xs',
              )}
            >
              <th className={cn('font-medium', embedded ? 'px-2 py-2' : 'px-4 py-3')}>Viikko</th>
              <th className={cn('font-medium', embedded ? 'px-2 py-2' : 'px-3 py-3')}>Päivä</th>
              <th className={cn('font-medium', embedded ? 'px-2 py-2' : 'px-3 py-3')}>Sarja</th>
              <th className={cn('font-medium', embedded ? 'px-2 py-2' : 'px-3 py-3')}>Paino</th>
              <th className={cn('font-medium', embedded ? 'px-2 py-2' : 'px-3 py-3')}>Toistot</th>
              <th className={cn('font-medium', embedded ? 'px-2 py-2' : 'px-3 py-3')}>RPE</th>
              <th className={cn('hidden sm:table-cell font-medium', embedded ? 'px-2 py-2' : 'px-4 py-3')}>
                e1RM
              </th>
            </tr>
          </thead>
          <tbody>
            {exercise.rows.map((row, index) => {
              const isSessionStart = isFirstRowOfSession(exercise.rows, index);
              const sessionBlock = getSessionBlockIndex(exercise.rows, index);
              const isBestSet =
                row.e1rm != null && exercise.bestE1rm != null && row.e1rm === exercise.bestE1rm;
              const isDeload =
                row.cycleWeek != null && programmedDeloads.includes(row.cycleWeek);
              const weightChange = isSessionStart
                ? sessionWeightChanges.get(row.sessionId) ?? null
                : null;

              return (
                <tr
                  key={row.setId}
                  className={cn(
                    'border-b border-line-subtle transition-colors hover:bg-surface-2',
                    sessionBlock % 2 === 0 ? 'bg-zebra' : 'bg-transparent',
                    isBestSet && 'bg-positive/[0.06]',
                    isSessionStart && 'border-l-[3px] border-l-info/50',
                    !isSessionStart && 'border-l-[3px] border-l-transparent',
                  )}
                >
                  <td className={embedded ? 'px-2 py-2' : 'px-4 py-3'}>
                    {isSessionStart ? (
                      <WeekBadge row={row} isDeload={isDeload} />
                    ) : (
                      <span
                        className="ml-2 block h-4 w-px bg-line-subtle"
                        aria-hidden="true"
                      />
                    )}
                  </td>
                  <td className={embedded ? 'px-2 py-2' : 'px-3 py-3'}>
                    {isSessionStart ? (
                      <span className="inline-flex flex-wrap items-center gap-1">
                        <SessionDateLink
                          sessionId={row.sessionId}
                          clientId={clientId}
                          dateLabel={formatSessionDateTimeFi(parseISO(row.date))}
                          embedded={embedded}
                          onSessionSelect={onSessionSelect}
                        />
                        <SessionNoteIcons
                          className="ml-1.5"
                          {...(sessionNotesById[row.sessionId] ?? {})}
                        />
                        <WeightChangeChip percent={weightChange} />
                        {onCopyExercise && (
                          <Button
                            type="button"
                            size="sm"
                            title="Lisää ohjelmaan"
                            onClick={() => {
                              const payload = buildExercisePayloadFromWorkoutHistorySession(
                                exercise,
                                row.sessionId,
                              );
                              if (payload) onCopyExercise(payload);
                            }}
                            className="h-6 shrink-0 bg-primary/15 px-1.5 text-[11px] text-primary hover:bg-primary/25"
                          >
                            <Plus className="mr-0.5 h-3 w-3" />
                            Lisää
                          </Button>
                        )}
                      </span>
                    ) : (
                      <span
                        className="ml-1 block h-4 w-px bg-line-subtle"
                        aria-hidden="true"
                      />
                    )}
                  </td>
                  <td className={embedded ? 'px-2 py-2' : 'px-3 py-3'}>
                    <span
                      className={cn(
                        'inline-flex items-center justify-center rounded-md bg-surface-2 font-semibold tabular-nums text-muted-foreground ring-1 ring-line-subtle',
                        embedded ? 'h-5 w-5 text-[11px]' : 'h-6 w-6 text-xs',
                      )}
                    >
                      {row.displaySetIndex}
                    </span>
                  </td>
                  <td className={embedded ? 'px-2 py-2' : 'px-3 py-3'}>
                    {row.weightUsed != null ? (
                      <MetricCell
                        value={row.weightUsed}
                        unit="kg"
                        emphasis="primary"
                        className={embedded ? 'text-sm' : undefined}
                      />
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className={embedded ? 'px-2 py-2' : 'px-3 py-3'}>
                    {row.repsCompleted != null ? (
                      <MetricCell value={row.repsCompleted} emphasis="secondary" />
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className={embedded ? 'px-2 py-2' : 'px-3 py-3'}>
                    {row.rpe != null ? (
                      <RpeBadge rpe={row.rpe} size="sm" />
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className={cn('hidden sm:table-cell', embedded ? 'px-2 py-2' : 'px-4 py-3')}>
                    {row.e1rm != null ? (
                      <span className="inline-flex items-center gap-1">
                        {isBestSet && (
                          <Trophy className="h-3.5 w-3.5 shrink-0 text-positive" aria-label="Ennätys" />
                        )}
                        <MetricCell
                          value={row.e1rm}
                          unit="kg"
                          emphasis="derived"
                          highlight={isBestSet}
                        />
                      </span>
                    ) : (
                      '—'
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {!embedded && <TableLegend showInferredNote={showInferredNote} />}
    </section>
  );
}

export default function WorkoutHistoryTimeline({
  data,
  clientId,
  variant = 'full',
  onSessionSelect,
  onCopySession,
  buildSessionPayload,
  onCopyExercise,
}: WorkoutHistoryTimelineProps) {
  const embedded = variant === 'embedded';
  const { meta, exercises, sessionNotesById } = data;
  const showCycleFilter = hasMultiWeekProgram(meta.cycleWeeks);
  const [filter, setFilter] = useState<ExerciseFilter>(() =>
    showCycleFilter && exercises.some((exercise) => exercise.isProgramExercise)
      ? 'program'
      : 'all',
  );

  const activeFilter: ExerciseFilter = showCycleFilter ? filter : 'all';

  const filteredExercises = useMemo(() => {
    if (activeFilter === 'all') return exercises;
    return exercises.filter((exercise) => exercise.isProgramExercise);
  }, [exercises, activeFilter]);

  const programExerciseCount = useMemo(
    () => exercises.filter((exercise) => exercise.isProgramExercise).length,
    [exercises],
  );

  const sessionList = useMemo(() => {
    const seen = new Set<string>();
    const sessions: Array<{ sessionId: string; date: string }> = [];
    for (const exercise of exercises) {
      for (const row of exercise.rows) {
        if (seen.has(row.sessionId)) continue;
        seen.add(row.sessionId);
        sessions.push({ sessionId: row.sessionId, date: row.date });
      }
    }
    return sessions.sort(
      (a, b) => parseISO(b.date).getTime() - parseISO(a.date).getTime(),
    );
  }, [exercises]);

  if (meta.totalSessions === 0) {
    return (
      <div
        className={cn(
          'text-center text-muted-foreground',
          embedded ? 'px-2 py-4 text-xs' : 'glass-panel rounded-2xl p-12',
        )}
      >
        <p>Ei suorituksia tälle treenille.</p>
        {!embedded && (
          <Link
            href={`/clients/${clientId}/programs`}
            className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          >
            Siirry ohjelmiin
          </Link>
        )}
      </div>
    );
  }

  if (exercises.length === 0) {
    return (
      <div
        className={cn(
          'text-center text-muted-foreground',
          embedded ? 'px-2 py-4 text-xs' : 'glass-panel rounded-2xl p-12',
        )}
      >
        <p>Ei liiketietoja tälle treenille.</p>
      </div>
    );
  }

  return (
    <div className={embedded ? 'space-y-3' : 'space-y-6'}>
      {onCopySession && buildSessionPayload && sessionList.length > 0 && (
        <div className="space-y-1.5 rounded-xl bg-white/[0.02] p-2 ring-1 ring-white/8">
          <p className="px-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Lisää sessio ohjelmaan
          </p>
          <div className="max-h-36 space-y-1 overflow-y-auto">
            {sessionList.map((session) => (
              <div
                key={session.sessionId}
                className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 hover:bg-white/[0.04]"
              >
                <span className="truncate text-xs font-medium text-foreground">
                  {formatSessionDateTimeFi(parseISO(session.date))}
                </span>
                <Button
                  type="button"
                  size="sm"
                  title="Lisää ohjelmaan"
                  onClick={() => onCopySession(buildSessionPayload(session.sessionId))}
                  className="h-7 shrink-0 bg-primary/15 px-2 text-primary hover:bg-primary/25"
                >
                  <Plus className="mr-1 h-3.5 w-3.5" />
                  Lisää
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className={cn('px-1 text-muted-foreground', embedded ? 'text-xs' : 'text-sm')}>
          {filteredExercises.length}{' '}
          {filteredExercises.length === 1 ? 'liike' : 'liikettä'}
          {activeFilter === 'program' && ' ohjelmasta'}
        </p>
        {showCycleFilter && (
          <div className="flex flex-wrap gap-1.5 rounded-lg bg-white/5 p-1 ring-1 ring-white/8">
            {filterOptions.map((option) => {
              const isActive = filter === option.value;
              const isDisabled =
                option.value === 'program' && programExerciseCount === 0;

              return (
                <button
                  key={option.value}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => setFilter(option.value)}
                  className={cn(
                    'rounded-md px-3 py-1.5 text-xs font-semibold transition-all',
                    isActive
                      ? primaryActiveClassName
                      : 'text-muted-foreground hover:bg-white/5 hover:text-foreground',
                    isDisabled && 'cursor-not-allowed opacity-40',
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {filteredExercises.length === 0 ? (
        <div className="glass-panel rounded-2xl p-10 text-center text-muted-foreground">
          <p>Ei jakson liikkeitä valitulla suodattimella.</p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-3 text-sm font-medium text-primary hover:underline"
          >
            Näytä kaikki
          </button>
        </div>
      ) : (
        filteredExercises.map((exercise) => (
          <ExerciseHistoryTable
            key={exercise.name}
            exercise={exercise}
            clientId={clientId}
            programmedDeloads={meta.programmedDeloads}
            showInferredNote={showCycleFilter}
            sessionNotesById={sessionNotesById}
            embedded={embedded}
            onSessionSelect={onSessionSelect}
            onCopyExercise={onCopyExercise}
          />
        ))
      )}
    </div>
  );
}

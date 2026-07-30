'use client';

import Link from 'next/link';
import { parseISO } from 'date-fns';
import { CheckCircle2, Plus, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ExerciseSessionBlock } from '@/lib/sessions/exercise-history';
import { formatCycleWeekLabel } from '@/lib/sessions/format';
import { formatSessionDateTimeFi } from '@/lib/dates/fi';
import { ExerciseSessionHistoryData } from '@/lib/sessions/exercise-history';
import SessionNoteIcons from '@/components/sessions/SessionNoteIcons';
import SessionCycleBadge from '@/components/sessions/SessionCycleBadge';
import RpeBadge from '@/components/sessions/RpeBadge';
import { cn } from '@/lib/utils';

interface ExerciseSessionTimelineProps {
  data: ExerciseSessionHistoryData;
  clientId: string;
  embedded?: boolean;
  onCopySession?: (session: ExerciseSessionBlock) => void;
}

export default function ExerciseSessionTimeline({
  data,
  clientId,
  embedded = true,
  onCopySession,
}: ExerciseSessionTimelineProps) {
  if (data.sessions.length === 0) {
    return (
      <p className="px-1 text-xs text-muted-foreground">Ei suorituksia tälle liikkeelle.</p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="px-1">
        <p className="text-xs text-muted-foreground">
          {data.sessions.length}{' '}
          {data.sessions.length === 1 ? 'treeni' : 'treeniä'}
          {data.bestE1rm != null && (
            <span className="text-positive/80"> · Ennätys {data.bestE1rm} kg</span>
          )}
        </p>
      </div>

      {data.sessions.map((session) => {
        const cycleLabel = formatCycleWeekLabel(session.cycleWeek, session.cycleWeeks);
        const isBestSession =
          data.bestE1rm != null &&
          session.bestE1rm != null &&
          session.bestE1rm === data.bestE1rm;

        return (
          <section
            key={session.sessionId}
            className={cn(
              'overflow-hidden',
              embedded ? 'rounded-xl ring-1 ring-line-subtle' : 'glass-panel rounded-2xl',
            )}
          >
            <div className="border-b border-line-subtle bg-surface-1 px-3 py-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/clients/${clientId}/sessions/${session.sessionId}`}
                  className="text-sm font-semibold text-foreground transition-colors hover:text-primary hover:underline"
                >
                  {formatSessionDateTimeFi(parseISO(session.date))}
                </Link>
                {session.workoutName && (
                  <span className="truncate text-xs text-muted-foreground">
                    {session.workoutName}
                  </span>
                )}
                {cycleLabel && (
                  <SessionCycleBadge
                    cycleWeek={session.cycleWeek}
                    cycleWeeks={session.cycleWeeks}
                  />
                )}
                <SessionNoteIcons
                  hasAthleteNote={session.hasAthleteNote}
                  hasCoachNote={session.hasCoachNote}
                />
                {isBestSession && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-positive/10 px-1.5 py-0.5 text-[11px] font-semibold text-positive">
                    <Trophy className="h-3 w-3" />
                    Ennätys
                  </span>
                )}
              </div>
              {onCopySession && (
                <Button
                  type="button"
                  size="sm"
                  title="Lisää ohjelmaan"
                  onClick={() => onCopySession(session)}
                  className="h-7 shrink-0 bg-primary/15 px-2 text-primary hover:bg-primary/25"
                >
                  <Plus className="mr-1 h-3.5 w-3.5" />
                  Lisää
                </Button>
              )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] text-xs">
                <thead>
                  <tr className="border-b border-line-subtle text-left text-[11px] uppercase tracking-wider text-muted-strong">
                    <th className="px-3 py-2 font-medium">Sarja</th>
                    <th className="px-2 py-2 font-medium">Paino</th>
                    <th className="px-2 py-2 font-medium">Toistot</th>
                    <th className="px-2 py-2 font-medium">RPE</th>
                    <th className="px-3 py-2 font-medium">e1RM</th>
                  </tr>
                </thead>
                <tbody>
                  {session.sets.map((set, index) => {
                    const isBestSet =
                      set.e1rm != null && data.bestE1rm != null && set.e1rm === data.bestE1rm;

                    return (
                      <tr
                        key={`${session.sessionId}-${index}`}
                        className={cn(
                          'border-b border-line-subtle',
                          isBestSet && 'bg-positive/10',
                        )}
                      >
                        <td className="px-3 py-2">
                          <div className="flex items-center gap-1.5">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-surface-2 text-[11px] font-semibold tabular-nums ring-1 ring-line-subtle">
                              {set.displaySetIndex}
                            </span>
                            <CheckCircle2 className="h-3 w-3 text-positive/70" />
                          </div>
                        </td>
                        <td className="px-2 py-2 font-semibold tabular-nums">
                          {set.weightUsed != null ? `${set.weightUsed} kg` : '—'}
                        </td>
                        <td className="px-2 py-2 font-semibold tabular-nums">
                          {set.repsCompleted != null ? set.repsCompleted : '—'}
                        </td>
                        <td className="px-2 py-2">
                          {set.rpe != null ? <RpeBadge rpe={set.rpe} size="sm" /> : '—'}
                        </td>
                        <td
                          className={cn(
                            'px-3 py-2 tabular-nums',
                            isBestSet ? 'font-semibold text-positive' : 'text-muted-foreground',
                          )}
                        >
                          {set.e1rm != null ? `${set.e1rm} kg` : '—'}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        );
      })}
    </div>
  );
}

import { formatSessionDateTimeFi } from '@/lib/dates/fi';
import { Activity, Flame, Dumbbell } from 'lucide-react';
import SessionNoteIcons from '@/components/sessions/SessionNoteIcons';
import { SessionSummary } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getWorkoutTypeConfig } from '@/lib/workouts/types';
import SessionCycleBadge from '@/components/sessions/SessionCycleBadge';
import Link from 'next/link';

interface RecentActivityFeedProps {
  sessions: SessionSummary[];
  clientId: string;
}

export default function RecentActivityFeed({ sessions, clientId }: RecentActivityFeedProps) {
  if (sessions.length === 0) {
    return (
      <Card className="bg-card border-line">
        <CardContent className="flex flex-col items-center justify-center p-8 text-center text-muted-foreground">
          <Dumbbell className="h-8 w-8 mb-2 opacity-20" />
          <p>Ei aiempia treenejä</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card border-line">
      <CardHeader>
        <CardTitle className="text-lg text-muted-strong">Viimeisimmät treenit</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ul className="divide-y divide-line-subtle">
          {sessions.map((session) => (
            <li key={session.id}>
              <Link
                href={`/clients/${clientId}/sessions/${session.id}`}
                className="block hover:bg-surface-1 transition-colors p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center min-w-0 gap-3">
                    <div className="bg-surface-2 p-2 rounded-full shrink-0">
                      <Activity className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-foreground truncate">
                          {session.workoutName || 'Nimetön treeni'}
                        </p>
                        <SessionCycleBadge
                          cycleWeek={session.cycleWeek}
                          cycleWeeks={session.cycleWeeks}
                        />
                        <SessionNoteIcons
                          hasAthleteNote={session.hasAthleteNote}
                          hasCoachNote={session.hasCoachNote}
                        />
                      </div>
                      <p className="text-xs text-muted-foreground truncate flex items-center gap-1 flex-wrap">
                        <span>{formatSessionDateTimeFi(new Date(session.date))}</span>
                        <span>•</span>
                        <span>{Math.floor(session.duration / 60)} min</span>
                        {session.workoutType && (
                          <>
                            <span>•</span>
                            <span>{getWorkoutTypeConfig(session.workoutType).label}</span>
                          </>
                        )}
                        {session.feeling != null && (
                          <>
                            <span>•</span>
                            <span>Olo {session.feeling}/5</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end shrink-0 gap-1">
                    <div className="text-sm font-medium">
                      {session.totalVolume.toLocaleString('fi-FI')} kg
                    </div>
                    {session.rpeAverage != null && (
                      <div className="flex items-center text-xs text-muted-foreground bg-warning/10 px-1.5 rounded">
                        <Flame className="h-3 w-3 mr-1 text-warning" />
                        RPE {session.rpeAverage.toFixed(1)}
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

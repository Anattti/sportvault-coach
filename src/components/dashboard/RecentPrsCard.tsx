import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { fi } from 'date-fns/locale';
import { Medal, Trophy } from 'lucide-react';
import SessionNoteIcons from '@/components/sessions/SessionNoteIcons';
import { PersonalRecord } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusChip } from '@/components/ui/status-chip';

interface RecentPrsCardProps {
  records: PersonalRecord[];
}

export default function RecentPrsCard({ records }: RecentPrsCardProps) {
  if (records.length === 0) {
    return (
      <Card className="bg-card/50 border-line ring-1 ring-line-subtle h-full">
        <CardContent className="flex flex-col items-center justify-center p-10 text-center text-muted-foreground min-h-[280px]">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-2 ring-1 ring-line-subtle">
            <Medal className="h-6 w-6 opacity-40" />
          </div>
          <p className="font-medium text-foreground/80">Ei uusia ennätyksiä</p>
          <p className="mt-1 max-w-xs text-sm">
            Henkilökohtaiset e1RM-ennätykset näkyvät täällä viimeisen 2 viikon ajalta.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card/50 border-line ring-1 ring-line-subtle h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <CardTitle className="text-base font-semibold text-muted-strong">Henkilökohtaiset ennätykset</CardTitle>
          <StatusChip variant="positive">{records.length}</StatusChip>
        </div>
      </CardHeader>
      <CardContent className="p-0 flex-1">
        <ul className="divide-y divide-line-subtle">
          {records.map((record) => (
            <li key={`${record.sessionId}-${record.exerciseName}`}>
              <Link
                href={`/clients/${record.clientId}/sessions/${record.sessionId}`}
                className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-surface-1"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-positive/10 ring-1 ring-positive/20">
                  <Trophy className="h-4 w-4 text-positive" />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium text-foreground">
                      {record.clientNickname}
                    </p>
                    <SessionNoteIcons
                      hasAthleteNote={record.hasAthleteNote}
                      hasCoachNote={record.hasCoachNote}
                    />
                  </div>
                  <p className="mt-0.5 truncate text-xs text-muted-foreground">
                    {record.exerciseName}
                    {' · '}
                    e1RM {record.e1rm} kg
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className="text-xs font-semibold text-positive">
                    +{record.improvementPercent} %
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {formatDistanceToNow(new Date(record.date), { addSuffix: true, locale: fi })}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

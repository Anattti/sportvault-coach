import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { fi } from 'date-fns/locale';
import { CheckCircle2 } from 'lucide-react';
import { AttentionClient } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusChip } from '@/components/ui/status-chip';
import { ATTENTION_REASON_CONFIG } from '@/lib/attention-styles';
import { cn } from '@/lib/utils';

interface AttentionClientsListProps {
  clients: AttentionClient[];
}

function getAttentionHref(client: AttentionClient): string {
  if (client.reason === 'no_program') {
    return `/clients/${client.clientId}/programs`;
  }
  return `/clients/${client.clientId}`;
}

function getDetailText(client: AttentionClient): string {
  if (client.detail) return client.detail;

  switch (client.reason) {
    case 'inactive':
      return client.lastSessionDate
        ? `Viimeisin treeni ${formatDistanceToNow(new Date(client.lastSessionDate), { addSuffix: true, locale: fi })}`
        : 'Ei treenihistoriaa';
    case 'no_sessions':
      return 'Ei vielä yhtään kirjattua treeniä';
    case 'pending':
      return 'Kutsu lähetetty, odottaa liittymistä';
    case 'high_rpe':
      return 'Harkitse kuormituksen säätöä';
    case 'volume_spike':
      return 'Kuormitus noussut nopeasti';
    case 'no_program':
      return 'Lisää treeniohjelma asiakkaalle';
    case 'program_stuck':
      return 'Jakson viikko ei etene';
    default:
      return '';
  }
}

export default function AttentionClientsList({ clients }: AttentionClientsListProps) {
  if (clients.length === 0) {
    return (
      <Card className="bg-card/50 border-line ring-1 ring-line-subtle h-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-muted-strong">Huomiota vaativat</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center py-10 text-center min-h-[280px]">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-positive/10 ring-1 ring-positive/20">
            <CheckCircle2 className="h-6 w-6 text-positive" />
          </div>
          <p className="font-medium text-foreground/90">Kaikki kunnossa</p>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
            Ei passiivisia asiakkaita, korkeaa RPE:tä tai volyymipiikkejä.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card/50 border-line ring-1 ring-line-subtle h-full flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="flex items-center gap-2">
          <CardTitle className="text-base font-semibold text-muted-strong">Huomiota vaativat</CardTitle>
          <StatusChip variant="caution">{clients.length}</StatusChip>
        </div>
      </CardHeader>
      <CardContent className="p-0 flex-1">
        <ul className="divide-y divide-line-subtle">
          {clients.map((client) => {
            const config = ATTENTION_REASON_CONFIG[client.reason];
            const Icon = config.icon;

            return (
              <li key={`${client.clientId}-${client.reason}`}>
                <Link
                  href={getAttentionHref(client)}
                  className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-surface-1"
                >
                  <div
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ring-1',
                      config.textClass,
                      config.bgClass,
                      config.ringClass,
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {client.nickname}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground truncate">
                      {getDetailText(client)}
                    </p>
                  </div>

                  <StatusChip variant={config.variant} className="shrink-0">
                    {config.label}
                  </StatusChip>
                </Link>
              </li>
            );
          })}
        </ul>
      </CardContent>
    </Card>
  );
}

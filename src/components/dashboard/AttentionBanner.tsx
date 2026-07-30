import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { AttentionClient } from '@/types';
import { ATTENTION_REASON_CONFIG } from '@/lib/attention-styles';
import { cn } from '@/lib/utils';

interface AttentionBannerProps {
  clients: AttentionClient[];
}

function getAttentionHref(client: AttentionClient): string {
  if (client.reason === 'no_program') {
    return `/clients/${client.clientId}/programs`;
  }
  return `/clients/${client.clientId}`;
}

export default function AttentionBanner({ clients }: AttentionBannerProps) {
  if (clients.length === 0) return null;

  return (
    <div className="relative overflow-hidden rounded-xl border border-caution/20 bg-caution/[0.04] px-4 py-3 ring-1 ring-caution/10">
      <div className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full bg-caution/10 blur-2xl" />

      <div className="relative flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-caution/15 ring-1 ring-caution/25 mt-0.5">
          <AlertTriangle className="h-3.5 w-3.5 text-caution" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-foreground">
            {clients.length === 1
              ? '1 asiakas vaatii huomiota'
              : `${clients.length} asiakasta vaatii huomiota`}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1">
            {clients.map((client) => {
              const config = ATTENTION_REASON_CONFIG[client.reason];
              return (
                <Link
                  key={`${client.clientId}-${client.reason}`}
                  href={getAttentionHref(client)}
                  className="group inline-flex items-center gap-1.5 text-xs transition-colors hover:text-foreground"
                >
                  <span className={cn('inline-block h-1.5 w-1.5 rounded-full shrink-0', config.dotClass)} />
                  <span className="font-medium text-foreground/90 group-hover:text-primary transition-colors">
                    {client.nickname}
                  </span>
                  <span className={cn('text-[11px]', config.textClass)}>
                    {config.label.toLowerCase()}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

import { formatCycleWeekLabel } from '@/lib/sessions/format';
import { StatusChip } from '@/components/ui/status-chip';
import { cn } from '@/lib/utils';

interface SessionCycleBadgeProps {
  cycleWeek: number | null;
  cycleWeeks: number | null;
  className?: string;
}

export default function SessionCycleBadge({
  cycleWeek,
  cycleWeeks,
  className,
}: SessionCycleBadgeProps) {
  const label = formatCycleWeekLabel(cycleWeek, cycleWeeks);
  if (!label) return null;

  return (
    <StatusChip
      variant="info"
      size="sm"
      className={cn('shrink-0', className)}
      title={`Viikko ${label}`}
    >
      {label}
    </StatusChip>
  );
}

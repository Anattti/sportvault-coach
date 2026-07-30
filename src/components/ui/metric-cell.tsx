import * as React from 'react';
import { cn } from '@/lib/utils';

interface MetricCellProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Primary numeric value */
  value: React.ReactNode;
  /** Unit shown dimmer next to value (e.g. "kg") */
  unit?: string;
  /** Visual weight of the value */
  emphasis?: 'primary' | 'secondary' | 'derived';
  /** Highlight as a record / positive outcome */
  highlight?: boolean;
}

/**
 * Numeric hierarchy for tables:
 * - primary: weight (bold, full size)
 * - secondary: reps
 * - derived: e1RM (muted)
 */
export function MetricCell({
  value,
  unit,
  emphasis = 'primary',
  highlight = false,
  className,
  ...props
}: MetricCellProps) {
  return (
    <span
      className={cn(
        'inline-flex items-baseline gap-1 tabular-nums',
        emphasis === 'primary' && 'text-base font-bold text-foreground',
        emphasis === 'secondary' && 'text-sm font-semibold text-foreground/90',
        emphasis === 'derived' && 'text-sm text-muted-foreground',
        highlight && 'font-semibold text-positive',
        className,
      )}
      {...props}
    >
      <span>{value}</span>
      {unit != null && unit !== '' && (
        <span
          className={cn(
            'font-medium',
            emphasis === 'primary' ? 'text-sm text-muted-strong' : 'text-[11px] text-muted-foreground',
          )}
        >
          {unit}
        </span>
      )}
    </span>
  );
}

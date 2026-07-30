import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const statusChipVariants = cva(
  'inline-flex items-center gap-1 rounded-md border font-semibold tabular-nums whitespace-nowrap',
  {
    variants: {
      variant: {
        positive:
          'border-positive/30 bg-positive/10 text-positive',
        caution:
          'border-caution/30 bg-caution/10 text-caution',
        warning:
          'border-warning/30 bg-warning/10 text-warning',
        critical:
          'border-critical/30 bg-critical/10 text-critical',
        info:
          'border-info/25 bg-info/10 text-info',
        neutral:
          'border-line bg-surface-2 text-muted-foreground',
        brand:
          'border-primary/30 bg-primary/10 text-primary',
      },
      size: {
        sm: 'px-1.5 py-0.5 text-[11px]',
        md: 'px-2 py-0.5 text-xs',
      },
    },
    defaultVariants: {
      variant: 'neutral',
      size: 'sm',
    },
  },
);

export interface StatusChipProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statusChipVariants> {
  icon?: React.ReactNode;
}

export function StatusChip({
  className,
  variant,
  size,
  icon,
  children,
  ...props
}: StatusChipProps) {
  return (
    <span
      className={cn(statusChipVariants({ variant, size }), className)}
      {...props}
    >
      {icon}
      {children}
    </span>
  );
}

export { statusChipVariants };

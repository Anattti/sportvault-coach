import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  AlertTriangle,
  CalendarOff,
  ClipboardList,
  Flame,
  PauseCircle,
  TrendingUp,
} from 'lucide-react';
import type { AttentionClient } from '@/types';
import type { StatusChipProps } from '@/components/ui/status-chip';

/** Attention reasons — severity by color, category by icon. */
export type AttentionReason = AttentionClient['reason'];

export interface AttentionReasonConfig {
  label: string;
  variant: NonNullable<StatusChipProps['variant']>;
  icon: LucideIcon;
  textClass: string;
  bgClass: string;
  borderClass: string;
  ringClass: string;
  dotClass: string;
}

export const ATTENTION_REASON_CONFIG: Record<AttentionReason, AttentionReasonConfig> = {
  inactive: {
    label: 'Passiivinen',
    variant: 'caution',
    icon: PauseCircle,
    textClass: 'text-caution',
    bgClass: 'bg-caution/10',
    borderClass: 'border-caution/30',
    ringClass: 'ring-caution/20',
    dotClass: 'bg-caution',
  },
  no_sessions: {
    label: 'Ei treenejä',
    variant: 'warning',
    icon: CalendarOff,
    textClass: 'text-warning',
    bgClass: 'bg-warning/10',
    borderClass: 'border-warning/30',
    ringClass: 'ring-warning/20',
    dotClass: 'bg-warning',
  },
  pending: {
    label: 'Odottava',
    variant: 'neutral',
    icon: ClipboardList,
    textClass: 'text-muted-foreground',
    bgClass: 'bg-surface-2',
    borderClass: 'border-line',
    ringClass: 'ring-line',
    dotClass: 'bg-muted-foreground',
  },
  high_rpe: {
    label: 'Korkea RPE',
    variant: 'critical',
    icon: Flame,
    textClass: 'text-critical',
    bgClass: 'bg-critical/10',
    borderClass: 'border-critical/30',
    ringClass: 'ring-critical/20',
    dotClass: 'bg-critical',
  },
  volume_spike: {
    label: 'Volyymipiikki',
    variant: 'caution',
    icon: TrendingUp,
    textClass: 'text-caution',
    bgClass: 'bg-caution/10',
    borderClass: 'border-caution/30',
    ringClass: 'ring-caution/20',
    dotClass: 'bg-caution',
  },
  no_program: {
    label: 'Ei ohjelmaa',
    variant: 'info',
    icon: Activity,
    textClass: 'text-info',
    bgClass: 'bg-info/10',
    borderClass: 'border-info/30',
    ringClass: 'ring-info/20',
    dotClass: 'bg-info',
  },
  program_stuck: {
    label: 'Ohjelma jumissa',
    variant: 'critical',
    icon: AlertTriangle,
    textClass: 'text-critical',
    bgClass: 'bg-critical/10',
    borderClass: 'border-critical/30',
    ringClass: 'ring-critical/20',
    dotClass: 'bg-critical',
  },
};

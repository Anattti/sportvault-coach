/**
 * Yhteinen Recharts-teema — käyttää CSS-tokeneita kovakoodattujen hexien sijaan.
 */

import type { CSSProperties } from 'react';

export const chartColors = {
  primary: 'var(--primary)',
  positive: 'var(--positive)',
  caution: 'var(--caution)',
  warning: 'var(--warning)',
  critical: 'var(--critical)',
  info: 'var(--info)',
  foreground: 'var(--foreground)',
  muted: 'var(--muted-foreground)',
  grid: 'var(--line-subtle)',
  elevated: 'var(--elevated)',
  border: 'var(--border)',
} as const;

export const chartTooltipStyle: CSSProperties = {
  backgroundColor: 'var(--elevated)',
  border: '1px solid var(--border)',
  borderRadius: '0.75rem',
  fontSize: '12px',
  color: 'var(--foreground)',
};

export const chartGridProps = {
  stroke: 'var(--line-subtle)',
  strokeDasharray: '3 3',
  vertical: false,
} as const;

export const chartTickStyle = {
  fill: 'var(--muted-foreground)',
  fontSize: 11,
} as const;

export const chartAxisProps = {
  tick: chartTickStyle,
  tickLine: false,
  axisLine: false,
} as const;

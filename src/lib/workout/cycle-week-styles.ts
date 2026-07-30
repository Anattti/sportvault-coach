export interface CycleWeekStyle {
  border: string;
  text: string;
  accent: string;
  ring: string;
}

/** Info-intensiteettiportaat jakson viikoille (ei eri hue-arvoja). */
const WEEK_PALETTE: CycleWeekStyle[] = [
  {
    border: 'border-info/40',
    text: 'text-info',
    accent: 'bg-info',
    ring: 'ring-info/30',
  },
  {
    border: 'border-info/35',
    text: 'text-info/90',
    accent: 'bg-info/90',
    ring: 'ring-info/28',
  },
  {
    border: 'border-info/30',
    text: 'text-info/80',
    accent: 'bg-info/80',
    ring: 'ring-info/25',
  },
  {
    border: 'border-info/45',
    text: 'text-info',
    accent: 'bg-info',
    ring: 'ring-info/35',
  },
  {
    border: 'border-info/35',
    text: 'text-info/85',
    accent: 'bg-info/85',
    ring: 'ring-info/28',
  },
  {
    border: 'border-info/30',
    text: 'text-info/75',
    accent: 'bg-info/75',
    ring: 'ring-info/22',
  },
];

const DELOAD_STYLE: CycleWeekStyle = {
  border: 'border-warning/40',
  text: 'text-warning',
  accent: 'bg-warning',
  ring: 'ring-warning/30',
};

export function getCycleWeekStyle(week: number, isDeload: boolean): CycleWeekStyle {
  if (isDeload) return DELOAD_STYLE;
  return WEEK_PALETTE[(week - 1) % WEEK_PALETTE.length];
}

export function groupSetBlocksByWeek<T extends { cycleWeek?: number }>(
  setBlocks: T[],
  cycleWeeks: number,
): { week: number; blocks: T[] }[] {
  return Array.from({ length: cycleWeeks }, (_, i) => {
    const week = i + 1;
    return {
      week,
      blocks: setBlocks.filter((b) => (b.cycleWeek ?? 1) === week),
    };
  });
}

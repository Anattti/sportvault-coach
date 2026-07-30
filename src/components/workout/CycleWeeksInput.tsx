'use client';

import { useEffect, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MAX_CYCLE_WEEKS } from '@/lib/workouts/set-blocks';
import { cn } from '@/lib/utils';

interface Props {
  value: number;
  onChange: (weeks: number) => void;
  className?: string;
  /** Compact strip layout vs full sidebar layout */
  size?: 'sm' | 'md';
}

function clampWeeks(n: number): number {
  if (!Number.isFinite(n)) return 1;
  return Math.max(1, Math.min(MAX_CYCLE_WEEKS, Math.floor(n)));
}

export default function CycleWeeksInput({
  value,
  onChange,
  className,
  size = 'sm',
}: Props) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  const commit = (raw: string) => {
    const parsed = parseInt(raw, 10);
    const next = clampWeeks(Number.isNaN(parsed) ? value : parsed);
    setDraft(String(next));
    if (next !== value) onChange(next);
  };

  const step = (delta: number) => {
    const next = clampWeeks(value + delta);
    setDraft(String(next));
    if (next !== value) onChange(next);
  };

  const height = size === 'sm' ? 'h-9' : 'h-10';

  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-xl border border-white/10 bg-black/20 p-0.5',
        className,
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={() => step(-1)}
        disabled={value <= 1}
        className="text-muted-foreground hover:text-foreground"
        aria-label="Vähennä viikkoja"
      >
        <Minus className="h-3.5 w-3.5" />
      </Button>
      <Input
        type="number"
        min={1}
        max={MAX_CYCLE_WEEKS}
        inputMode="numeric"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => commit(draft)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.currentTarget.blur();
          }
        }}
        className={cn(
          height,
          'w-14 border-0 bg-transparent px-1 text-center text-sm font-semibold tabular-nums focus-visible:ring-0 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none',
        )}
        aria-label="Viikkojen määrä"
      />
      <span className="pr-0.5 text-xs text-muted-foreground">vko</span>
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={() => step(1)}
        disabled={value >= MAX_CYCLE_WEEKS}
        className="text-muted-foreground hover:text-foreground"
        aria-label="Lisää viikkoja"
      >
        <Plus className="h-3.5 w-3.5" />
      </Button>
    </div>
  );
}

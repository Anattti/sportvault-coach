'use client';

import { useEffect, useRef, useState } from 'react';
import {
  BatteryLow,
  CheckCircle2,
  Copy,
  Layers,
  LayoutList,
  Pin,
  PinOff,
  Plus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AddWeekMode, WeekViewMode } from '@/lib/types/workout';
import CopyWeekDialog from '@/components/workout/CopyWeekDialog';

const WEEK_NAV_PINNED_KEY = 'sportvault-coach-week-nav-pinned';

function readWeekNavPinnedPreference(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(WEEK_NAV_PINNED_KEY) === 'true';
  } catch {
    return false;
  }
}

function persistWeekNavPinned(pinned: boolean) {
  try {
    localStorage.setItem(WEEK_NAV_PINNED_KEY, String(pinned));
  } catch {
    // ignore
  }
}

interface Props {
  cycleWeeks: number;
  activeCycleWeek: number;
  setActiveCycleWeek: (week: number) => void;
  programmedDeloads: number[];
  setProgrammedDeloads: (val: number[]) => void;
  deloadCycle: number;
  weekViewMode: WeekViewMode;
  setWeekViewMode: (mode: WeekViewMode) => void;
  syncSetsAcrossWeeks: boolean;
  setSyncSetsAcrossWeeks: (val: boolean) => void;
  completedWeekCounts?: Record<number, number>;
  onCopyWeek: (fromWeek: number, toWeek: number) => void;
  onAddWeek: (mode: AddWeekMode) => void;
}

export default function WeekNavigator({
  cycleWeeks,
  activeCycleWeek,
  setActiveCycleWeek,
  programmedDeloads,
  setProgrammedDeloads,
  deloadCycle,
  weekViewMode,
  setWeekViewMode,
  syncSetsAcrossWeeks,
  setSyncSetsAcrossWeeks,
  completedWeekCounts,
  onCopyWeek,
  onAddWeek,
}: Props) {
  const [pinned, setPinned] = useState(false);
  const [copyPreviousWeek, setCopyPreviousWeek] = useState(false);
  const activeWeekRef = useRef<HTMLButtonElement>(null);
  const showFullControls = cycleWeeks > 1;

  useEffect(() => {
    setPinned(readWeekNavPinnedPreference());
  }, []);

  useEffect(() => {
    activeWeekRef.current?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    });
  }, [activeCycleWeek, cycleWeeks]);

  const toggleDeload = (week: number) => {
    if (programmedDeloads.includes(week)) {
      setProgrammedDeloads(programmedDeloads.filter((w) => w !== week));
    } else {
      setProgrammedDeloads([...programmedDeloads, week].sort((a, b) => a - b));
    }
  };

  const activeWeekIsDeload = programmedDeloads.includes(activeCycleWeek);

  const weekPills = (
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {Array.from({ length: cycleWeeks }).map((_, i) => {
        const week = i + 1;
        const isActive = activeCycleWeek === week;
        const isDeload = programmedDeloads.includes(week);
        const completedCount = completedWeekCounts?.[week] ?? 0;

        return (
          <div key={week} className="group relative shrink-0">
            <button
              type="button"
              ref={isActive ? activeWeekRef : undefined}
              onClick={() => setActiveCycleWeek(week)}
              className={cn(
                'flex min-h-[44px] items-center gap-1.5 rounded-full border px-4 py-2 transition-all',
                isActive
                  ? 'border-primary bg-primary font-bold text-black'
                  : 'border-line bg-elevated text-muted-foreground hover:bg-surface-3',
              )}
            >
              {isDeload && (
                <BatteryLow
                  size={14}
                  className={isActive ? 'text-black' : 'text-warning'}
                />
              )}
              <span className="text-sm font-bold">Vko {week}</span>
              {completedCount > 0 && (
                <span
                  className={cn(
                    'inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wide',
                    isActive
                      ? 'bg-black/15 text-black'
                      : 'bg-positive/15 text-positive',
                  )}
                >
                  <CheckCircle2 size={10} />
                  Tehty{completedCount > 1 ? ` ${completedCount}` : ''}
                </span>
              )}
            </button>
            {showFullControls && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  toggleDeload(week);
                }}
                title={
                  isDeload ? 'Poista kevennysmerkintä' : 'Merkitse kevennysviikoksi'
                }
                className={cn(
                  'absolute -right-1 -top-1 flex items-center justify-center rounded-full border transition-colors',
                  'h-7 w-7 max-lg:opacity-100 lg:h-5 lg:w-5',
                  isDeload
                    ? 'border-warning/50 bg-warning/20 text-warning opacity-100'
                    : 'border-white/10 bg-black/80 text-muted-foreground lg:opacity-0 lg:group-hover:opacity-100',
                )}
                aria-label={
                  isDeload
                    ? `Poista viikon ${week} kevennysmerkintä`
                    : `Merkitse viikko ${week} kevennysviikoksi`
                }
              >
                <BatteryLow size={12} />
              </button>
            )}
          </div>
        );
      })}

      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => onAddWeek(copyPreviousWeek ? 'copy' : 'empty')}
          className="flex min-h-[44px] items-center gap-1.5 rounded-full border border-dashed border-primary/40 bg-primary/5 px-4 py-2 text-primary transition-all hover:bg-primary/10"
          aria-label={
            copyPreviousWeek
              ? `Lisää viikko (kopioi viikko ${cycleWeeks})`
              : 'Lisää viikko (tyhjä)'
          }
        >
          <Plus size={16} />
          <span className="text-sm font-bold">Lisää viikko</span>
        </button>
        <button
          type="button"
          onClick={() => setCopyPreviousWeek((current) => !current)}
          aria-pressed={copyPreviousWeek}
          title={
            copyPreviousWeek
              ? 'Kopiointi päällä: uusi viikko kopioidaan edellisestä'
              : 'Kopiointi pois: uusi viikko lisätään tyhjänä'
          }
          aria-label="Kopioi edellinen viikko uuteen"
          className={cn(
            'flex min-h-[44px] items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-all',
            copyPreviousWeek
              ? 'border-primary/40 bg-primary/15 text-primary'
              : 'border-white/10 bg-white/[0.03] text-muted-foreground hover:text-foreground',
          )}
        >
          <Copy className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Kopioi edellinen</span>
        </button>
      </div>
    </div>
  );

  if (!showFullControls) {
    return (
      <div className="z-0 space-y-3 rounded-2xl border border-white/10 bg-background/95 p-3 backdrop-blur-sm md:p-4">
        {weekPills}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'z-0 space-y-3 rounded-2xl border border-white/10 bg-background/95 p-3 backdrop-blur-sm md:p-4',
        pinned && 'lg:sticky lg:-top-6 lg:z-10 xl:-top-8',
      )}
    >
      {weekPills}

      <button
        type="button"
        onClick={() => toggleDeload(activeCycleWeek)}
        className={cn(
          'flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-colors lg:hidden',
          activeWeekIsDeload
            ? 'border-warning/30 bg-warning/10 text-warning'
            : 'border-white/10 bg-white/[0.03] text-muted-foreground',
        )}
      >
        <BatteryLow size={16} />
        {activeWeekIsDeload
          ? `Poista viikon ${activeCycleWeek} kevennysmerkintä`
          : `Merkitse viikko ${activeCycleWeek} kevennysviikoksi`}
      </button>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex rounded-lg bg-white/5 p-0.5 ring-1 ring-white/8">
          <button
            type="button"
            onClick={() => setWeekViewMode('focused')}
            title="Näytä vain valittu viikko"
            className={cn(
              'flex min-h-[36px] items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-all',
              weekViewMode === 'focused'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <LayoutList className="h-3.5 w-3.5" />
            Fokus
          </button>
          <button
            type="button"
            onClick={() => setWeekViewMode('all')}
            title="Näytä kaikki viikot liikkeittäin"
            className={cn(
              'flex min-h-[36px] items-center gap-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-all',
              weekViewMode === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            <Layers className="h-3.5 w-3.5" />
            Kaikki
          </button>
        </div>

        <CopyWeekDialog
          cycleWeeks={cycleWeeks}
          activeCycleWeek={activeCycleWeek}
          onCopy={onCopyWeek}
          trigger={
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="min-h-[36px] border-white/10 bg-white/[0.03] text-muted-foreground hover:text-foreground"
            >
              <Copy className="mr-1.5 h-3.5 w-3.5" />
              Kopioi viikko
            </Button>
          }
        />

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() =>
            setPinned((current) => {
              const next = !current;
              persistWeekNavPinned(next);
              return next;
            })
          }
          className={cn(
            'ml-auto hidden min-h-[36px] min-w-[36px] border-white/10 bg-white/[0.03] text-muted-foreground hover:text-foreground lg:inline-flex',
            pinned && 'border-primary/30 bg-primary/10 text-primary',
          )}
          title={pinned ? 'Irrota viikko-palkki' : 'Kiinnitä viikko-palkki'}
          aria-pressed={pinned}
        >
          {pinned ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
        </Button>
      </div>

      <div className="flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          {deloadCycle > 0
            ? `Automaattinen kevennys: joka ${deloadCycle}. viikko`
            : 'Ei automaattista kevennysjaksoa'}
          {programmedDeloads.length > 0 && (
            <span className="ml-1 text-warning/80">
              · Merkitty: vko {programmedDeloads.join(', ')}
            </span>
          )}
        </p>
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={syncSetsAcrossWeeks}
            onChange={(e) => setSyncSetsAcrossWeeks(e.target.checked)}
            className="h-4 w-4 shrink-0 rounded border-white/20 bg-black/40 text-primary focus:ring-primary"
          />
          <span>Synkronoi sarjat kaikkiin viikkoihin</span>
        </label>
      </div>
    </div>
  );
}

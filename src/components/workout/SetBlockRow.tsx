'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { SetBlock } from '@/lib/types/workout';
import { X, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import StepperNumberInput from '@/components/workout/StepperNumberInput';

interface Props {
  block: SetBlock;
  index: number;
  updateBlock: <K extends keyof SetBlock>(id: string, field: K, value: SetBlock[K]) => void;
  removeBlock: (id: string) => void;
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
      {children}
    </span>
  );
}

export default function SetBlockRow({ block, index, updateBlock, removeBlock }: Props) {
  const hasNotes = Boolean(block.notes?.trim());
  const [notesVisible, setNotesVisible] = useState(hasNotes);

  const tabBase = index * 10;
  const targetUnit =
    block.targetType === 'seconds' ? 's' : block.targetType === 'meters' ? 'm' : 'x';

  const notesField = notesVisible && (
    <Textarea
      value={block.notes || ''}
      onChange={(e) => updateBlock(block.id, 'notes', e.target.value)}
      placeholder={`Sarjan ${index + 1} erikoisohjeet...`}
      className="min-h-[60px] resize-none rounded-xl border border-white/10 bg-white/[0.06] text-xs focus-visible:ring-primary"
    />
  );

  const actionButtons = (
    <div className="flex items-center gap-1">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setNotesVisible(!notesVisible)}
        title={hasNotes ? 'Muistiinpanot täytetty' : 'Lisää sarjamuistiinpanot'}
        className={cn(
          'relative min-h-[44px] min-w-[44px] rounded-full transition-colors md:min-h-0 md:min-w-0 md:h-8 md:w-8',
          notesVisible || hasNotes
            ? 'bg-primary/20 text-primary'
            : 'text-muted-foreground hover:bg-primary/10 hover:text-primary',
        )}
      >
        <MessageSquare className="h-4 w-4" />
        {hasNotes && !notesVisible && (
          <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-primary" />
        )}
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => removeBlock(block.id)}
        className="min-h-[44px] min-w-[44px] rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive md:min-h-0 md:min-w-0 md:h-8 md:w-8"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );

  return (
    <div className="w-full">
      {/* Mobile: card layout */}
      <div className="rounded-xl border border-line bg-surface-1 p-3 md:hidden">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-bold text-white/60">Sarja {index + 1}</span>
          {actionButtons}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <FieldLabel>Paino ({block.isBodyweight ? 'BW' : 'kg'})</FieldLabel>
            <StepperNumberInput
              variant="mobile"
              value={block.weight}
              onValueChange={(v) => updateBlock(block.id, 'weight', v)}
              step={2.5}
              min={0}
              disabled={block.isBodyweight}
              tabIndex={tabBase + 1}
              placeholder="-"
            />
          </div>
          <div>
            <FieldLabel>Tavoite ({targetUnit})</FieldLabel>
            <StepperNumberInput
              variant="mobile"
              value={block.reps}
              onValueChange={(v) => updateBlock(block.id, 'reps', v)}
              step={1}
              min={0}
              isInteger
              tabIndex={tabBase + 2}
              placeholder="-"
            />
          </div>
          <div>
            <FieldLabel>Tauko (s)</FieldLabel>
            <StepperNumberInput
              variant="mobile"
              value={block.restTime}
              onValueChange={(v) => updateBlock(block.id, 'restTime', v)}
              step={15}
              min={0}
              isInteger
              defaultStart={60}
              tabIndex={tabBase + 3}
              placeholder="60"
            />
          </div>
          <div>
            <FieldLabel>RPE</FieldLabel>
            <StepperNumberInput
              variant="mobile"
              value={block.targetRpe || ''}
              onValueChange={(v) => updateBlock(block.id, 'targetRpe', v)}
              step={0.5}
              min={1}
              max={10}
              tabIndex={tabBase + 4}
              placeholder="-"
            />
          </div>
        </div>
        {notesVisible && <div className="mt-3">{notesField}</div>}
      </div>

      {/* Desktop: table row */}
      <div className="hidden flex-col gap-1 md:flex">
        <div className="group flex w-full items-center gap-2">
          <div className="w-8 text-center text-sm font-bold text-white/60">{index + 1}</div>

          <div className="grid flex-1 grid-cols-4 gap-2">
            <StepperNumberInput
              variant="desktop"
              className="min-w-[80px]"
              value={block.weight}
              onValueChange={(v) => updateBlock(block.id, 'weight', v)}
              step={2.5}
              min={0}
              unit={block.isBodyweight ? 'BW' : 'kg'}
              disabled={block.isBodyweight}
              tabIndex={tabBase + 1}
              placeholder="-"
            />

            <StepperNumberInput
              variant="desktop"
              className="min-w-[70px]"
              value={block.reps}
              onValueChange={(v) => updateBlock(block.id, 'reps', v)}
              step={1}
              min={0}
              isInteger
              unit={targetUnit}
              tabIndex={tabBase + 2}
              placeholder="-"
            />

            <StepperNumberInput
              variant="desktop"
              className="min-w-[60px]"
              value={block.restTime}
              onValueChange={(v) => updateBlock(block.id, 'restTime', v)}
              step={15}
              min={0}
              isInteger
              unit="s"
              defaultStart={60}
              tabIndex={tabBase + 3}
              placeholder="60"
            />

            <StepperNumberInput
              variant="desktop"
              className="min-w-[60px]"
              value={block.targetRpe || ''}
              onValueChange={(v) => updateBlock(block.id, 'targetRpe', v)}
              step={0.5}
              min={1}
              max={10}
              unit="RPE"
              tabIndex={tabBase + 4}
              placeholder="-"
            />
          </div>

          <div className="flex w-16 items-center justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
            {actionButtons}
          </div>
        </div>

        {notesVisible && <div className="pl-10 pr-2 pb-1">{notesField}</div>}
      </div>
    </div>
  );
}

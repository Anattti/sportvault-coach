'use client';

import { ChevronDown, ChevronUp, Minus, Plus } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface StepperNumberInputProps {
  value: string;
  onValueChange: (value: string) => void;
  step: number;
  min?: number;
  max?: number;
  isInteger?: boolean;
  unit?: string;
  disabled?: boolean;
  tabIndex?: number;
  placeholder?: string;
  defaultStart?: number;
  variant: 'desktop' | 'mobile';
  className?: string;
}

function getDecimalPlaces(step: number): number {
  const fraction = step.toString().split('.')[1];
  return fraction ? fraction.length : 0;
}

function roundToStep(value: number, step: number, isInteger: boolean): number {
  if (isInteger) return Math.round(value);
  const decimals = getDecimalPlaces(step);
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function formatValue(value: number, step: number, isInteger: boolean): string {
  if (isInteger) return String(Math.round(value));
  const rounded = roundToStep(value, step, false);
  const decimals = getDecimalPlaces(step);
  if (decimals === 0) return String(rounded);
  return rounded.toFixed(decimals).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
}

function parseNumericValue(raw: string): number | null {
  const trimmed = raw.replace(',', '.').trim();
  if (!trimmed) return null;
  const num = parseFloat(trimmed);
  return Number.isFinite(num) ? num : null;
}

export function sanitizeNumericInput(value: string, isInteger: boolean): string {
  let sanitized = value.replace(',', '.');

  if (isInteger) {
    return sanitized.replace(/[^0-9]/g, '');
  }

  sanitized = sanitized.replace(/[^0-9.]/g, '');
  const parts = sanitized.split('.');
  if (parts.length > 2) {
    sanitized = parts[0] + '.' + parts.slice(1).join('');
  }
  return sanitized;
}

const desktopInputClassName =
  'h-10 rounded-lg border border-white/10 bg-white/[0.06] pr-7 text-center font-bold transition-colors hover:border-white/20 focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary';

const mobileInputClassName =
  'h-11 flex-1 rounded-none border-y border-white/10 bg-white/[0.06] text-center font-bold transition-colors hover:border-white/20 focus-visible:border-primary focus-visible:ring-1 focus-visible:ring-primary';

const stepperButtonClassName =
  'flex items-center justify-center text-white/50 transition-colors hover:bg-white/10 hover:text-white disabled:pointer-events-none disabled:opacity-30';

export default function StepperNumberInput({
  value,
  onValueChange,
  step,
  min = 0,
  max,
  isInteger = false,
  unit,
  disabled = false,
  tabIndex,
  placeholder,
  defaultStart,
  variant,
  className,
}: StepperNumberInputProps) {
  const adjust = (direction: 1 | -1) => {
    if (disabled) return;

    const current = parseNumericValue(value);
    let next: number;

    if (current === null) {
      if (direction > 0) {
        next = defaultStart ?? step;
      } else {
        next = defaultStart ?? min;
      }
    } else {
      next = current + direction * step;
    }

    next = roundToStep(next, step, isInteger);
    next = Math.max(min, next);
    if (max !== undefined) next = Math.min(max, next);

    onValueChange(formatValue(next, step, isInteger));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      adjust(1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      adjust(-1);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onValueChange(sanitizeNumericInput(e.target.value, isInteger));
  };

  const inputMode = isInteger ? 'numeric' : 'decimal';

  if (variant === 'mobile') {
    return (
      <div className={cn('flex items-stretch', className)}>
        <button
          type="button"
          tabIndex={-1}
          disabled={disabled}
          onClick={() => adjust(-1)}
          aria-label="Vähennä"
          className={cn(
            stepperButtonClassName,
            'h-11 w-11 shrink-0 rounded-l-lg border border-white/10 bg-white/[0.06]',
          )}
        >
          <Minus className="h-4 w-4" />
        </button>
        <Input
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          inputMode={inputMode}
          placeholder={placeholder}
          disabled={disabled}
          tabIndex={tabIndex}
          className={cn(mobileInputClassName, disabled && 'opacity-50')}
        />
        <button
          type="button"
          tabIndex={-1}
          disabled={disabled}
          onClick={() => adjust(1)}
          aria-label="Lisää"
          className={cn(
            stepperButtonClassName,
            'h-11 w-11 shrink-0 rounded-r-lg border border-white/10 bg-white/[0.06]',
          )}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    );
  }

  return (
    <div className={cn('group/field relative', className)}>
      <Input
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        inputMode={inputMode}
        placeholder={placeholder}
        disabled={disabled}
        tabIndex={tabIndex}
        className={cn(desktopInputClassName, disabled && 'opacity-50')}
      />
      {unit && (
        <span
          className={cn(
            'pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold uppercase text-white/40 transition-opacity',
            !disabled &&
              'group-hover/field:opacity-0 group-focus-within/field:opacity-0',
          )}
        >
          {unit}
        </span>
      )}
      {!disabled && (
        <div
          className={cn(
            'absolute right-0.5 top-1/2 flex -translate-y-1/2 flex-col opacity-0 transition-opacity',
            'group-hover/field:opacity-100 group-focus-within/field:opacity-100',
          )}
        >
          <button
            type="button"
            tabIndex={-1}
            onClick={() => adjust(1)}
            aria-label="Lisää"
            className={cn(stepperButtonClassName, 'h-4 w-5 rounded-sm')}
          >
            <ChevronUp className="h-3 w-3" />
          </button>
          <button
            type="button"
            tabIndex={-1}
            onClick={() => adjust(-1)}
            aria-label="Vähennä"
            className={cn(stepperButtonClassName, 'h-4 w-5 rounded-sm')}
          >
            <ChevronDown className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  );
}

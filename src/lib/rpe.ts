/**
 * RPE-värit yhdenmukaisina Sportvault-mobilen kanssa.
 * Käyttää semanttisia tokeneita (positive / caution / warning / critical).
 * Neonvihreä (--primary) on varattu vain brändille ja interaktiolle.
 */

export interface RpeColorStyles {
  color: string;
  backgroundColor: string;
  rir: string;
}

export function formatRpe(rpe: number): string {
  return Number.isInteger(rpe) ? String(rpe) : rpe.toFixed(1);
}

/** Session summary -tyylinen 4-portainen värikoodaus (suoritetun treenin näkymä). */
export function getRpeColor(rpe: number | null): string {
  if (!rpe) return 'var(--muted-foreground)';
  if (rpe >= 9) return 'var(--critical)';
  if (rpe >= 8) return 'var(--warning)';
  if (rpe >= 7) return 'var(--caution)';
  return 'var(--positive)';
}

export function getRpeBg(rpe: number | null): string {
  if (!rpe) return 'var(--surface-2)';
  if (rpe >= 9) return 'color-mix(in srgb, var(--critical) 12%, transparent)';
  if (rpe >= 8) return 'color-mix(in srgb, var(--warning) 12%, transparent)';
  if (rpe >= 7) return 'color-mix(in srgb, var(--caution) 12%, transparent)';
  return 'color-mix(in srgb, var(--positive) 12%, transparent)';
}

/** Tarkka 0.5-portainen paletti (RPE-slider / treenin suunnittelu). */
export function getRpeInfo(val: number): RpeColorStyles {
  const snapped = Math.round(val * 2) / 2;

  if (snapped <= 4) {
    return {
      color: 'var(--positive)',
      backgroundColor: 'color-mix(in srgb, var(--positive) 10%, transparent)',
      rir: '',
    };
  }
  if (snapped <= 6.5) {
    return {
      color: 'var(--positive)',
      backgroundColor: 'color-mix(in srgb, var(--positive) 14%, transparent)',
      rir: '4+ RIR',
    };
  }
  if (snapped === 7) {
    return {
      color: 'var(--caution)',
      backgroundColor: 'color-mix(in srgb, var(--caution) 12%, transparent)',
      rir: '3 RIR',
    };
  }
  if (snapped === 7.5) {
    return {
      color: 'var(--caution)',
      backgroundColor: 'color-mix(in srgb, var(--caution) 16%, transparent)',
      rir: '2.5 RIR',
    };
  }
  if (snapped === 8) {
    return {
      color: 'var(--warning)',
      backgroundColor: 'color-mix(in srgb, var(--warning) 12%, transparent)',
      rir: '2 RIR',
    };
  }
  if (snapped === 8.5) {
    return {
      color: 'var(--warning)',
      backgroundColor: 'color-mix(in srgb, var(--warning) 18%, transparent)',
      rir: '1.5 RIR',
    };
  }
  if (snapped === 9) {
    return {
      color: 'var(--critical)',
      backgroundColor: 'color-mix(in srgb, var(--critical) 12%, transparent)',
      rir: '1 RIR',
    };
  }
  if (snapped === 9.5) {
    return {
      color: 'var(--critical)',
      backgroundColor: 'color-mix(in srgb, var(--critical) 18%, transparent)',
      rir: '0.5 RIR',
    };
  }
  return {
    color: 'var(--critical)',
    backgroundColor: 'color-mix(in srgb, var(--critical) 22%, transparent)',
    rir: '0 RIR',
  };
}

/** Badge-tyyli — session summary -värit + RIR-kuvaus slider-paletista. */
export function getRpeStyles(rpe: number): {
  color: string;
  backgroundColor: string;
  rir: string;
} {
  return {
    color: getRpeColor(rpe),
    backgroundColor: getRpeBg(rpe),
    rir: getRpeInfo(rpe).rir,
  };
}

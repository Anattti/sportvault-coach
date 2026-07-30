'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { ParseIssue, ReplaceProgramPayload } from '@/lib/types/workout';
import { AlertTriangle, FileSpreadsheet } from 'lucide-react';

export interface ImportPreviewData {
  fileName: string;
  exercises: ReplaceProgramPayload['exercises'];
  cycleWeeks: number;
  programmedDeloads: number[];
  errors: ParseIssue[];
  warnings: ParseIssue[];
}

interface Props {
  open: boolean;
  data: ImportPreviewData | null;
  onOpenChange: (open: boolean) => void;
  onConfirm: (payload: ReplaceProgramPayload) => void;
}

export default function ImportPreviewDialog({
  open,
  data,
  onOpenChange,
  onConfirm,
}: Props) {
  const hasErrors = (data?.errors.length ?? 0) > 0;
  const setCount =
    data?.exercises.reduce((sum, ex) => sum + ex.setBlocks.length, 0) ?? 0;
  const exerciseCount = data?.exercises.length ?? 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg" showCloseButton>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-primary" />
            Tuo treeniohjelma
          </DialogTitle>
          <DialogDescription>
            {data?.fileName
              ? `Tiedosto: ${data.fileName}`
              : 'Tarkista tuonnin yhteenveto ennen korvaamista.'}
          </DialogDescription>
        </DialogHeader>

        {data && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-black/20 p-3 text-center">
              <div>
                <div className="text-lg font-bold tabular-nums">{exerciseCount}</div>
                <div className="text-xs text-muted-foreground">Liikettä</div>
              </div>
              <div>
                <div className="text-lg font-bold tabular-nums">{data.cycleWeeks}</div>
                <div className="text-xs text-muted-foreground">Viikkoa</div>
              </div>
              <div>
                <div className="text-lg font-bold tabular-nums">{setCount}</div>
                <div className="text-xs text-muted-foreground">Sarjariviä</div>
              </div>
            </div>

            {data.programmedDeloads.length > 0 && (
              <p className="text-sm text-muted-foreground">
                Kevennysviikot:{' '}
                <span className="text-foreground">
                  {data.programmedDeloads.join(', ')}
                </span>
              </p>
            )}

            {hasErrors && (
              <div className="max-h-40 overflow-y-auto rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                <p className="mb-1 font-medium">Virheet (korjaus estetään)</p>
                <ul className="list-inside list-disc space-y-0.5">
                  {data.errors.map((issue, index) => (
                    <li key={`err-${index}`}>
                      {issue.row > 0 ? `Rivi ${issue.row}: ` : ''}
                      {issue.column ? `${issue.column} – ` : ''}
                      {issue.message}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {!hasErrors && data.warnings.length > 0 && (
              <div className="max-h-40 overflow-y-auto rounded-xl border border-caution/30 bg-caution/10 px-3 py-2 text-sm text-caution">
                <p className="mb-1 flex items-center gap-1.5 font-medium">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Varoitukset
                </p>
                <ul className="list-inside list-disc space-y-0.5 text-foreground/80">
                  {data.warnings.slice(0, 20).map((issue, index) => (
                    <li key={`warn-${index}`}>
                      {issue.row > 0 ? `Rivi ${issue.row}: ` : ''}
                      {issue.column ? `${issue.column} – ` : ''}
                      {issue.message}
                    </li>
                  ))}
                  {data.warnings.length > 20 && (
                    <li>…ja {data.warnings.length - 20} muuta</li>
                  )}
                </ul>
              </div>
            )}

            {!hasErrors && (
              <p className="text-xs text-muted-foreground">
                Korvaus luo liikkeille uudet tunnisteet. Tallentamattomat muutokset
                menetetään, ja liikekohtainen historialinkitys voi katketa.
              </p>
            )}
          </div>
        )}

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Peruuta
          </Button>
          <Button
            disabled={hasErrors || !data || exerciseCount === 0}
            onClick={() => {
              if (!data || hasErrors) return;
              onConfirm({
                exercises: data.exercises,
                cycleWeeks: data.cycleWeeks,
                programmedDeloads: data.programmedDeloads,
              });
              onOpenChange(false);
            }}
          >
            Korvaa ohjelma
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Download, FileSpreadsheet, Loader2, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import ImportPreviewDialog, {
  type ImportPreviewData,
} from '@/components/workout/ImportPreviewDialog';
import { useToast } from '@/components/ui/toast';
import type {
  ProgramSnapshot,
  ReplaceProgramPayload,
} from '@/lib/types/workout';
import { cn } from '@/lib/utils';

interface Props {
  getSnapshot: () => ProgramSnapshot | null;
  onReplace: (payload: ReplaceProgramPayload) => void;
  workoutId?: string;
  clientId?: string;
  clientName?: string;
  autoOpenImport?: boolean;
  onAutoOpenHandled?: () => void;
  className?: string;
  compact?: boolean;
}

export default function ProgramExcelMenu({
  getSnapshot,
  onReplace,
  workoutId,
  clientId,
  clientName,
  autoOpenImport = false,
  onAutoOpenHandled,
  className,
  compact = false,
}: Props) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [preview, setPreview] = useState<ImportPreviewData | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const busy = exporting || importing;

  const handleExport = useCallback(async () => {
    const snapshot = getSnapshot();
    if (!snapshot) {
      toast('Ohjelman tilaa ei saatu', 'error');
      return;
    }

    try {
      setExporting(true);
      const response = await fetch('/api/programs/excel/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          workoutId,
          clientId,
          clientName,
          meta: {
            programName: snapshot.programName,
            workoutType: snapshot.workoutType,
            notes: snapshot.notes,
            cycleWeeks: snapshot.cycleWeeks,
            deloadCycle: snapshot.deloadCycle,
            programmedDeloads: snapshot.programmedDeloads,
          },
          exercises: snapshot.exercises,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        throw new Error(payload?.error || 'Vienti epäonnistui');
      }

      const blob = await response.blob();
      const disposition = response.headers.get('Content-Disposition') ?? '';
      const utfMatch = disposition.match(/filename\*=UTF-8''([^;]+)/i);
      const plainMatch = disposition.match(/filename="([^"]+)"/i);
      const filename = utfMatch
        ? decodeURIComponent(utfMatch[1])
        : plainMatch?.[1] || 'treeniohjelma.xlsx';

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      toast('Excel-tiedosto ladattu', 'success');
    } catch (error) {
      console.error(error);
      toast(error instanceof Error ? error.message : 'Vienti epäonnistui', 'error');
    } finally {
      setExporting(false);
    }
  }, [getSnapshot, workoutId, clientId, clientName, toast]);

  const handleFile = useCallback(
    async (file: File | undefined) => {
      if (!file) return;

      try {
        setImporting(true);
        const formData = new FormData();
        formData.append('file', file);

        const response = await fetch('/api/programs/excel/import', {
          method: 'POST',
          body: formData,
        });

        const payload = await response.json().catch(() => null);
        if (!response.ok) {
          throw new Error(payload?.error || 'Tuonti epäonnistui');
        }

        setPreview({
          fileName: payload.fileName || file.name,
          exercises: payload.exercises ?? [],
          cycleWeeks: payload.cycleWeeks ?? 1,
          programmedDeloads: payload.programmedDeloads ?? [],
          errors: payload.errors ?? [],
          warnings: payload.warnings ?? [],
        });
        setPreviewOpen(true);
      } catch (error) {
        console.error(error);
        toast(error instanceof Error ? error.message : 'Tuonti epäonnistui', 'error');
      } finally {
        setImporting(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    },
    [toast],
  );

  const openFilePicker = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  useEffect(() => {
    if (!autoOpenImport) return;
    openFilePicker();
    onAutoOpenHandled?.();
  }, [autoOpenImport, openFilePicker, onAutoOpenHandled]);

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx,.xlsm,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,text/csv"
        className="hidden"
        onChange={(event) => void handleFile(event.target.files?.[0])}
      />

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              type="button"
              variant="outline"
              size={compact ? 'icon' : 'sm'}
              disabled={busy}
              className={cn(
                'border-white/10 bg-white/[0.03] text-muted-foreground hover:text-foreground',
                className,
              )}
              title="Excel"
            />
          }
        >
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <FileSpreadsheet className="h-4 w-4 text-primary" />
          )}
          {!compact && <span className="ml-1.5 hidden sm:inline">Excel</span>}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="min-w-48">
          <DropdownMenuItem
            disabled={busy}
            onClick={() => void handleExport()}
          >
            <Download className="h-4 w-4" />
            Lataa Excel (.xlsx)
          </DropdownMenuItem>
          <DropdownMenuItem disabled={busy} onClick={openFilePicker}>
            <Upload className="h-4 w-4" />
            Tuo Excelistä…
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ImportPreviewDialog
        open={previewOpen}
        data={preview}
        onOpenChange={setPreviewOpen}
        onConfirm={onReplace}
      />
    </>
  );
}

import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { readSheetRows } from '@/lib/excel/read-sheet';
import { parsePlanRows } from '@/lib/excel/parse-plan';

export const runtime = 'nodejs';

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Ei kirjautunut' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file');

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Tiedosto puuttuu' }, { status: 400 });
    }

    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: 'Tiedosto on liian suuri (max 8 Mt)' },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const rows = await readSheetRows(buffer, file.name || 'upload.xlsx');
    const parsed = parsePlanRows(rows);

    return NextResponse.json({
      exercises: parsed.exercises,
      cycleWeeks: parsed.cycleWeeks,
      programmedDeloads: parsed.programmedDeloads,
      errors: parsed.errors,
      warnings: parsed.warnings,
      fileName: file.name,
    });
  } catch (error) {
    console.error('Excel import failed:', error);
    return NextResponse.json(
      {
        error: 'Tuonti epäonnistui',
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 },
    );
  }
}

import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { fetchWorkoutHistory } from '@/lib/sessions/workout-history';
import {
  buildProgramWorkbook,
  sanitizeFilename,
  type WorkbookMeta,
} from '@/lib/excel/build-workbook';
import type { ExerciseData } from '@/lib/types/workout';

export const runtime = 'nodejs';

interface ExportBody {
  workoutId?: string;
  clientId?: string;
  clientName?: string;
  meta: {
    programName: string;
    workoutType: string;
    notes: string;
    cycleWeeks: number;
    deloadCycle: number;
    programmedDeloads: number[];
  };
  exercises: ExerciseData[];
}

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: 'Ei kirjautunut' }, { status: 401 });
    }

    const body = (await request.json()) as ExportBody;
    if (!body?.meta || !Array.isArray(body.exercises)) {
      return NextResponse.json({ error: 'Puuttuva data' }, { status: 400 });
    }

    let clientName = body.clientName;
    let clientWeight: number | null = null;

    if (body.clientId) {
      const { data: profile } = await supabase
        .from('user_profiles')
        .select('nickname, weight')
        .eq('id', body.clientId)
        .maybeSingle();

      if (profile?.nickname) {
        clientName = profile.nickname;
      } else if (!clientName) {
        clientName = body.clientName;
      }
      if (profile?.weight != null && Number.isFinite(Number(profile.weight))) {
        clientWeight = Number(profile.weight);
      }
    }

    const meta: WorkbookMeta = {
      programName: body.meta.programName ?? '',
      workoutType: body.meta.workoutType ?? '',
      notes: body.meta.notes ?? '',
      cycleWeeks: body.meta.cycleWeeks ?? 1,
      deloadCycle: body.meta.deloadCycle ?? 0,
      programmedDeloads: body.meta.programmedDeloads ?? [],
      clientName,
      clientWeight,
      exportedAt: new Date().toISOString(),
    };

    let history = null;
    if (body.workoutId && body.clientId) {
      history = await fetchWorkoutHistory(
        supabase,
        user.id,
        body.clientId,
        body.workoutId,
      );
    }

    const buffer = await buildProgramWorkbook({
      meta,
      exercises: body.exercises,
      history,
    });

    const filename = `${sanitizeFilename(meta.programName || 'treeniohjelma')}.xlsx`;

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        'Content-Type':
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${filename}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('Excel export failed:', error);
    return NextResponse.json(
      { error: 'Vienti epäonnistui' },
      { status: 500 },
    );
  }
}

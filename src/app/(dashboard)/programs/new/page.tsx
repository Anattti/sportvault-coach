import { createServerSupabaseClient } from '@/lib/supabase/server';
import { getServerUser } from '@/lib/supabase/auth';
import WorkoutPlanner from '@/components/workout/WorkoutPlanner';
import { fetchCoachClientOptions } from '@/lib/coach/clients';

export default async function NewProgramPage({
  searchParams,
}: {
  searchParams: Promise<{ import?: string }>;
}) {
  const user = await getServerUser();
  if (!user) return null;

  const { import: importFlag } = await searchParams;
  const supabase = await createServerSupabaseClient();
  const clients = await fetchCoachClientOptions(supabase, user.id);

  return (
    <WorkoutPlanner
      mode="template"
      coachId={user.id}
      clients={clients}
      returnPath="/programs"
      title="Luo uusi treeni"
      autoOpenImport={importFlag === '1'}
    />
  );
}

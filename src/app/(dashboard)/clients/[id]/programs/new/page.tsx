import { createServerSupabaseClient } from '@/lib/supabase/server';
import WorkoutPlanner from '@/components/workout/WorkoutPlanner';
import { fetchClientSessionSummaries } from '@/lib/sessions/queries';

export default async function NewClientProgramPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ import?: string }>;
}) {
  const { id: clientId } = await params;
  const { import: importFlag } = await searchParams;
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const sessionSummaries = await fetchClientSessionSummaries(supabase, clientId, user.id);

  return (
    <WorkoutPlanner
      mode="client"
      targetUserId={clientId}
      coachId={user.id}
      clientId={clientId}
      sessionSummaries={sessionSummaries}
      returnPath={`/clients/${clientId}/programs`}
      title="Luo treeni asiakkaalle"
      autoOpenImport={importFlag === '1'}
    />
  );
}

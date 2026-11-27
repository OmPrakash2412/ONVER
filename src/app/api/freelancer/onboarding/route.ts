import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(req: Request) {
  const supabase = createServerSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Authentication service is not configured.' },
      { status: 503 }
    );
  }

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user || !user.email_confirmed_at) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const institution = typeof body?.institution === 'string' ? body.institution.trim() : '';
    const course = typeof body?.course === 'string' ? body.course.trim() : '';
    const skills = Array.isArray(body?.skills) ? body.skills.slice(0, 10) : [];

    if (!institution || !course || skills.length === 0) {
      return NextResponse.json(
        { error: 'Institution, course, and at least one skill are required.' },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from('profiles')
      .update({ onboarding_completed: true })
      .eq('id', user.id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      redirectTo: '/freelancer/dashboard',
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}

import { createClient } from '@/lib/supabase/server';

export async function getDashboardStats(userId: string) {
  const supabase = await createClient();

  // Profile
  const { data: profile } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', userId)
    .single();

  // All lessons
  const { data: allLessons } = await supabase
    .from('lessons')
    .select('*, learning_levels(title, slug, color)');

  // Lesson progress
  const { data: progress } = await supabase
    .from('lesson_progress')
    .select('*')
    .eq('user_id', userId)
    .eq('completed', true);

  const completedLessonIds = new Set(progress?.map((p) => p.lesson_id) || []);
  const lessonsCompleted = completedLessonIds.size;
  const totalLessons = allLessons?.length || 0;

  // Quizzes
  const { data: quizAttempts } = await supabase
    .from('quiz_attempts')
    .select('*')
    .eq('user_id', userId);

  const quizzesPassed = quizAttempts?.filter((a) => a.passed).length || 0;
  const totalQuizzes = (await supabase.from('quizzes').select('id')).data?.length || 0;
  const averageScore = quizAttempts?.length
    ? Math.round(
        quizAttempts.reduce((sum, a) => sum + a.score, 0) / quizAttempts.length
      )
    : 0;

  // Next lesson
  let nextLesson = null;
  if (allLessons) {
    const incomplete = allLessons.find(
      (l) => !completedLessonIds.has(l.id)
    );
    if (incomplete) {
      nextLesson = {
        levelTitle: incomplete.learning_levels?.title || '',
        levelSlug: incomplete.learning_levels?.slug || '',
        lesson: {
          id: incomplete.id,
          title: incomplete.title,
          slug: incomplete.slug,
          estimated_minutes: incomplete.estimated_minutes,
        },
      };
    }
  }

  // Recent lessons
  const recentLessons =
    allLessons
      ?.filter((l) => completedLessonIds.has(l.id))
      .slice(-5)
      .map((l) => ({
        ...l,
        levelTitle: l.learning_levels?.title || '',
        levelSlug: l.learning_levels?.slug || '',
      })) || [];

  // Badges
  const { data: userBadges } = await supabase
    .from('user_badges')
    .select('*, badge:badges(*)')
    .eq('user_id', userId);

  // Calculate level progress
  const levels = (await supabase.from('learning_levels').select('*').order('order_index')).data || [];
  let levelProgress = 0;
  if (levels.length > 0 && totalLessons > 0) {
    levelProgress = Math.round((lessonsCompleted / totalLessons) * 100);
  }

  return {
    profile: profile || {
      id: userId,
      full_name: '',
      level: 'beginner',
      global_score: 0,
      global_progress: 0,
      streak_days: 0,
      last_active: new Date().toISOString(),
      created_at: new Date().toISOString(),
    },
    lessonsCompleted,
    totalLessons,
    quizzesPassed,
    totalQuizzes,
    averageScore,
    nextLesson,
    recentLessons,
    streakDays: profile?.streak_days || 0,
    levelProgress,
    badges: userBadges?.map((ub) => ub.badge) || [],
  };
}

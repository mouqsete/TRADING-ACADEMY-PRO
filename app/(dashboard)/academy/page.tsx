import { createClient } from '@/lib/supabase/server';
import { Roadmap } from '@/components/academy/roadmap';
import type { LearningLevel, Lesson, LessonProgress } from '@/types';

export default async function AcademyPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: levels } = await supabase
    .from('learning_levels')
    .select('*')
    .order('order_index');

  const { data: lessons } = await supabase
    .from('lessons')
    .select('*')
    .order('order_index');

  const { data: progress } = user
    ? await supabase.from('lesson_progress').select('*').eq('user_id', user.id)
    : { data: [] };

  let profileData: { level?: string } | null = null;
  if (user) {
    const { data } = await supabase.from('user_profiles').select('level').eq('id', user.id).single();
    profileData = data as { level?: string } | null;
  }

  const levelsData = (levels || []) as LearningLevel[];
  const lessonsData = (lessons || []) as Lesson[];
  const progressData = (progress || []) as LessonProgress[];

  const completedLessonIds = new Set(
    progressData.filter((p) => p.completed).map((p) => p.lesson_id)
  );

  const userProgress = {
    currentLevel: profileData?.level || levelsData[0]?.title || '',
    completedLessons: Array.from(completedLessonIds),
    totalLessons: lessonsData.length,
  };

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Ton parcours d&apos;apprentissage
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Progresse étape par étape, à ton rythme
        </p>
      </div>

      {levelsData.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-12">
          <p className="text-sm text-muted-foreground">
            Le parcours est en cours de préparation. Reviens bientôt !
          </p>
        </div>
      ) : (
        <Roadmap
          levels={levelsData}
          lessons={lessonsData}
          userProgress={userProgress}
        />
      )}
    </div>
  );
}

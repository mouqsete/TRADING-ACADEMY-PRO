import { createClient } from '@/lib/supabase/server';
import type { Lesson, LessonProgress } from '@/types';

export async function getLessonsByLevel(levelId: string): Promise<Lesson[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('lessons')
    .select('*')
    .eq('level_id', levelId)
    .order('order_index', { ascending: true });
  return (data as Lesson[]) || [];
}

export async function getLessonBySlug(slug: string) {
  const supabase = await createClient();
  const { data: lesson } = await supabase
    .from('lessons')
    .select('*, learning_levels(*)')
    .eq('slug', slug)
    .single();
  
  if (!lesson) return null;
  
  const level = (lesson as Record<string, unknown>).learning_levels as Record<string, string> | null;
  
  // Get associated quiz
  const { data: quiz } = await supabase
    .from('quizzes')
    .select('id')
    .eq('lesson_id', lesson.id)
    .single();
  
  return {
    ...lesson,
    levelSlug: level?.slug || '',
    levelTitle: level?.title || '',
    levelColor: level?.color || '',
    quizId: quiz?.id || null,
  };
}

export async function getNextLesson(lessonId: string): Promise<{ slug: string; title: string } | undefined> {
  const supabase = await createClient();
  const { data: current } = await supabase
    .from('lessons')
    .select('level_id, order_index')
    .eq('id', lessonId)
    .single();
  if (!current) return undefined;
  
  const { data } = await supabase
    .from('lessons')
    .select('slug, title')
    .eq('level_id', current.level_id)
    .gt('order_index', current.order_index)
    .order('order_index', { ascending: true })
    .limit(1)
    .single();
  return data ? { slug: data.slug as string, title: data.title as string } : undefined;
}

export async function getPrevLesson(lessonId: string): Promise<{ slug: string; title: string } | undefined> {
  const supabase = await createClient();
  const { data: current } = await supabase
    .from('lessons')
    .select('level_id, order_index')
    .eq('id', lessonId)
    .single();
  if (!current) return undefined;
  
  const { data } = await supabase
    .from('lessons')
    .select('slug, title')
    .eq('level_id', current.level_id)
    .lt('order_index', current.order_index)
    .order('order_index', { ascending: false })
    .limit(1)
    .single();
  return data ? { slug: data.slug as string, title: data.title as string } : undefined;
}

export async function markLessonComplete(userId: string, lessonId: string, score = 100) {
  const supabase = await createClient();
  const { error } = await supabase.from('lesson_progress').upsert(
    {
      user_id: userId,
      lesson_id: lessonId,
      completed: true,
      completed_at: new Date().toISOString(),
      score,
    },
    { onConflict: 'user_id,lesson_id' }
  );
  if (error) throw error;
}

export async function getUserLessonProgress(userId: string): Promise<LessonProgress[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('lesson_progress')
    .select('*')
    .eq('user_id', userId);
  return (data as LessonProgress[]) || [];
}

export async function isLessonCompleted(userId: string, lessonId: string): Promise<boolean> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('lesson_progress')
    .select('completed')
    .eq('user_id', userId)
    .eq('lesson_id', lessonId)
    .single();
  return data?.completed || false;
}

export async function getLessonNavigation(slug: string): Promise<{ prevLesson?: { slug: string; title: string }; nextLesson?: { slug: string; title: string } }> {
  const supabase = await createClient();
  const { data: lesson } = await supabase
    .from('lessons')
    .select('id')
    .eq('slug', slug)
    .single();
  
  if (!lesson) return {};
  
  const [prev, next] = await Promise.all([
    getPrevLesson(lesson.id),
    getNextLesson(lesson.id),
  ]);
  
  const result: { prevLesson?: { slug: string; title: string }; nextLesson?: { slug: string; title: string } } = {};
  if (prev) result.prevLesson = prev;
  if (next) result.nextLesson = next;
  return result;
}

import { createClient } from '@/lib/supabase/server';
import type { LearningLevel } from '@/types';

export async function getLevels(): Promise<LearningLevel[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('learning_levels')
    .select('*')
    .order('order_index', { ascending: true });
  if (error) throw error;
  return (data as LearningLevel[]) || [];
}

export async function getLevelBySlug(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('learning_levels')
    .select('*, lessons(*)')
    .eq('slug', slug)
    .single();
  if (error) throw error;
  return data;
}

export async function getLevelProgress(userId: string, levelId: string) {
  const supabase = await createClient();
  const { data: lessons } = await supabase
    .from('lessons')
    .select('id')
    .eq('level_id', levelId);
  
  if (!lessons || lessons.length === 0) return { completed: 0, total: 0 };
  
  const lessonIds = lessons.map((l) => l.id);
  const { data: progress } = await supabase
    .from('lesson_progress')
    .select('*')
    .eq('user_id', userId)
    .in('lesson_id', lessonIds)
    .eq('completed', true);
  
  return {
    completed: progress?.length || 0,
    total: lessons.length,
  };
}

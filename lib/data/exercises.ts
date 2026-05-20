import { createClient } from '@/lib/supabase/server';
import type { Exercise, ExerciseAttempt } from '@/types';

export async function getExercises(): Promise<Exercise[]> {
  const supabase = await createClient();
  const { data } = await supabase.from('exercises').select('*').order('created_at');
  return (data as Exercise[]) || [];
}

export async function getExercisesByLevel(levelId: string): Promise<Exercise[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('exercises')
    .select('*')
    .eq('level_id', levelId);
  return (data as Exercise[]) || [];
}

export async function getExercisesByLesson(lessonId: string): Promise<Exercise[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('exercises')
    .select('*')
    .eq('lesson_id', lessonId);
  return (data as Exercise[]) || [];
}

export async function getExerciseById(id: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from('exercises')
    .select('*')
    .eq('id', id)
    .single();
  return data;
}

export async function submitExerciseAttempt(
  userId: string,
  exerciseId: string,
  correct: boolean,
  userAnswer: unknown
) {
  const supabase = await createClient();
  const { error } = await supabase.from('exercise_attempts').insert({
    user_id: userId,
    exercise_id: exerciseId,
    correct,
    user_answer: userAnswer,
  });
  if (error) throw error;
}

export async function getUserExerciseAttempts(userId: string): Promise<ExerciseAttempt[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('exercise_attempts')
    .select('*')
    .eq('user_id', userId);
  return (data as ExerciseAttempt[]) || [];
}

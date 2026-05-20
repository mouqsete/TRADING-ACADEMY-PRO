import { createClient } from '@/lib/supabase/server';
import type { QuizAttempt } from '@/types';

export async function getQuizByLesson(lessonId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from('quizzes')
    .select('*, quiz_questions(*)')
    .eq('lesson_id', lessonId)
    .single();
  return data;
}

export async function getQuizByLevel(levelId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from('quizzes')
    .select('*, quiz_questions(*)')
    .eq('level_id', levelId)
    .single();
  return data;
}

export async function getQuizById(quizId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from('quizzes')
    .select('*, quiz_questions(*)')
    .eq('id', quizId)
    .single();
  return data;
}

export async function getAllQuizzes() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('quizzes')
    .select('*, quiz_questions(count)');
  return data || [];
}

export async function submitQuizAttempt(
  userId: string,
  quizId: string,
  score: number,
  passed: boolean,
  answers: number[]
) {
  const supabase = await createClient();
  const { error } = await supabase.from('quiz_attempts').insert({
    user_id: userId,
    quiz_id: quizId,
    score,
    passed,
    answers,
  });
  if (error) throw error;
}

export async function getUserQuizAttempts(userId: string): Promise<QuizAttempt[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from('quiz_attempts')
    .select('*')
    .eq('user_id', userId);
  return (data as QuizAttempt[]) || [];
}

export async function getBestQuizAttempt(userId: string, quizId: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from('quiz_attempts')
    .select('*')
    .eq('user_id', userId)
    .eq('quiz_id', quizId)
    .order('score', { ascending: false })
    .limit(1)
    .single();
  return data;
}

export async function getQuizWithQuestions(quizId: string) {
  const supabase = await createClient();
  const { data: quiz } = await supabase
    .from('quizzes')
    .select('*, quiz_questions(*)')
    .eq('id', quizId)
    .single();
  
  if (!quiz) return null;

  interface SupabaseQuestion {
    id: string
    question: string
    options: unknown
    correct_answer: number
    explanation: string
    order_index: number
  }

  interface SupabaseQuiz {
    id: string
    title: string
    description: string | null
    passing_score: number
    lesson_id: string | null
    quiz_questions: SupabaseQuestion[]
  }

  const q = quiz as unknown as SupabaseQuiz;
  const questions = (q.quiz_questions || [])
    .sort((a, b) => a.order_index - b.order_index);

  // Get lesson info if linked
  let lessonSlug = '';
  if (q.lesson_id) {
    const { data: lesson } = await supabase
      .from('lessons')
      .select('slug')
      .eq('id', q.lesson_id)
      .single();
    lessonSlug = lesson?.slug || '';
  }

  return {
    id: q.id,
    title: q.title,
    description: q.description,
    passing_score: q.passing_score,
    lessonId: q.lesson_id,
    lessonSlug,
    questions: questions.map((ques) => ({
      id: ques.id,
      question: ques.question,
      options: Array.isArray(ques.options) ? ques.options as string[] : [],
      correct_answer: ques.correct_answer,
      explanation: ques.explanation,
    })),
  };
}

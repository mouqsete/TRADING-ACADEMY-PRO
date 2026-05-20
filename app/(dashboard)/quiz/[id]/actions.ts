"use server"

import { createClient } from "@/lib/supabase/server"

export async function submitQuizAttempt(
  quizId: string,
  answers: number[],
  score: number
) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  const { data: quiz } = await supabase
    .from("quizzes")
    .select("passing_score")
    .eq("id", quizId)
    .single()
  const passed = score >= (quiz?.passing_score || 70)

  await supabase.from("quiz_attempts").insert({
    user_id: user.id,
    quiz_id: quizId,
    score,
    passed,
    answers,
  })

  return { passed }
}

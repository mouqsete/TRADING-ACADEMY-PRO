import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  BrainCircuit,
  ArrowRight,
  CheckCircle,
  XCircle,
  HelpCircle,
} from "lucide-react"
import type { QuizAttempt, LearningLevel } from "@/types"

interface QuizWithCount {
  id: string
  lesson_id: string | null
  level_id: string | null
  title: string
  description: string | null
  passing_score: number
  quiz_questions: { count: number }[]
}

export default async function QuizPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: levels } = await supabase
    .from('learning_levels')
    .select('*')
    .order('order_index')

  const { data: quizzes } = await supabase
    .from('quizzes')
    .select('*, quiz_questions(count)')

  const { data: attempts } = user
    ? await supabase.from('quiz_attempts').select('*').eq('user_id', user.id)
    : { data: [] }

  const attemptsByQuiz = new Map<string, QuizAttempt[]>()
  for (const attempt of (attempts || [])) {
    if (!attemptsByQuiz.has(attempt.quiz_id)) {
      attemptsByQuiz.set(attempt.quiz_id, [])
    }
    attemptsByQuiz.get(attempt.quiz_id)!.push(attempt as QuizAttempt)
  }

  const quizzesWithStatus = (quizzes || [] as QuizWithCount[]).map((quiz) => {
    const quizAttempts = attemptsByQuiz.get(quiz.id) || []
    const bestAttempt = quizAttempts.length > 0
      ? quizAttempts.reduce((best, a) => a.score > best.score ? a : best)
      : null
    
    return {
      ...quiz,
      status: bestAttempt
        ? (bestAttempt.passed ? 'passed' : 'failed')
        : 'not_taken',
      bestScore: bestAttempt ? bestAttempt.score : null,
      questionCount: quiz.quiz_questions?.[0]?.count || 5,
    }
  })

  const typedLevels = (levels || []) as LearningLevel[]

  const quizzesByLevel = typedLevels.map((level) => ({
    ...level,
    quizzes: quizzesWithStatus.filter((q) => q.level_id === level.id),
  })).filter((l) => l.quizzes.length > 0)

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Quiz</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Teste tes connaissances et valide ta progression.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {quizzesByLevel.map((level) => (
          <div key={level.id} className="space-y-3">
            <h2 className="flex items-center gap-2 text-lg font-semibold">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: level.color }}
              />
              {level.title}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {level.quizzes.map((quiz) => (
                <Card
                  key={quiz.id}
                  className="transition-all hover:border-primary/50"
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-semibold">
                        {quiz.title}
                      </CardTitle>
                      {quiz.status === "passed" && (
                        <CheckCircle className="size-4 text-emerald-400" />
                      )}
                      {quiz.status === "failed" && (
                        <XCircle className="size-4 text-rose-400" />
                      )}
                      {quiz.status === "not_taken" && (
                        <HelpCircle className="size-4 text-muted-foreground" />
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="line-clamp-2 text-xs text-muted-foreground">
                      {quiz.description}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <BrainCircuit className="size-3" />
                      {quiz.questionCount} questions
                      {quiz.bestScore !== null && (
                        <span className="ml-auto font-medium text-foreground">
                          Meilleur score: {quiz.bestScore}%
                        </span>
                      )}
                    </div>
                    <Link href={`/quiz/${quiz.id}`}>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full gap-2"
                      >
                        {quiz.status === "not_taken"
                          ? "Commencer"
                          : "Recommencer"}
                        <ArrowRight className="size-3" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

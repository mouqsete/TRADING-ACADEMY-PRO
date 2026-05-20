"use client"

import { createClient } from "@/lib/supabase/client"
import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { submitQuizAttempt } from "./actions"
import { QuizQuestion } from "@/components/quiz/quiz-question"
import { QuizResult } from "@/components/quiz/quiz-result"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { RotateCcw, BookOpen } from "lucide-react"

export default function QuizDetailPage() {
  const { id } = useParams()
  const [quiz, setQuiz] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [passed, setPassed] = useState(false)
  const [finalScore, setFinalScore] = useState(0)

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: quizData } = await supabase
        .from("quizzes")
        .select("*, quiz_questions(*)")
        .eq("id", id)
        .single()

      if (quizData) {
        const q = quizData as any
        const questions = (q.quiz_questions || [])
          .sort((a: any, b: any) => a.order_index - b.order_index)
          .map((ques: any) => ({
            id: ques.id,
            question: ques.question,
            options: Array.isArray(ques.options) ? ques.options : [],
            correct_answer: ques.correct_answer,
            explanation: ques.explanation,
          }))

        let lessonSlug = ""
        if (q.lesson_id) {
          const { data: lesson } = await supabase
            .from("lessons")
            .select("slug")
            .eq("id", q.lesson_id)
            .single()
          lessonSlug = lesson?.slug || ""
        }

        setQuiz({
          id: q.id,
          title: q.title,
          description: q.description,
          passing_score: q.passing_score,
          lessonId: q.lesson_id,
          lessonSlug,
          questions,
        })
      }
      setLoading(false)
    }
    load()
  }, [id])

  const handleSelect = (index: number) => {
    if (showFeedback) return
    const newAnswers = [...answers]
    newAnswers[currentIndex] = index
    setAnswers(newAnswers)
    setShowFeedback(true)
  }

  const handleContinue = async () => {
    if (!quiz) return
    if (currentIndex < quiz.questions.length - 1) {
      setCurrentIndex((i) => i + 1)
      setShowFeedback(false)
    } else {
      const correctCount = answers.reduce(
        (acc, ans, idx) =>
          ans === quiz.questions[idx].correct_answer ? acc + 1 : acc,
        0
      )
      const score = Math.round((correctCount / quiz.questions.length) * 100)
      setFinalScore(correctCount)
      try {
        const result = await submitQuizAttempt(
          id as string,
          answers,
          score
        )
        setPassed(result.passed)
      } catch {
        setPassed(score >= (quiz.passing_score || 70))
      }
      setCompleted(true)
    }
  }

  const handleRetry = () => {
    setCurrentIndex(0)
    setAnswers([])
    setShowFeedback(false)
    setCompleted(false)
    setPassed(false)
    setFinalScore(0)
  }

  if (loading) {
    return (
      <div className="p-4 text-sm text-muted-foreground md:p-6">
        Chargement...
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="p-4 text-sm text-muted-foreground md:p-6">
        Quiz non trouvé.
      </div>
    )
  }

  const currentQuestion = quiz.questions[currentIndex]
  const progress = ((currentIndex + (showFeedback ? 1 : 0)) / quiz.questions.length) * 100

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{quiz.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {quiz.description}
        </p>
      </div>

      {!completed && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Question {currentIndex + 1} / {quiz.questions.length}
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>
      )}

      <AnimatePresence mode="wait">
        {!completed ? (
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card>
              <CardContent className="space-y-6 pt-6">
                <QuizQuestion
                  question={currentQuestion.question}
                  options={currentQuestion.options}
                  selectedAnswer={answers[currentIndex]}
                  correctAnswer={currentQuestion.correct_answer}
                  showFeedback={showFeedback}
                  onSelect={handleSelect}
                />

                {showFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm text-foreground/80"
                  >
                    {currentQuestion.explanation}
                  </motion.div>
                )}

                {showFeedback && (
                  <Button onClick={handleContinue} className="w-full">
                    {currentIndex < quiz.questions.length - 1
                      ? "Continuer"
                      : "Voir les résultats"}
                  </Button>
                )}
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-6"
          >
            <QuizResult
              score={finalScore}
              total={quiz.questions.length}
              passed={passed}
              onRetry={handleRetry}
            />

            {/* Question review */}
            <div className="space-y-3">
              <h3 className="text-lg font-semibold">Révision des questions</h3>
              {quiz.questions.map((q: any, idx: number) => {
                const userAns = answers[idx]
                const isCorrect = userAns === q.correct_answer
                return (
                  <Card
                    key={q.id}
                    className={
                      isCorrect
                        ? "border-emerald-500/20"
                        : "border-rose-500/20"
                    }
                  >
                    <CardContent className="space-y-3 pt-4">
                      <div className="flex items-start gap-2">
                        <span
                          className={`mt-0.5 text-xs font-bold ${isCorrect ? "text-emerald-400" : "text-rose-400"}`}
                        >
                          {isCorrect ? "✓" : "✗"}
                        </span>
                        <p className="text-sm font-medium">{q.question}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Ta réponse:{" "}
                        <span
                          className={
                            isCorrect
                              ? "text-emerald-400"
                              : "text-rose-400"
                          }
                        >
                          {userAns != null
                            ? q.options[userAns]
                            : "Non répondu"}
                        </span>
                        {!isCorrect && (
                          <>
                            {" — Correct: "}
                            <span className="text-emerald-400">
                              {q.options[q.correct_answer]}
                            </span>
                          </>
                        )}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={handleRetry}
                variant="outline"
                className="gap-2"
              >
                <RotateCcw className="size-4" />
                Réessayer
              </Button>
              {!passed && quiz.lessonSlug && (
                <Link href={`/lesson/${quiz.lessonSlug}`}>
                  <Button variant="secondary" className="w-full gap-2">
                    <BookOpen className="size-4" />
                    Réviser cette leçon
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

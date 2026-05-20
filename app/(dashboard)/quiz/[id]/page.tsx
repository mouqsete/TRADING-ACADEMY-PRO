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
import { Progress } from "@/components/ui/progress"
import { RotateCcw, BookOpen, BrainCircuit, CheckCircle2, XCircle } from "lucide-react"
import { TradingVisualRenderer } from "@/components/trading-visuals/TradingVisualRenderer"
import { GradientOrb } from "@/components/ui-premium/GradientOrb"
import { FuturisticBackground } from "@/components/ui-premium/FuturisticBackground"

interface QuizQuestionData {
  id: string
  question: string
  options: string[]
  correct_answer: number
  explanation: string
  visual_key?: string | null
  visual_title?: string | null
  visual_caption?: string | null
}

interface QuizData {
  id: string
  title: string
  description: string | null
  passing_score: number
  lessonId: string | null
  lessonSlug: string
  questions: QuizQuestionData[]
}

interface SupabaseQuestion {
  id: string
  question: string
  options: unknown
  correct_answer: number
  explanation: string
  order_index: number
  visual_key?: string | null
  visual_title?: string | null
  visual_caption?: string | null
}

interface SupabaseQuiz {
  id: string
  title: string
  description: string | null
  passing_score: number
  lesson_id: string | null
  quiz_questions: SupabaseQuestion[]
}

export default function QuizDetailPage() {
  const { id } = useParams()
  const [quiz, setQuiz] = useState<QuizData | null>(null)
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
        const q = quizData as unknown as SupabaseQuiz
        const questions = (q.quiz_questions || [])
          .sort((a, b) => a.order_index - b.order_index)
          .map((ques) => ({
            id: ques.id,
            question: ques.question,
            options: Array.isArray(ques.options) ? (ques.options as string[]) : [],
            correct_answer: ques.correct_answer,
            explanation: ques.explanation,
            visual_key: ques.visual_key,
            visual_title: ques.visual_title,
            visual_caption: ques.visual_caption,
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
      <div className="flex items-center justify-center p-8 md:p-12">
        <div className="flex items-center gap-3 text-muted-foreground">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
          <span className="text-sm">Chargement du quiz...</span>
        </div>
      </div>
    )
  }

  if (!quiz || quiz.questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 p-8 md:p-12">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04]">
          <BrainCircuit className="size-7 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">
          {quiz ? "Ce quiz ne contient aucune question." : "Quiz non trouvé."}
        </p>
      </div>
    )
  }

  const currentQuestion = quiz.questions[currentIndex]
  const progress = quiz.questions.length > 0
    ? ((currentIndex + (showFeedback ? 1 : 0)) / quiz.questions.length) * 100
    : 0

  return (
    <div className="flex flex-col p-4 md:p-8">
      <div className="mx-auto w-full max-w-3xl flex-col gap-6">
        {/* Quiz Header */}
        {!completed && (
          <FuturisticBackground variant="minimal" intensity="medium" className="relative overflow-hidden rounded-2xl border border-white/[0.06] mb-6">
            <GradientOrb color="violet" size="md" opacity={0.08} position="top-right" />
            <div className="relative z-10 p-5 md:p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-500/10">
                  <BrainCircuit className="size-5 text-violet-400" />
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight">{quiz.title}</h1>
                  {quiz.description && (
                    <p className="text-sm text-muted-foreground">{quiz.description}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    Question {currentIndex + 1} / {quiz.questions.length}
                  </span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-1.5 bg-white/[0.06]" />
              </div>
            </div>
          </FuturisticBackground>
        )}

        <AnimatePresence mode="wait">
          {!completed ? (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] shadow-lg shadow-black/20">
                <div className="p-5 md:p-6 space-y-6">
                  {currentQuestion ? (
                    <>
                      {/* Visual for the question */}
                      <TradingVisualRenderer
                        visualKey={currentQuestion.visual_key}
                        title={currentQuestion.visual_title || undefined}
                        caption={currentQuestion.visual_caption || undefined}
                        contextText={currentQuestion.question}
                        className="w-full"
                      />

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
                          className="overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.03] p-4"
                        >
                          <div className="flex items-start gap-2.5">
                            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/10">
                              <div className="size-2 rounded-full bg-cyan-400" />
                            </div>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                              {currentQuestion.explanation}
                            </p>
                          </div>
                        </motion.div>
                      )}

                      {showFeedback && (
                        <Button
                          onClick={handleContinue}
                          className="w-full gradient-primary border-0 text-white shadow-lg shadow-cyan-500/20"
                        >
                          {currentIndex < quiz.questions.length - 1
                            ? "Continuer"
                            : "Voir les résultats"}
                        </Button>
                      )}
                    </>
                  ) : (
                    <p className="text-sm text-muted-foreground">Question introuvable.</p>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <QuizResult
                score={finalScore}
                total={quiz.questions.length}
                passed={passed}
                onRetry={handleRetry}
              />

              {/* Question review */}
              <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] shadow-lg shadow-black/20">
                <div className="p-5 pb-0">
                  <h3 className="text-lg font-semibold">Révision des questions</h3>
                  <p className="text-sm text-muted-foreground">
                    {finalScore}/{quiz.questions.length} réponses correctes
                  </p>
                </div>
                <div className="space-y-2 p-5">
                  {quiz.questions.map((q, idx) => {
                    const userAns = answers[idx]
                    const isCorrect = userAns === q.correct_answer
                    return (
                      <div
                        key={q.id}
                        className={`overflow-hidden rounded-lg border transition-colors ${
                          isCorrect
                            ? "border-emerald-500/15 bg-emerald-500/5"
                            : "border-rose-500/15 bg-rose-500/5"
                        }`}
                      >
                        <div className="p-3.5">
                          <div className="flex items-start gap-2.5">
                            <div className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                              isCorrect ? "bg-emerald-500/15" : "bg-rose-500/15"
                            }`}>
                              {isCorrect ? (
                                <CheckCircle2 className="size-3.5 text-emerald-400" />
                              ) : (
                                <XCircle className="size-3.5 text-rose-400" />
                              )}
                            </div>
                            <div className="flex-1 space-y-1.5">
                              <p className="text-sm font-medium">{q.question}</p>
                              <p className="text-xs text-muted-foreground">
                                Ta réponse:{" "}
                                <span className={isCorrect ? "text-emerald-400" : "text-rose-400"}>
                                  {userAns != null ? q.options[userAns] : "Non répondu"}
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
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={handleRetry}
                  variant="outline"
                  className="gap-2 border-white/[0.1] hover:border-white/[0.2]"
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
    </div>
  )
}
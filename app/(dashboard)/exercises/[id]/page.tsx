"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle2, XCircle, RotateCcw, ArrowLeft, Dumbbell } from "lucide-react"
import { cn } from "@/lib/utils"
import { deduceVisualKey } from "@/lib/trading-visuals"
import { TradingVisualRenderer } from "@/components/trading-visuals/TradingVisualRenderer"
import { GradientOrb } from "@/components/ui-premium/GradientOrb"
import { FuturisticBackground } from "@/components/ui-premium/FuturisticBackground"

const typeLabels: Record<string, string> = {
  trend: "Tendance",
  support_resistance: "Support/Résistance",
  candlestick: "Bougies japonaises",
  trade_decision: "Décision de trading",
  bos_choch: "BOS / CHoCH",
}

interface CandleData {
  time: number
  open: number
  high: number
  low: number
  close: number
}

interface ExerciseData {
  id: string
  title: string
  description: string
  type: string
  visual_key?: string
  content: {
    question: string
    options?: string[]
    correctAnswer?: number
    chartType?: string
    chartData?: { candles: CandleData[] }
    zones?: { label: string; price: number; type: string }[]
    scenario?: string
    explanation: string
    visualKey?: string
  }
  created_at: string
}

function ExerciseChart({ exercise }: { exercise: ExerciseData }) {
  const explicitKey = exercise.visual_key || exercise.content.visualKey
  const deducedKey = deduceVisualKey(exercise.title, exercise.type)
  const finalKey = explicitKey || deducedKey

  return (
    <TradingVisualRenderer
      visualKey={finalKey}
      title={exercise.title}
      className="w-full"
    />
  )
}

export default function ExercisePage() {
  const { id } = useParams()
  const [exercise, setExercise] = useState<ExerciseData | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [nextId, setNextId] = useState<string | null>(null)

  useEffect(() => {
    async function load() {
      const supabase = createClient()
      const { data: ex } = await supabase
        .from("exercises")
        .select("*")
        .eq("id", id)
        .single()

      if (ex) {
        setExercise(ex as ExerciseData)
        const { data: nextEx } = await supabase
          .from("exercises")
          .select("id")
          .gt("created_at", ex.created_at)
          .order("created_at")
          .limit(1)
          .single()
        setNextId(nextEx?.id || null)
      }
      setLoading(false)
    }
    load()
  }, [id])

  const handleSubmit = () => {
    if (selectedAnswer !== null) {
      setSubmitted(true)
    }
  }

  const handleRetry = () => {
    setSelectedAnswer(null)
    setSubmitted(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8 md:p-12">
        <div className="flex items-center gap-3 text-muted-foreground">
          <div className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
          <span className="text-sm">Chargement de l&apos;exercice...</span>
        </div>
      </div>
    )
  }

  if (!exercise) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 p-8 md:p-12">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.04]">
          <Dumbbell className="size-7 text-muted-foreground" />
        </div>
        <p className="text-sm text-muted-foreground">Exercice non trouvé.</p>
      </div>
    )
  }

  const isCorrect = selectedAnswer === exercise.content?.correctAnswer
  const options = exercise.content?.options || []

  return (
    <div className="flex flex-col p-4 md:p-8">
      <div className="mx-auto w-full max-w-3xl flex-col gap-6">
        {/* Breadcrumb */}
        <Link
          href="/exercises"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground mb-6"
        >
          <ArrowLeft className="size-3.5" />
          Exercices
        </Link>

        {/* Header */}
        <FuturisticBackground variant="minimal" intensity="medium" className="relative overflow-hidden rounded-2xl border border-white/[0.06]">
          <GradientOrb color="emerald" size="md" opacity={0.08} position="top-right" />
          <div className="relative z-10 p-5 md:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-green-500/10">
                <Dumbbell className="size-5 text-emerald-400" />
              </div>
              <div className="flex-1">
                <Badge variant="secondary" className="mb-2 border-white/[0.06] bg-white/[0.04]">
                  {typeLabels[exercise.type] || exercise.type}
                </Badge>
                <h1 className="text-xl font-bold tracking-tight md:text-2xl">
                  {exercise.title}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {exercise.description}
                </p>
              </div>
            </div>
          </div>
        </FuturisticBackground>

        {/* Exercise Card */}
        <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] shadow-lg shadow-black/20">
          <div className="p-5 md:p-6 space-y-6">
            {/* Chart area */}
            <div className="overflow-hidden rounded-xl border border-white/[0.04] bg-white/[0.02] p-3">
              <ExerciseChart exercise={exercise} />
            </div>

            {/* Question */}
            <p className="text-lg font-semibold text-foreground md:text-xl">
              {exercise.content?.question || "Question indisponible."}
            </p>

            {/* Options */}
            <div className="grid gap-2.5">
              {options.map((option: string, index: number) => {
                const isSelected = selectedAnswer === index
                const isCorrectOption = exercise.content?.correctAnswer === index
                const showCorrect = submitted && isCorrectOption
                const showIncorrect = submitted && isSelected && !isCorrectOption

                return (
                  <button
                    key={index}
                    onClick={() => !submitted && setSelectedAnswer(index)}
                    disabled={submitted}
                    className={cn(
                      "group flex items-center gap-3 rounded-xl border p-4 text-left text-sm transition-all duration-200",
                      showCorrect &&
                        "border-emerald-500/20 bg-emerald-500/5 shadow-[0_0_20px_hsl(160_64%_45%/0.08)]",
                      showIncorrect &&
                        "border-rose-500/20 bg-rose-500/5 shadow-[0_0_20px_hsl(0_72%_51%/0.08)]",
                      isSelected && !submitted &&
                        "border-cyan-500/20 bg-cyan-500/5",
                      !isSelected && !submitted &&
                        "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.12] hover:bg-white/[0.04]"
                    )}
                  >
                    {showCorrect ? (
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/15">
                        <CheckCircle2 className="size-4 text-emerald-400" />
                      </div>
                    ) : showIncorrect ? (
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500/15">
                        <XCircle className="size-4 text-rose-400" />
                      </div>
                    ) : (
                      <div
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-[11px] font-bold transition-all duration-200",
                          isSelected
                            ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-400"
                            : "border-white/[0.1] text-muted-foreground group-hover:border-white/[0.2]"
                        )}
                      >
                        {String.fromCharCode(65 + index)}
                      </div>
                    )}
                    <span className="md:text-base">{option}</span>
                  </button>
                )
              })}
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    "overflow-hidden rounded-xl border p-5",
                    isCorrect
                      ? "border-emerald-500/15 bg-emerald-500/5"
                      : "border-rose-500/15 bg-rose-500/5"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                      isCorrect ? "bg-emerald-500/15" : "bg-rose-500/15"
                    )}>
                      {isCorrect ? (
                        <CheckCircle2 className="size-4 text-emerald-400" />
                      ) : (
                        <XCircle className="size-4 text-rose-400" />
                      )}
                    </div>
                    <div>
                      <p className={cn("font-semibold", isCorrect ? "text-emerald-400" : "text-rose-400")}>
                        {isCorrect ? "Bonne réponse !" : "Mauvaise réponse"}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {exercise.content?.explanation || "Explication indisponible."}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions */}
            {!submitted ? (
              <Button
                onClick={handleSubmit}
                disabled={selectedAnswer === null}
                className="w-full gradient-primary border-0 text-white shadow-lg shadow-cyan-500/20 disabled:opacity-50"
              >
                Valider ma réponse
              </Button>
            ) : (
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={handleRetry}
                  variant="outline"
                  className="w-full gap-2 border-white/[0.1] hover:border-white/[0.2] sm:w-auto"
                >
                  <RotateCcw className="size-4" />
                  Réessayer
                </Button>
                {nextId ? (
                  <Link href={`/exercises/${nextId}`} className="w-full sm:w-auto">
                    <Button className="w-full gap-2 gradient-primary border-0 text-white shadow-lg shadow-cyan-500/20">
                      Exercice suivant
                      <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                ) : (
                  <Link href="/exercises" className="w-full sm:w-auto">
                    <Button variant="secondary" className="w-full gap-2">
                      Voir tous les exercices
                      <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
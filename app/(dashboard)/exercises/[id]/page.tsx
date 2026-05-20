"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { createClient } from "@/lib/supabase/client"
import { TrendChart } from "@/components/charts/trend-chart"
import { CandlestickMini } from "@/components/charts/candlestick-mini"
import { BOSChoCHChart } from "@/components/charts/bos-choch-chart"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, XCircle, RotateCcw } from "lucide-react"
import { cn } from "@/lib/utils"

const typeLabels: Record<string, string> = {
  trend: "Tendance",
  support_resistance: "Support/Résistance",
  candlestick: "Bougies japonaises",
  trade_decision: "Décision de trading",
  bos_choch: "BOS / CHoCH",
}

export default function ExercisePage() {
  const { id } = useParams()
  const [exercise, setExercise] = useState<any>(null)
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
        setExercise(ex)
        // Find next exercise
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
      <div className="p-4 text-sm text-muted-foreground md:p-6">
        Chargement...
      </div>
    )
  }

  if (!exercise) {
    return (
      <div className="p-4 text-sm text-muted-foreground md:p-6">
        Exercice non trouvé.
      </div>
    )
  }

  const isCorrect = selectedAnswer === exercise.content.correctAnswer
  const options = exercise.content.options || []

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <Badge variant="secondary">
            {typeLabels[exercise.type] || exercise.type}
          </Badge>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">
            {exercise.title}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {exercise.description}
          </p>
        </div>
      </div>

      <Card>
        <CardContent className="space-y-6 pt-6">
          {/* Chart or scenario */}
          {exercise.type === "trend" && exercise.content.chartType && (
            <div className="flex justify-center rounded-lg bg-card p-4">
              <TrendChart
                type={exercise.content.chartType}
                width={400}
                height={180}
              />
            </div>
          )}

          {exercise.type === "support_resistance" &&
            exercise.content.zones && (
              <div className="flex flex-col gap-4">
                <div className="flex justify-center rounded-lg bg-card p-4">
                  <svg
                    width={400}
                    height={200}
                    viewBox="0 0 400 200"
                    className="overflow-visible"
                  >
                    <path
                      d="M 28 140 Q 120 100, 200 110 T 372 80"
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                    />
                    {exercise.content.zones.map((zone: any, i: number) => {
                      const y = 50 + i * 55
                      const color =
                        zone.type === "support" ? "#10b981" : "#f43f5e"
                      const isSelected = selectedAnswer === i
                      return (
                        <g
                          key={i}
                          onClick={() =>
                            !submitted && setSelectedAnswer(i)
                          }
                          className="cursor-pointer"
                        >
                          <line
                            x1={28}
                            y1={y}
                            x2={372}
                            y2={y}
                            stroke={color}
                            strokeWidth={isSelected ? 2.5 : 1.5}
                            strokeDasharray="6 4"
                            opacity={isSelected ? 1 : 0.7}
                          />
                          <rect
                            x={290}
                            y={y - 10}
                            width={90}
                            height={20}
                            rx={4}
                            fill={isSelected ? color : "transparent"}
                            opacity={isSelected ? 0.2 : 0}
                          />
                          <text
                            x={294}
                            y={y + 4}
                            className={`text-[10px] font-medium ${zone.type === "support" ? "fill-emerald-400" : "fill-rose-400"}`}
                          >
                            {zone.label}
                          </text>
                        </g>
                      )
                    })}
                  </svg>
                </div>
                <p className="text-center text-xs text-muted-foreground">
                  Clique sur la zone correcte
                </p>
              </div>
            )}

          {exercise.type === "candlestick" &&
            exercise.content.candles && (
              <div className="flex justify-center rounded-lg bg-card p-4">
                <CandlestickMini
                  data={exercise.content.candles}
                  width={400}
                  height={200}
                />
              </div>
            )}

          {exercise.type === "bos_choch" &&
            exercise.content.chartType && (
              <div className="flex justify-center rounded-lg bg-card p-4">
                <BOSChoCHChart
                  type={exercise.content.chartType}
                  width={400}
                  height={200}
                />
              </div>
            )}

          {exercise.type === "trade_decision" &&
            exercise.content.scenario && (
              <div className="rounded-lg border border-border bg-muted/30 p-4">
                <p className="whitespace-pre-line text-sm leading-relaxed">
                  {exercise.content.scenario}
                </p>
              </div>
            )}

          <p className="text-sm font-medium">
            {exercise.content.question}
          </p>

          {/* Options */}
          <div className="grid gap-2">
            {options.map((option: string, index: number) => {
              const isSelected = selectedAnswer === index
              const isCorrectOption =
                exercise.content.correctAnswer === index
              const showCorrect = submitted && isCorrectOption
              const showIncorrect = submitted && isSelected && !isCorrectOption

              return (
                <button
                  key={index}
                  onClick={() =>
                    !submitted && setSelectedAnswer(index)
                  }
                  disabled={submitted}
                  className={cn(
                    "flex items-center gap-3 rounded-lg border p-4 text-left text-sm transition-all",
                    showCorrect &&
                      "border-emerald-500/50 bg-emerald-500/10",
                    showIncorrect &&
                      "border-rose-500/50 bg-rose-500/10",
                    isSelected &&
                      !submitted &&
                      "border-primary bg-primary/10",
                    !isSelected &&
                      !submitted &&
                      "border-border bg-card hover:border-primary/50"
                  )}
                >
                  {showCorrect ? (
                    <CheckCircle className="size-4 text-emerald-400" />
                  ) : showIncorrect ? (
                    <XCircle className="size-4 text-rose-400" />
                  ) : (
                    <div
                      className={cn(
                        "flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-bold",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted-foreground"
                      )}
                    >
                      {String.fromCharCode(65 + index)}
                    </div>
                  )}
                  <span>{option}</span>
                </button>
              )
            })}
          </div>

          {/* Feedback */}
          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "rounded-lg border p-4 text-sm",
                  isCorrect
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-400"
                )}
              >
                {exercise.content.explanation}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          {!submitted ? (
            <Button
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="w-full"
            >
              Valider ma réponse
            </Button>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={handleRetry}
                variant="outline"
                className="w-full gap-2 sm:w-auto"
              >
                <RotateCcw className="size-4" />
                Réessayer
              </Button>
              {nextId && (
                <Link
                  href={`/exercises/${nextId}`}
                  className="w-full sm:w-auto"
                >
                  <Button className="w-full gap-2">
                    Exercice suivant
                    <ArrowRight className="size-4" />
                  </Button>
                </Link>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

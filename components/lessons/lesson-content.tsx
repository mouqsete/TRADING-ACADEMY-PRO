"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Lightbulb,
  Star,
  AlertTriangle,
  BookOpen,
  CheckCircle,
  Circle,
  Zap,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import type { LessonContent } from "@/types"
import { completeLesson } from "@/app/(dashboard)/lesson/[slug]/actions"

interface LessonContentProps {
  content: LessonContent
  lessonId?: string
}

export function LessonContent({ content, lessonId }: LessonContentProps) {
  const [exerciseAnswer, setExerciseAnswer] = useState<number | null>(null)
  const [exerciseSubmitted, setExerciseSubmitted] = useState(false)
  const [completing, setCompleting] = useState(false)

  const exercise = content.exercise

  const handleExerciseSubmit = () => {
    if (exerciseAnswer !== null) {
      setExerciseSubmitted(true)
    }
  }

  const handleComplete = async () => {
    if (!lessonId) return
    setCompleting(true)
    try {
      await completeLesson(lessonId)
    } catch {
      // silent fail or could toast
    } finally {
      setCompleting(false)
    }
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Introduction */}
      <Card className="border-muted bg-muted/30">
        <CardContent className="pt-6">
          <p className="text-sm leading-relaxed text-foreground/90">
            {content.introduction}
          </p>
        </CardContent>
      </Card>

      {/* Explanation */}
      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Explication</h2>
        <div className="whitespace-pre-line text-sm leading-relaxed text-foreground/80">
          {content.explanation}
        </div>
      </div>

      <Separator />

      {/* Analogy */}
      <Card className="border-blue-500/20 bg-blue-500/5">
        <CardHeader className="flex flex-row items-center gap-2 pb-2">
          <Lightbulb className="size-4 text-blue-400" />
          <CardTitle className="text-sm font-semibold text-blue-400">
            Analogie
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-foreground/80">
            {content.analogy}
          </p>
        </CardContent>
      </Card>

      {/* Example */}
      <Card>
        <CardHeader className="flex flex-row items-center gap-2 pb-2">
          <Zap className="size-4 text-amber-400" />
          <CardTitle className="text-sm font-semibold">
            Exemple concret
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-foreground/80">
            {content.example}
          </p>
        </CardContent>
      </Card>

      {/* Key Takeaway */}
      <Card className="border-emerald-500/20 bg-emerald-500/5">
        <CardHeader className="flex flex-row items-center gap-2 pb-2">
          <Star className="size-4 text-emerald-400" />
          <CardTitle className="text-sm font-semibold text-emerald-400">
            Point clé à retenir
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm font-medium leading-relaxed text-foreground/90">
            {content.keyTakeaway}
          </p>
        </CardContent>
      </Card>

      {/* Common Mistake */}
      <Card className="border-rose-500/20 bg-rose-500/5">
        <CardHeader className="flex flex-row items-center gap-2 pb-2">
          <AlertTriangle className="size-4 text-rose-400" />
          <CardTitle className="text-sm font-semibold text-rose-400">
            Erreur fréquente
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-foreground/80">
            {content.commonMistake}
          </p>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card>
        <CardHeader className="flex flex-row items-center gap-2 pb-2">
          <BookOpen className="size-4 text-primary" />
          <CardTitle className="text-sm font-semibold">Résumé</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-foreground/80">
            {content.summary}
          </p>
        </CardContent>
      </Card>

      {/* Exercise */}
      {exercise && (
        <Card className="border-primary/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">
              Exercice rapide
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm font-medium">{exercise.question}</p>
            <div className="grid gap-2">
              {exercise.options.map((option, index) => {
                const isSelected = exerciseAnswer === index
                const isCorrect = exercise.correctAnswer === index
                const showCorrect = exerciseSubmitted && isCorrect
                const showIncorrect =
                  exerciseSubmitted && isSelected && !isCorrect

                return (
                  <button
                    key={index}
                    onClick={() =>
                      !exerciseSubmitted && setExerciseAnswer(index)
                    }
                    disabled={exerciseSubmitted}
                    className={cn(
                      "flex items-center gap-3 rounded-lg border p-3 text-left text-sm transition-all",
                      showCorrect &&
                        "border-emerald-500/50 bg-emerald-500/10",
                      showIncorrect &&
                        "border-rose-500/50 bg-rose-500/10",
                      isSelected &&
                        !exerciseSubmitted &&
                        "border-primary bg-primary/10",
                      !isSelected &&
                        !exerciseSubmitted &&
                        "border-border bg-card hover:border-primary/50"
                    )}
                  >
                    {showCorrect ? (
                      <CheckCircle className="size-4 text-emerald-400" />
                    ) : showIncorrect ? (
                      <AlertTriangle className="size-4 text-rose-400" />
                    ) : (
                      <Circle
                        className={cn(
                          "size-4",
                          isSelected
                            ? "text-primary"
                            : "text-muted-foreground"
                        )}
                      />
                    )}
                    <span>{option}</span>
                  </button>
                )
              })}
            </div>
            {!exerciseSubmitted ? (
              <Button
                onClick={handleExerciseSubmit}
                disabled={exerciseAnswer === null}
                className="w-full"
              >
                Vérifier ma réponse
              </Button>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "rounded-lg border p-4 text-sm",
                  exerciseAnswer === exercise.correctAnswer
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                    : "border-rose-500/30 bg-rose-500/10 text-rose-400"
                )}
              >
                {exercise.explanation}
              </motion.div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Complete lesson button */}
      {lessonId && (
        <Button
          onClick={handleComplete}
          disabled={completing}
          className="w-full gap-2"
        >
          <CheckCircle className="size-4" />
          {completing ? "Enregistrement..." : "Marquer comme terminé"}
        </Button>
      )}
    </div>
  )
}

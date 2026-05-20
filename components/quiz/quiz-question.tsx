"use client"

import { motion } from "framer-motion"
import { Check, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface QuizQuestionProps {
  question: string
  options: string[]
  selectedAnswer?: number
  correctAnswer?: number
  showFeedback: boolean
  onSelect: (index: number) => void
}

export function QuizQuestion({
  question,
  options,
  selectedAnswer,
  correctAnswer,
  showFeedback,
  onSelect,
}: QuizQuestionProps) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-lg font-semibold leading-relaxed">{question}</h3>
      <div className="grid gap-3">
        {options.map((option, index) => {
          const isSelected = selectedAnswer === index
          const isCorrect = correctAnswer === index
          const showCorrect = showFeedback && isCorrect
          const showIncorrect = showFeedback && isSelected && !isCorrect

          return (
            <motion.button
              key={index}
              onClick={() => !showFeedback && onSelect(index)}
              disabled={showFeedback}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={cn(
                "flex items-center gap-3 rounded-xl border p-4 text-left text-sm transition-all",
                showCorrect &&
                  "border-emerald-500/50 bg-emerald-500/10",
                showIncorrect &&
                  "border-rose-500/50 bg-rose-500/10",
                isSelected &&
                  !showFeedback &&
                  "border-primary bg-primary/10",
                !isSelected &&
                  !showFeedback &&
                  "border-border bg-card hover:border-primary/50 hover:bg-primary/5"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-sm font-medium",
                  showCorrect &&
                    "border-emerald-500 bg-emerald-500 text-white",
                  showIncorrect &&
                    "border-rose-500 bg-rose-500 text-white",
                  isSelected &&
                    !showFeedback &&
                    "border-primary bg-primary text-primary-foreground",
                  !isSelected &&
                    !showFeedback &&
                    "border-border bg-muted"
                )}
              >
                {showCorrect ? (
                  <Check className="size-4" />
                ) : showIncorrect ? (
                  <X className="size-4" />
                ) : (
                  String.fromCharCode(65 + index)
                )}
              </div>
              <span className="text-sm font-medium">{option}</span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

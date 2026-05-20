"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, XCircle, Lightbulb } from "lucide-react"

interface InteractiveChartQuestionProps {
  chart: React.ReactNode
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  onAnswer?: (index: number, correct: boolean) => void
}

export function InteractiveChartQuestion({
  chart,
  question,
  options,
  correctAnswer,
  explanation,
  onAnswer,
}: InteractiveChartQuestionProps) {
  const [selected, setSelected] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)

  function handleSelect(index: number) {
    if (answered) return
    setSelected(index)
    setAnswered(true)
    onAnswer?.(index, index === correctAnswer)
  }

  const isCorrect = selected === correctAnswer

  return (
    <motion.div
      className="rounded-2xl bg-slate-950/80 border border-slate-800/60 shadow-xl p-4 md:p-6 overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Chart area */}
      <div className="mb-5">{chart}</div>

      {/* Question */}
      <h3 className="text-sm font-semibold text-slate-100 mb-3">{question}</h3>

      {/* Options */}
      <div className="grid gap-2">
        {options.map((opt, i) => {
          const status =
            !answered
              ? "neutral"
              : i === correctAnswer
                ? "correct"
                : i === selected
                  ? "incorrect"
                  : "neutral"

          const base =
            "w-full text-left rounded-xl border px-4 py-3 text-sm transition-all duration-200"
          const styles =
            status === "correct"
              ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300"
              : status === "incorrect"
                ? "bg-rose-500/10 border-rose-500/40 text-rose-300"
                : answered
                  ? "bg-slate-900/50 border-slate-800/40 text-slate-400 opacity-60"
                  : "bg-slate-900/40 border-slate-800/50 text-slate-300 hover:bg-slate-800/50 hover:border-slate-700/60 cursor-pointer"

          return (
            <motion.button
              key={i}
              className={`${base} ${styles}`}
              onClick={() => handleSelect(i)}
              whileHover={!answered ? { scale: 1.01 } : {}}
              whileTap={!answered ? { scale: 0.99 } : {}}
            >
              <div className="flex items-center justify-between">
                <span>{opt}</span>
                {status === "correct" && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                {status === "incorrect" && <XCircle className="w-4 h-4 text-rose-400" />}
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Result + Explanation */}
      <AnimatePresence>
        {answered && (
          <motion.div
            className="mt-4 rounded-xl border px-4 py-3"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div
              className={`flex items-center gap-2 text-sm font-semibold mb-1 ${
                isCorrect ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Bonne réponse !
                </>
              ) : (
                <>
                  <XCircle className="w-4 h-4" />
                  Mauvaise réponse
                </>
              )}
            </div>
            <div className="flex items-start gap-2 text-xs text-slate-400">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400 mt-0.5 shrink-0" />
              <span>{explanation}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

"use client"

import { motion } from "framer-motion"
import { Trophy, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface QuizResultProps {
  score: number
  total: number
  passed: boolean
  onRetry: () => void
}

export function QuizResult({ score, total, passed, onRetry }: QuizResultProps) {
  const percentage = Math.round((score / total) * 100)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center gap-6 rounded-xl border border-border bg-card p-8 text-center"
    >
      {passed ? (
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
          <Trophy className="size-8 text-emerald-400" />
        </div>
      ) : (
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/10">
          <RotateCcw className="size-8 text-rose-400" />
        </div>
      )}

      <div>
        <h2 className="text-2xl font-bold">
          {passed ? "Félicitations !" : "Quiz non réussi"}
        </h2>
        <p className="mt-2 text-muted-foreground">
          {passed
            ? "Tu as validé ce quiz avec succès."
            : "Tu n'as pas atteint le score minimum. Révise et réessaie."}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-4xl font-bold text-gradient">
          {percentage}%
        </div>
        <Badge variant={passed ? "default" : "destructive"}>
          {passed ? "Réussi" : "Échoué"}
        </Badge>
      </div>

      <div className="text-sm text-muted-foreground">
        {score} / {total} bonnes réponses
      </div>

      <Button onClick={onRetry} variant="outline" className="gap-2">
        <RotateCcw className="size-4" />
        Réessayer
      </Button>
    </motion.div>
  )
}

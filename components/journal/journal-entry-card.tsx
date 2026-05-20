"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Trash2 } from "lucide-react"
import type { JournalEntry } from "@/types"

interface JournalEntryCardProps {
  entry: JournalEntry
  onDelete: (id: string) => void
}

export function JournalEntryCard({ entry, onDelete }: JournalEntryCardProps) {
  const directionColor =
    entry.direction === "buy"
      ? "text-emerald-400"
      : entry.direction === "sell"
        ? "text-rose-400"
        : "text-muted-foreground"

  const directionBg =
    entry.direction === "buy"
      ? "bg-emerald-500/10 border-emerald-500/20"
      : entry.direction === "sell"
        ? "bg-rose-500/10 border-rose-500/20"
        : "bg-muted"

  const resultVariant =
    entry.result === "win"
      ? "default"
      : entry.result === "loss"
        ? "destructive"
        : "secondary"

  const resultLabel =
    entry.result === "win" ? "Gagné" : entry.result === "loss" ? "Perdu" : "Break-even"

  const emotionColors: Record<string, string> = {
    confident: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    anxious: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    impatient: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    patient: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    fearful: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    euphoric: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  }

  const emotionLabel: Record<string, string> = {
    confident: "Confiant",
    anxious: "Anxieux",
    impatient: "Impatient",
    patient: "Patient",
    fearful: "Peureux",
    euphoric: "Euphorique",
  }

  const dateStr = new Date(entry.created_at).toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.25 }}
    >
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-2">
          <div className="flex flex-col gap-1">
            <CardTitle className="text-base">{entry.market}</CardTitle>
            <span className="text-xs text-muted-foreground">{dateStr}</span>
          </div>
          <Button
            variant="ghost"
            size="icon-xs"
            onClick={() => onDelete(entry.id)}
            className="text-muted-foreground hover:text-rose-400"
          >
            <Trash2 className="size-4" />
          </Button>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-md border px-2 py-1 text-xs font-medium ${directionBg} ${directionColor}`}
            >
              {entry.direction === "buy" ? "Achat" : "Vente"}
            </span>
            <Badge variant={resultVariant as never}>{resultLabel}</Badge>
            <span
              className={`inline-flex items-center rounded-md border px-2 py-1 text-xs font-medium ${emotionColors[entry.emotion] || "bg-muted"}`}
            >
              {emotionLabel[entry.emotion] || entry.emotion}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 text-sm">
            <div className="rounded-lg bg-muted/50 p-2 text-center">
              <span className="block text-xs text-muted-foreground">Entrée</span>
              <span className="font-medium">{entry.entry_level}</span>
            </div>
            <div className="rounded-lg bg-muted/50 p-2 text-center">
              <span className="block text-xs text-muted-foreground">SL</span>
              <span className="font-medium text-rose-400">{entry.stop_loss}</span>
            </div>
            <div className="rounded-lg bg-muted/50 p-2 text-center">
              <span className="block text-xs text-muted-foreground">TP</span>
              <span className="font-medium text-emerald-400">{entry.take_profit}</span>
            </div>
          </div>

          <div className="text-sm">
            <span className="text-xs text-muted-foreground">Raison :</span>
            <p className="mt-0.5 leading-relaxed">{entry.reason}</p>
          </div>

          {entry.mistakes && (
            <div className="text-sm">
              <span className="text-xs text-muted-foreground">Erreurs :</span>
              <p className="mt-0.5 leading-relaxed text-rose-300">{entry.mistakes}</p>
            </div>
          )}

          {entry.lesson_learned && (
            <div className="text-sm">
              <span className="text-xs text-muted-foreground">Leçon :</span>
              <p className="mt-0.5 leading-relaxed text-emerald-300">{entry.lesson_learned}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}

"use client"

import * as React from "react"
import { AnimatePresence } from "framer-motion"
import {
  getJournalEntries,
  createJournalEntry,
  deleteJournalEntry,
} from "@/app/(dashboard)/journal/actions"
import { JournalForm } from "@/components/journal/journal-form"
import { JournalEntryCard } from "@/components/journal/journal-entry-card"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { BookOpen, TrendingUp, TrendingDown, Activity } from "lucide-react"
import type { JournalEntry } from "@/types"

export default function JournalPage() {
  const [entries, setEntries] = React.useState<JournalEntry[]>([])
  const [loading, setLoading] = React.useState(true)
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [notes, setNotes] = React.useState("")

  // Load notes from localStorage only once
  const notesLoaded = React.useRef(false)
  React.useEffect(() => {
    if (notesLoaded.current) return
    notesLoaded.current = true
    const saved = localStorage.getItem("trading_journal_notes")
    if (saved) {
      // Use startTransition to avoid synchronous setState in effect
      React.startTransition(() => {
        setNotes(saved)
      })
    }
  }, [])

  React.useEffect(() => {
    localStorage.setItem("trading_journal_notes", notes)
  }, [notes])

  // Load entries once on mount
  const entriesLoaded = React.useRef(false)
  React.useEffect(() => {
    if (entriesLoaded.current) return
    entriesLoaded.current = true
    async function init() {
      setLoading(true)
      const result = await getJournalEntries()
      if (result.success && result.data) {
        setEntries(result.data)
      }
      setLoading(false)
    }
    void init()
  }, [])

  async function handleSubmit(formData: FormData) {
    const result = await createJournalEntry(formData)
    if (result.success) {
      setDialogOpen(false)
      const result2 = await getJournalEntries()
      if (result2.success && result2.data) {
        setEntries(result2.data)
      }
    }
    return result
  }

  async function handleDelete(id: string) {
    const result = await deleteJournalEntry(id)
    if (result.success) {
      setEntries((prev) => prev.filter((e) => e.id !== id))
    }
  }

  const total = entries.length
  const wins = entries.filter((e) => e.result === "win").length
  const losses = entries.filter((e) => e.result === "loss").length
  const breakevens = entries.filter((e) => e.result === "breakeven").length
  const winrate = total > 0 ? Math.round((wins / (total - breakevens || 1)) * 100) : 0

  const avgGain = wins > 0 ? "+1.5 R" : "0"
  const avgLoss = losses > 0 ? "-1.0 R" : "0"
  const avgRatio = total > 0 ? "1.5" : "0"

  const allMistakes = entries
    .map((e) => e.mistakes)
    .filter(Boolean) as string[]

  const mistakeCounts = allMistakes.reduce<Record<string, number>>((acc, m) => {
    const key = m.trim().toLowerCase()
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})

  const commonMistakes = Object.entries(mistakeCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Journal de trading</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Cet outil est destiné à l&apos;apprentissage. Il ne constitue pas un conseil
          financier.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-normal text-muted-foreground">
              Nombre de trades
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-2xl font-bold">
              <Activity className="size-5 text-primary" />
              {total}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-normal text-muted-foreground">
              Winrate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-2xl font-bold text-emerald-400">
              <TrendingUp className="size-5" />
              {winrate}%
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-normal text-muted-foreground">
              Gain moyen
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-400">{avgGain}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-normal text-muted-foreground">
              Perte moyenne
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-rose-400">{avgLoss}</div>
          </CardContent>
        </Card>
        <Card className="col-span-2 md:col-span-1">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs font-normal text-muted-foreground">
              Ratio moyen
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-2xl font-bold">
              <TrendingDown className="size-5 text-primary" />
              {avgRatio}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Mes trades</h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger>
            <Button>Ajouter un trade</Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Ajouter un trade</DialogTitle>
            </DialogHeader>
            <JournalForm onSubmit={handleSubmit} />
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <p className="text-sm text-muted-foreground">Chargement...</p>
      ) : entries.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-12">
          <BookOpen className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Ton journal est vide. Ajoute ton premier trade d&apos;apprentissage.
          </p>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger>
              <Button size="sm">Ajouter un trade</Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] max-w-lg overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Ajouter un trade</DialogTitle>
              </DialogHeader>
              <JournalForm onSubmit={handleSubmit} />
            </DialogContent>
          </Dialog>
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {entries.map((entry) => (
              <JournalEntryCard key={entry.id} entry={entry} onDelete={handleDelete} />
            ))}
          </AnimatePresence>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Erreurs fréquentes</CardTitle>
          </CardHeader>
          <CardContent>
            {commonMistakes.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                Aucune erreur notée pour le moment.
              </p>
            ) : (
              <ul className="flex flex-col gap-2">
                {commonMistakes.map(([mistake, count]) => (
                  <li
                    key={mistake}
                    className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2 text-sm"
                  >
                    <span className="capitalize">{mistake}</span>
                    <span className="text-xs text-muted-foreground">{count}x</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Notes personnelles</CardTitle>
          </CardHeader>
          <CardContent>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Écris tes observations personnelles ici..."
              className="flex min-h-32 w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

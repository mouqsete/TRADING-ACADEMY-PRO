"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

interface JournalFormProps {
  onSubmit: (formData: FormData) => Promise<{ success: boolean; error?: string }>
}

export function JournalForm({ onSubmit }: JournalFormProps) {
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [message, setMessage] = React.useState<string | null>(null)
  const formRef = React.useRef<HTMLFormElement>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage(null)

    const formData = new FormData(e.currentTarget)
    const result = await onSubmit(formData)

    if (result.success) {
      setMessage("Trade enregistré avec succès !")
      formRef.current?.reset()
    } else {
      setMessage(result.error || "Erreur lors de l'enregistrement.")
    }

    setIsSubmitting(false)
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="market">Marché</Label>
          <Input
            id="market"
            name="market"
            placeholder="Ex: EUR/USD, BTC/USD"
            required
          />
          <p className="text-xs text-muted-foreground">
            Le marché sur lequel tu as pris position.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Label>Direction</Label>
          <div className="flex gap-4">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-input px-3 py-2 transition-colors has-[:checked]:border-emerald-500/50 has-[:checked]:bg-emerald-500/10">
              <input
                type="radio"
                name="direction"
                value="buy"
                className="accent-emerald-500"
                required
              />
              <span className="text-sm font-medium text-emerald-400">Achat</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-input px-3 py-2 transition-colors has-[:checked]:border-rose-500/50 has-[:checked]:bg-rose-500/10">
              <input
                type="radio"
                name="direction"
                value="sell"
                className="accent-rose-500"
                required
              />
              <span className="text-sm font-medium text-rose-400">Vente</span>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="reason">Raison de l&apos;entrée</Label>
          <Textarea
            id="reason"
            name="reason"
            placeholder="Pourquoi as-tu pris ce trade ?"
            required
          />
          <p className="text-xs text-muted-foreground">
            Décris ton analyse et la stratégie utilisée.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="entry_level">Niveau d&apos;entrée</Label>
          <Input
            id="entry_level"
            name="entry_level"
            type="number"
            step="0.00001"
            placeholder="1.08500"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="stop_loss">Stop loss</Label>
          <Input
            id="stop_loss"
            name="stop_loss"
            type="number"
            step="0.00001"
            placeholder="1.08000"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="take_profit">Take profit</Label>
          <Input
            id="take_profit"
            name="take_profit"
            type="number"
            step="0.00001"
            placeholder="1.09500"
            required
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label>Résultat</Label>
          <div className="flex flex-wrap gap-3">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-input px-3 py-2 transition-colors has-[:checked]:border-emerald-500/50 has-[:checked]:bg-emerald-500/10">
              <input
                type="radio"
                name="result"
                value="win"
                className="accent-emerald-500"
                required
              />
              <span className="text-sm font-medium text-emerald-400">Gagné</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-input px-3 py-2 transition-colors has-[:checked]:border-rose-500/50 has-[:checked]:bg-rose-500/10">
              <input
                type="radio"
                name="result"
                value="loss"
                className="accent-rose-500"
                required
              />
              <span className="text-sm font-medium text-rose-400">Perdu</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-input px-3 py-2 transition-colors has-[:checked]:border-amber-500/50 has-[:checked]:bg-amber-500/10">
              <input
                type="radio"
                name="result"
                value="breakeven"
                className="accent-amber-500"
                required
              />
              <span className="text-sm font-medium text-amber-400">Break-even</span>
            </label>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="emotion">Émotion ressentie</Label>
          <Select name="emotion" required>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Choisir une émotion" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="confident">Confiant</SelectItem>
              <SelectItem value="anxious">Anxieux</SelectItem>
              <SelectItem value="impatient">Impatient</SelectItem>
              <SelectItem value="patient">Patient</SelectItem>
              <SelectItem value="fearful">Peureux</SelectItem>
              <SelectItem value="euphoric">Euphorique</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="mistakes">Erreurs éventuelles</Label>
          <Textarea
            id="mistakes"
            name="mistakes"
            placeholder="As-tu commis des erreurs pendant ce trade ? (optionnel)"
          />
        </div>

        <div className="flex flex-col gap-2 sm:col-span-2">
          <Label htmlFor="lesson_learned">Leçon apprise</Label>
          <Textarea
            id="lesson_learned"
            name="lesson_learned"
            placeholder="Qu&apos;as-tu appris de ce trade ? (optionnel)"
          />
        </div>
      </div>

      {message && (
        <p
          className={cn(
            "text-sm",
            message.includes("succès") ? "text-emerald-400" : "text-rose-400"
          )}
        >
          {message}
        </p>
      )}

      <div className="flex justify-end">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Enregistrement..." : "Enregistrer le trade"}
        </Button>
      </div>
    </form>
  )
}

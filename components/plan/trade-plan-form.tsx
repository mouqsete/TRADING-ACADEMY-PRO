"use client"

import * as React from "react"
import { motion } from "framer-motion"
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
import { AnalysisFeedback } from "@/components/plan/analysis-feedback"

export interface FeedbackItem {
  type: "success" | "warning" | "error"
  message: string
}

export interface PlanFormData {
  market: string
  trend: string
  key_zone: string
  buyer_scenario: string
  seller_scenario: string
  expected_signal: string
  planned_entry: string
  stop_loss: string
  take_profit: string
  risk_percent: string
  decision: string
}

interface TradePlanFormProps {
  onSubmit: (formData: FormData) => Promise<{ success: boolean; error?: string }>
}

export function TradePlanForm({ onSubmit }: TradePlanFormProps) {
  const [feedback, setFeedback] = React.useState<FeedbackItem[]>([])
  const [score, setScore] = React.useState(0)
  const [message, setMessage] = React.useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const formRef = React.useRef<HTMLFormElement>(null)

  function analyzePlan(data: PlanFormData): { items: FeedbackItem[]; score: number } {
    const items: FeedbackItem[] = []
    let points = 0
    let maxPoints = 0

    const requiredFields = [
      data.market,
      data.trend,
      data.planned_entry,
      data.stop_loss,
      data.take_profit,
      data.risk_percent,
      data.decision,
    ]
    const filledCount = requiredFields.filter(Boolean).length
    maxPoints += 20
    if (filledCount === requiredFields.length) {
      items.push({ type: "success", message: "Plan complet" })
      points += 20
    } else {
      items.push({ type: "warning", message: "Ton plan est incomplet" })
    }

    const risk = parseFloat(data.risk_percent)
    maxPoints += 20
    if (!isNaN(risk)) {
      if (risk > 2) {
        items.push({
          type: "warning",
          message:
            "Ton risque est trop élevé. Essaie de ne pas risquer plus de 1-2% par trade.",
        })
      } else {
        items.push({ type: "success", message: "Gestion du risque correcte." })
        points += 20
      }
    }

    const entry = parseFloat(data.planned_entry)
    const sl = parseFloat(data.stop_loss)
    const tp = parseFloat(data.take_profit)
    maxPoints += 25
    if (!isNaN(entry) && !isNaN(sl) && !isNaN(tp)) {
      const riskDistance = Math.abs(entry - sl)
      const rewardDistance = Math.abs(tp - entry)
      const ratio = riskDistance > 0 ? rewardDistance / riskDistance : 0
      if (ratio < 1) {
        items.push({
          type: "warning",
          message: "Ton ratio risque/rendement est faible. Vise au moins 1:2.",
        })
      } else if (ratio >= 2) {
        items.push({ type: "success", message: "Bon ratio risque/rendement." })
        points += 25
      } else {
        items.push({
          type: "success",
          message: "Ratio risque/rendement acceptable.",
        })
        points += 15
      }
    }

    maxPoints += 20
    if (data.trend === "uncertain" && (data.decision === "buy" || data.decision === "sell")) {
      items.push({
        type: "warning",
        message: "Tu as oublié la confirmation. Attends un signal clair.",
      })
    } else if (data.decision === "wait") {
      items.push({
        type: "success",
        message: "Attendre est parfois la meilleure décision. Très bonne discipline !",
      })
      points += 20
    } else {
      items.push({
        type: "success",
        message: "Décision alignée avec la tendance.",
      })
      points += 20
    }

    maxPoints += 15
    if (data.key_zone && data.expected_signal) {
      items.push({ type: "success", message: "Zones et signal bien définis." })
      points += 15
    } else {
      items.push({
        type: "warning",
        message: "Pense à définir tes zones clés et ton signal d'entrée.",
      })
    }

    const finalScore = maxPoints > 0 ? Math.round((points / maxPoints) * 100) : 0
    return { items, score: finalScore }
  }

  function handleAnalyze(e: React.MouseEvent) {
    e.preventDefault()
    if (!formRef.current) return
    const fd = new FormData(formRef.current)
    const data: PlanFormData = {
      market: fd.get("market") as string,
      trend: fd.get("trend") as string,
      key_zone: fd.get("key_zone") as string,
      buyer_scenario: fd.get("buyer_scenario") as string,
      seller_scenario: fd.get("seller_scenario") as string,
      expected_signal: fd.get("expected_signal") as string,
      planned_entry: fd.get("planned_entry") as string,
      stop_loss: fd.get("stop_loss") as string,
      take_profit: fd.get("take_profit") as string,
      risk_percent: fd.get("risk_percent") as string,
      decision: fd.get("decision") as string,
    }
    const result = analyzePlan(data)
    setFeedback(result.items)
    setScore(result.score)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage(null)

    const fd = new FormData(e.currentTarget)
    const analysis = analyzePlan({
      market: fd.get("market") as string,
      trend: fd.get("trend") as string,
      key_zone: fd.get("key_zone") as string,
      buyer_scenario: fd.get("buyer_scenario") as string,
      seller_scenario: fd.get("seller_scenario") as string,
      expected_signal: fd.get("expected_signal") as string,
      planned_entry: fd.get("planned_entry") as string,
      stop_loss: fd.get("stop_loss") as string,
      take_profit: fd.get("take_profit") as string,
      risk_percent: fd.get("risk_percent") as string,
      decision: fd.get("decision") as string,
    })
    fd.set("analysis_feedback", JSON.stringify(analysis.items))

    const result = await onSubmit(fd)
    if (result.success) {
      setMessage("Plan enregistré avec succès !")
      formRef.current?.reset()
      setFeedback([])
      setScore(0)
    } else {
      setMessage(result.error || "Erreur lors de l'enregistrement.")
    }

    setIsSubmitting(false)
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6">
      <section className="rounded-xl border border-border bg-card/50 p-4">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Contexte du marché
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <Label htmlFor="market">Marché choisi</Label>
            <Input id="market" name="market" placeholder="EUR/USD" required />
            <p className="text-xs text-muted-foreground">
              La paire ou l&apos;actif que tu envisages de trader.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="trend">Tendance observée</Label>
            <Select name="trend" required>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Choisir..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="uptrend">Haussière</SelectItem>
                <SelectItem value="downtrend">Baissière</SelectItem>
                <SelectItem value="range">Range</SelectItem>
                <SelectItem value="uncertain">Incertaine</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card/50 p-4">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Zones et scénarios
        </h3>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="key_zone">Zone clé identifiée</Label>
            <Textarea
              id="key_zone"
              name="key_zone"
              placeholder="Décris la zone de support ou résistance..."
            />
            <p className="text-xs text-muted-foreground">
              Indique le niveau de prix le plus important pour ta décision.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="buyer_scenario">Scénario acheteur</Label>
              <Textarea
                id="buyer_scenario"
                name="buyer_scenario"
                placeholder="Ce que les acheteurs pourraient faire..."
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="seller_scenario">Scénario vendeur</Label>
              <Textarea
                id="seller_scenario"
                name="seller_scenario"
                placeholder="Ce que les vendeurs pourraient faire..."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card/50 p-4">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Plan d&apos;exécution
        </h3>
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="expected_signal">Signal attendu</Label>
            <Textarea
              id="expected_signal"
              name="expected_signal"
              placeholder="Quel signal cherches-tu pour entrer ?"
            />
            <p className="text-xs text-muted-foreground">
              Décris la configuration ou la pattern que tu attends.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-2">
              <Label htmlFor="planned_entry">Entrée prévue</Label>
              <Input
                id="planned_entry"
                name="planned_entry"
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
          </div>
          <div className="flex flex-col gap-2 sm:max-w-xs">
            <Label htmlFor="risk_percent">Risque en %</Label>
            <Input
              id="risk_percent"
              name="risk_percent"
              type="number"
              min={0}
              max={100}
              step="0.1"
              placeholder="1.0"
              required
            />
            <p className="text-xs text-muted-foreground">
              Recommandé : 1 à 2 % maximum par trade.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card/50 p-4">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Décision
        </h3>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-3">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-input px-4 py-2.5 transition-colors has-[:checked]:border-emerald-500/50 has-[:checked]:bg-emerald-500/10">
              <input
                type="radio"
                name="decision"
                value="buy"
                className="accent-emerald-500"
                required
              />
              <span className="text-sm font-medium text-emerald-400">Acheter</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-input px-4 py-2.5 transition-colors has-[:checked]:border-rose-500/50 has-[:checked]:bg-rose-500/10">
              <input
                type="radio"
                name="decision"
                value="sell"
                className="accent-rose-500"
                required
              />
              <span className="text-sm font-medium text-rose-400">Vendre</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-input px-4 py-2.5 transition-colors has-[:checked]:border-blue-500/50 has-[:checked]:bg-blue-500/10">
              <input
                type="radio"
                name="decision"
                value="wait"
                className="accent-blue-500"
                required
              />
              <span className="text-sm font-medium text-blue-400">Attendre</span>
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="button" variant="outline" onClick={handleAnalyze}>
              Analyser mon plan
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Enregistrement..." : "Enregistrer le plan"}
            </Button>
          </div>

          {message && (
            <p
              className={`text-sm ${message.includes("succès") ? "text-emerald-400" : "text-rose-400"}`}
            >
              {message}
            </p>
          )}

          {feedback.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="flex flex-col gap-3"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium">Score de cohérence</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                    score >= 80
                      ? "bg-emerald-500/20 text-emerald-400"
                      : score >= 50
                        ? "bg-amber-500/20 text-amber-400"
                        : "bg-rose-500/20 text-rose-400"
                  }`}
                >
                  {score}/100
                </span>
              </div>
              <AnalysisFeedback items={feedback} />
            </motion.div>
          )}
        </div>
      </section>
    </form>
  )
}

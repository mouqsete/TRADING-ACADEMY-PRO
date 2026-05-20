"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  getTradePlans,
  createTradePlan,
  deleteTradePlan,
} from "@/app/(dashboard)/plan/actions"
import { TradePlanForm } from "@/components/plan/trade-plan-form"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, ClipboardList } from "lucide-react"
import type { TradePlan } from "@/types"

export default function PlanPage() {
  const [plans, setPlans] = React.useState<TradePlan[]>([])
  const [loading, setLoading] = React.useState(true)

  const hasLoaded = React.useRef(false)
  React.useEffect(() => {
    if (hasLoaded.current) return
    hasLoaded.current = true
    async function init() {
      setLoading(true)
      const result = await getTradePlans()
      if (result.success && result.data) {
        setPlans(result.data)
      }
      setLoading(false)
    }
    void init()
  }, [])

  async function handleSubmit(formData: FormData) {
    const result = await createTradePlan(formData)
    if (result.success) {
      const result2 = await getTradePlans()
      if (result2.success && result2.data) {
        setPlans(result2.data)
      }
    }
    return result
  }

  async function handleDelete(id: string) {
    const result = await deleteTradePlan(id)
    if (result.success) {
      setPlans((prev) => prev.filter((p) => p.id !== id))
    }
  }

  const decisionColors: Record<string, string> = {
    buy: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    sell: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    wait: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  }

  const decisionLabels: Record<string, string> = {
    buy: "Acheter",
    sell: "Vendre",
    wait: "Attendre",
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Simulateur de plan de trade
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Construis ton plan avant de passer à l&apos;action.
        </p>
      </div>

      <TradePlanForm onSubmit={handleSubmit} />

      <div className="mt-4">
        <h2 className="mb-4 text-lg font-semibold">Plans sauvegardés</h2>
        {loading ? (
          <p className="text-sm text-muted-foreground">Chargement...</p>
        ) : plans.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-12">
            <ClipboardList className="size-8 text-muted-foreground" />
            <p className="text-sm text-muted-foreground">
              Aucun plan sauvegardé. Crée ton premier plan ci-dessus.
            </p>
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {plans.map((plan) => (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <Card>
                    <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
                      <div className="flex flex-col gap-1">
                        <CardTitle className="text-base">{plan.market}</CardTitle>
                        <span className="text-xs text-muted-foreground">
                          {new Date(plan.created_at).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(plan.id)}
                        className="text-muted-foreground hover:text-rose-400"
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-2">
                      <div className="flex flex-wrap gap-2">
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-1 text-xs font-medium ${decisionColors[plan.decision] || "bg-muted"}`}
                        >
                          {decisionLabels[plan.decision] || plan.decision}
                        </span>
                        {plan.risk_reward && (
                          <Badge variant="secondary">
                            R/R {plan.risk_reward}
                          </Badge>
                        )}
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div className="rounded-lg bg-muted/50 p-2 text-center">
                          <span className="block text-xs text-muted-foreground">
                            Entrée
                          </span>
                          <span className="font-medium">
                            {plan.planned_entry ?? "—"}
                          </span>
                        </div>
                        <div className="rounded-lg bg-muted/50 p-2 text-center">
                          <span className="block text-xs text-muted-foreground">SL</span>
                          <span className="font-medium text-rose-400">
                            {plan.stop_loss ?? "—"}
                          </span>
                        </div>
                        <div className="rounded-lg bg-muted/50 p-2 text-center">
                          <span className="block text-xs text-muted-foreground">TP</span>
                          <span className="font-medium text-emerald-400">
                            {plan.take_profit ?? "—"}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Tendance : {plan.trend}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}

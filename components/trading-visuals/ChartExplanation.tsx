"use client"

import { motion } from "framer-motion"
import { CheckCircle, AlertTriangle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChartCard } from "./ChartCard"

interface ChartExplanationProps {
  title: string
  chart: React.ReactNode
  explanation: string
  observations: string[]
  mistake: string
}

export function ChartExplanation({
  title,
  chart,
  explanation,
  observations,
  mistake,
}: ChartExplanationProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="flex flex-col gap-4"
    >
      <h3 className="text-xl font-bold">{title}</h3>

      <ChartCard title={title} className="border-muted">
        <div className="w-full flex items-center justify-center py-2">
          {chart}
        </div>
      </ChartCard>

      <p className="text-sm leading-relaxed text-foreground/80">{explanation}</p>

      <div className="space-y-2">
        <Badge variant="outline" className="text-xs">
          À observer
        </Badge>
        <ul className="space-y-1.5">
          {observations.map((obs, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
              <CheckCircle className="mt-0.5 size-4 shrink-0 text-emerald-400" />
              <span>{obs}</span>
            </li>
          ))}
        </ul>
      </div>

      <Card className="border-amber-500/20 bg-amber-500/5">
        <CardHeader className="flex flex-row items-center gap-2 pb-2">
          <AlertTriangle className="size-4 text-amber-400" />
          <CardTitle className="text-sm font-semibold text-amber-400">
            Erreur fréquente
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-foreground/80">{mistake}</p>
        </CardContent>
      </Card>
    </motion.div>
  )
}

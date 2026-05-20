"use client"

import Link from "next/link"
import {
  Check,
  Dumbbell,
  TrendingUp,
  Target,
  CandlestickChart,
  BrainCircuit,
  ArrowRight,
  Star,
} from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { Exercise } from "@/types"
import { TrendChart } from "@/components/charts/trend-chart"
import { SupportResistanceChart } from "@/components/charts/support-resistance-chart"
import { BOSChoCHChart } from "@/components/charts/bos-choch-chart"
import { CandlestickMini } from "@/components/charts/candlestick-mini"

interface CandleData {
  time: number
  open: number
  high: number
  low: number
  close: number
}

const typeLabels: Record<string, string> = {
  trend: "Tendance",
  support_resistance: "Support/Résistance",
  candlestick: "Bougies",
  trade_decision: "Décision",
  bos_choch: "BOS/CHoCH",
}

const typeIcons: Record<string, React.ElementType> = {
  trend: TrendingUp,
  support_resistance: Target,
  candlestick: CandlestickChart,
  trade_decision: BrainCircuit,
  bos_choch: Dumbbell,
}

interface ExerciseCardProps {
  exercise: Exercise
  completed?: boolean
}

export function ExerciseCard({ exercise, completed }: ExerciseCardProps) {
  const Icon = typeIcons[exercise.type] || Dumbbell
  const difficulty = Math.min(3, Math.max(1, exercise.difficulty || 1))
  interface ExerciseContentPreview {
    chartType?: string
    zones?: { label: string; price: number; type: string }[]
    chartData?: { candles: unknown[] }
  }
  const content = exercise.content as ExerciseContentPreview

  const renderPreview = () => {
    if (exercise.type === "trend" && content?.chartType) {
      return (
        <div className="overflow-hidden rounded-md bg-primary/5">
          <TrendChart type={content.chartType as "uptrend" | "downtrend" | "range"} width={100} height={40} />
        </div>
      )
    }
    if (exercise.type === "support_resistance" && content?.zones?.length) {
      return (
        <div className="overflow-hidden rounded-md bg-primary/5">
          <SupportResistanceChart width={100} height={40} />
        </div>
      )
    }
    if (exercise.type === "bos_choch" && content?.chartType) {
      return (
        <div className="overflow-hidden rounded-md bg-primary/5">
          <BOSChoCHChart type={content.chartType as "bos" | "choch"} width={100} height={40} />
        </div>
      )
    }
    if (exercise.type === "candlestick" && content?.chartData?.candles?.length) {
      return (
        <div className="overflow-hidden rounded-md bg-primary/5">
          <CandlestickMini
            data={content.chartData.candles as CandleData[]}
            width={100}
            height={40}
            showLabels={false}
          />
        </div>
      )
    }
    return (
      <div className="flex h-10 w-20 items-center justify-center rounded-md bg-primary/5">
        <Icon className="size-4 text-primary/60" />
      </div>
    )
  }

  return (
    <Link href={`/exercises/${exercise.id}`} className="block h-full">
      <Card className="gradient-card group flex h-full flex-col overflow-hidden border-border/50 shadow-sm transition-all duration-300 hover:border-primary/30 hover:shadow-lg">
        <CardHeader className="flex flex-row items-start justify-between gap-2 pb-2">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="size-4 text-primary" />
            </div>
            <CardTitle className="text-sm font-semibold">
              {exercise.title}
            </CardTitle>
          </div>
          {completed && (
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/10">
              <Check className="size-3 text-emerald-400" />
            </div>
          )}
        </CardHeader>
        <CardContent className="flex flex-1 flex-col justify-between space-y-3">
          <div className="flex items-start justify-between gap-2">
            <p className="line-clamp-2 text-xs text-muted-foreground">
              {exercise.description}
            </p>
            <div className="shrink-0">{renderPreview()}</div>
          </div>
          <div className="flex items-center justify-between">
            <Badge variant="secondary">
              {typeLabels[exercise.type] || exercise.type}
            </Badge>
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 3 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "size-3",
                    i < difficulty
                      ? "fill-amber-400 text-amber-400"
                      : "fill-muted text-muted"
                  )}
                />
              ))}
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
            Commencer <ArrowRight className="size-3" />
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

import Link from "next/link"
import {
  Check,
  Dumbbell,
  TrendingUp,
  Target,
  CandlestickChart,
  BrainCircuit,
  ArrowRight,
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

  return (
    <Link href={`/exercises/${exercise.id}`}>
      <Card className="group transition-all hover:border-primary/50 hover:bg-primary/5">
        <CardHeader className="flex flex-row items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <Icon className="size-4 text-primary" />
            </div>
            <CardTitle className="text-sm font-semibold">
              {exercise.title}
            </CardTitle>
          </div>
          {completed && (
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/10">
              <Check className="size-3 text-emerald-400" />
            </div>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="line-clamp-2 text-xs text-muted-foreground">
            {exercise.description}
          </p>
          <div className="flex items-center justify-between">
            <Badge variant="secondary">
              {typeLabels[exercise.type] || exercise.type}
            </Badge>
            <div className="flex gap-0.5">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-1.5 w-4 rounded-full",
                    i < exercise.difficulty
                      ? "bg-primary"
                      : "bg-muted"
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

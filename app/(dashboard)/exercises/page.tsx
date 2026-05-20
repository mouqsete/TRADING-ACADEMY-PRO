import Link from "next/link"
import { getExercises } from "@/lib/data/exercises"
import { ExerciseCard } from "@/components/exercises/exercise-card"
import { Button } from "@/components/ui/button"
import { Dumbbell, BrainCircuit } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

const typeFilters = [
  { label: "Tous", value: "all" },
  { label: "Tendance", value: "trend" },
  { label: "Support/Résistance", value: "support_resistance" },
  { label: "Bougies", value: "candlestick" },
  { label: "Décision", value: "trade_decision" },
  { label: "BOS/CHoCH", value: "bos_choch" },
]

interface ExercisesPageProps {
  searchParams: Promise<{ type?: string }>
}

export default async function ExercisesPage({
  searchParams,
}: ExercisesPageProps) {
  const { type = "all" } = await searchParams
  const exercises = await getExercises()

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  let completedIds = new Set<string>()
  if (user) {
    const { data: attempts } = await supabase
      .from("exercise_attempts")
      .select("exercise_id, correct")
      .eq("user_id", user.id)
    if (attempts) {
      completedIds = new Set(attempts.map((a) => a.exercise_id))
    }
  }

  const filtered =
    type === "all" ? exercises : exercises.filter((e) => e.type === type)

  return (
    <div className="flex flex-col gap-8 p-4 md:p-6">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br from-primary/10 via-background to-background p-6 md:p-8">
        <div className="relative z-10 flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <BrainCircuit className="size-5 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
              Exercices pratiques
            </h1>
          </div>
          <p className="max-w-lg text-sm text-muted-foreground md:text-base">
            Entraîne-toi sur des cas réels pour renforcer tes compétences et gagner en confiance.
          </p>
        </div>
        <Dumbbell className="absolute -right-4 -bottom-4 size-32 rotate-12 text-primary/5 md:size-40" />
      </div>

      <div className="flex flex-wrap gap-2">
        {typeFilters.map((filter) => (
          <Link key={filter.value} href={`/exercises?type=${filter.value}`}>
            <Button
              variant={type === filter.value ? "default" : "outline"}
              size="sm"
            >
              {filter.label}
            </Button>
          </Link>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-12">
          <Dumbbell className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Aucun exercice ne correspond à ce filtre.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              completed={completedIds.has(exercise.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

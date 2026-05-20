import Link from "next/link"
import { getExercises } from "@/lib/data/exercises"
import { ExerciseCard } from "@/components/exercises/exercise-card"
import { Button } from "@/components/ui/button"
import { Dumbbell } from "lucide-react"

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

  const filtered =
    type === "all" ? exercises : exercises.filter((e) => e.type === type)

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Exercices pratiques
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Entraîne-toi sur des cas réels pour renforcer tes compétences.
        </p>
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
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </div>
      )}
    </div>
  )
}

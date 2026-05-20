"use client"

import * as React from "react"
import { getGlossaryTerms } from "@/app/(dashboard)/glossary/actions"
import { TermCard } from "@/components/glossary/term-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, BookOpen } from "lucide-react"
import type { GlossaryTerm } from "@/types"

const difficultyFilters = [
  { label: "Tous", value: "all" },
  { label: "Débutant", value: "1" },
  { label: "Intermédiaire", value: "2" },
  { label: "Avancé", value: "3" },
]

export default function GlossaryPage() {
  const [terms, setTerms] = React.useState<GlossaryTerm[]>([])
  const [search, setSearch] = React.useState("")
  const [activeFilter, setActiveFilter] = React.useState("all")
  const [isPending, setIsPending] = React.useState(true)

  // Load data once on mount
  const hasLoaded = React.useRef(false)
  React.useEffect(() => {
    if (hasLoaded.current) return
    hasLoaded.current = true
    async function init() {
      const result = await getGlossaryTerms()
      if (result.success && result.data) {
        setTerms(result.data)
      }
      setIsPending(false)
    }
    void init()
  }, [])

  // Filtering using useMemo instead of useEffect
  const filtered = React.useMemo(() => {
    let result = terms

    if (search.trim()) {
      const q = search.trim().toLowerCase()
      result = result.filter(
        (t) =>
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q)
      )
    }

    if (activeFilter !== "all") {
      result = result.filter((t) => String(t.difficulty) === activeFilter)
    }

    return result
  }, [search, activeFilter, terms])

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Glossaire du trading
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Maîtrise le vocabulaire essentiel du trading.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Rechercher un terme..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {difficultyFilters.map((filter) => (
            <Button
              key={filter.value}
              variant={activeFilter === filter.value ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      {isPending ? (
        <p className="text-sm text-muted-foreground">Chargement...</p>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-12">
          <BookOpen className="size-8 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Aucun terme ne correspond à ta recherche.
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((term) => (
            <TermCard key={term.id} term={term} />
          ))}
        </div>
      )}
    </div>
  )
}

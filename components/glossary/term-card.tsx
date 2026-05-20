"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronDown } from "lucide-react"
import type { GlossaryTerm } from "@/types"

interface TermCardProps {
  term: GlossaryTerm
}

export function TermCard({ term }: TermCardProps) {
  const [expanded, setExpanded] = React.useState(false)

  const difficultyLabels: Record<number, string> = {
    1: "Débutant",
    2: "Intermédiaire",
    3: "Avancé",
  }

  const difficultyColors: Record<number, string> = {
    1: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    2: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    3: "bg-rose-500/10 text-rose-400 border-rose-500/20",
  }

  return (
    <Card className="cursor-pointer transition-colors hover:bg-muted/30" onClick={() => setExpanded(!expanded)}>
      <CardContent className="flex flex-col gap-3 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h3 className="text-base font-bold">{term.term}</h3>
            <span
              className={`w-fit rounded-md border px-2 py-0.5 text-xs font-medium ${difficultyColors[term.difficulty] || "bg-muted"}`}
            >
              {difficultyLabels[term.difficulty] || "Débutant"}
            </span>
          </div>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="size-5 text-muted-foreground" />
          </motion.div>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {term.definition}
        </p>

        <AnimatePresence>
          {expanded && term.example && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="rounded-lg bg-muted/50 p-3 text-sm italic text-foreground/80">
                <span className="font-semibold not-italic">Exemple :</span>{" "}
                {term.example}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}

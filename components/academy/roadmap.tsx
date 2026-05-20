"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Lock,
  ChevronDown,
  ChevronUp,
  BookOpen,
  CheckCircle,
  BarChart3,
} from "lucide-react"

interface RoadmapProps {
  levels: { id: string; title: string; description: string; color: string; order_index: number }[]
  lessons: { id: string; level_id: string; title: string; slug: string; estimated_minutes: number; order_index: number }[]
  userProgress: {
    currentLevel: string
    completedLessons: string[]
    totalLessons: number
  }
}

export function Roadmap({ levels, lessons, userProgress }: RoadmapProps) {
  const [expandedLevel, setExpandedLevel] = useState<string | null>(null)
  const completedSet = new Set(userProgress.completedLessons)

  const getLevelProgress = (levelId: string) => {
    const levelLessons = lessons.filter((l) => l.level_id === levelId)
    const completed = levelLessons.filter((l) => completedSet.has(l.id)).length
    return {
      completed,
      total: levelLessons.length,
      percent: levelLessons.length > 0 ? Math.round((completed / levelLessons.length) * 100) : 0,
    }
  }

  const isLevelUnlocked = (levelIndex: number) => {
    if (levelIndex === 0) return true
    const prevLevel = levels[levelIndex - 1]
    const prevProgress = getLevelProgress(prevLevel.id)
    return prevProgress.percent >= 50
  }

  return (
    <div className="relative space-y-4">
      {/* Connecting line */}
      <div className="absolute left-6 top-0 bottom-0 w-px bg-border md:left-8" />

      {levels.map((level, index) => {
        const unlocked = isLevelUnlocked(index)
        const progress = getLevelProgress(level.id)
        const isExpanded = expandedLevel === level.id
        const levelLessons = lessons
          .filter((l) => l.level_id === level.id)
          .sort((a, b) => a.order_index - b.order_index)

        const difficultyLabel =
          index < 2 ? "Facile" : index < 5 ? "Moyen" : "Avancé"
        const difficultyBadgeClass =
          index < 2
            ? "bg-emerald-500/10 text-emerald-400"
            : index < 5
            ? "bg-amber-500/10 text-amber-400"
            : "bg-rose-500/10 text-rose-400"

        return (
          <motion.div
            key={level.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
            whileHover={unlocked ? { scale: 1.01 } : undefined}
          >
            <Card
              className={cn(
                "relative overflow-hidden border-border/50 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-primary/20",
                unlocked ? "gradient-card" : "opacity-70"
              )}
            >
              {/* Left accent bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1"
                style={{ backgroundColor: level.color }}
              />

              <CardHeader className="pb-3">
                <div className="flex items-start gap-4">
                  {/* Level number */}
                  <div
                    className={cn(
                      "relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold md:h-16 md:w-16 md:text-base",
                      unlocked
                        ? "text-white"
                        : "bg-muted text-muted-foreground"
                    )}
                    style={
                      unlocked
                        ? { backgroundColor: level.color }
                        : undefined
                    }
                  >
                    {unlocked ? (
                      String(index + 1).padStart(2, "0")
                    ) : (
                      <Lock className="size-4 md:size-5" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="text-base md:text-lg">
                        {level.title}
                      </CardTitle>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="secondary"
                          className={cn("shrink-0", difficultyBadgeClass)}
                        >
                          {difficultyLabel}
                        </Badge>
                        {!unlocked && (
                          <Badge variant="secondary" className="shrink-0">
                            <Lock className="mr-1 size-3" />
                            Verrouillé
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                      {level.description}
                    </p>

                    {/* Preview visual */}
                    {unlocked && (
                      <div className="mt-3 flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary/5">
                          <BarChart3 className="size-4 text-primary/60" />
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {progress.total} leçon{progress.total > 1 ? "s" : ""} • ~
                          {levelLessons.reduce(
                            (acc: number, l: { estimated_minutes?: number }) => acc + (l.estimated_minutes || 0),
                            0
                          )}{" "}
                          min
                        </span>
                      </div>
                    )}

                    {/* Progress */}
                    {unlocked && (
                      <div className="mt-3 space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">
                            {progress.completed} / {progress.total} leçons
                          </span>
                          <span className="font-medium">{progress.percent}%</span>
                        </div>
                        <Progress value={progress.percent} className="h-1.5" />
                      </div>
                    )}

                    {/* Toggle */}
                    {unlocked && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          setExpandedLevel(isExpanded ? null : level.id)
                        }
                        className="mt-2 h-8 gap-1 px-2 text-xs"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="size-3" />
                            Masquer les leçons
                          </>
                        ) : (
                          <>
                            <ChevronDown className="size-3" />
                            Voir les {levelLessons.length} leçons
                          </>
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </CardHeader>

              {/* Lessons list */}
              {isExpanded && unlocked && (
                <CardContent className="pt-0">
                  <div className="ml-16 space-y-2 md:ml-20">
                    {levelLessons.map((lesson: { id: string; title: string; slug: string; estimated_minutes: number }) => {
                      const completed = completedSet.has(lesson.id)
                      return (
                        <Link
                          key={lesson.id}
                          href={`/lesson/${lesson.slug}`}
                          className={cn(
                            "flex items-center gap-3 rounded-lg border p-3 text-sm transition-all hover:border-primary/50",
                            completed
                              ? "border-emerald-500/20 bg-emerald-500/5"
                              : "border-border bg-card"
                          )}
                        >
                          {completed ? (
                            <CheckCircle className="size-4 shrink-0 text-emerald-400" />
                          ) : (
                            <BookOpen className="size-4 shrink-0 text-muted-foreground" />
                          )}
                          <div className="flex-1 min-w-0">
                            <p
                              className={cn(
                                "font-medium truncate",
                                completed && "text-emerald-400"
                              )}
                            >
                              {lesson.title}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {lesson.estimated_minutes} min
                            </p>
                          </div>
                          {completed && (
                            <Badge
                              variant="secondary"
                              className="shrink-0 bg-emerald-500/10 text-emerald-400"
                            >
                              Terminé
                            </Badge>
                          )}
                        </Link>
                      )
                    })}
                  </div>
                </CardContent>
              )}
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}

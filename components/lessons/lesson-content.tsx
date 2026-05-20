"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Lightbulb,
  Star,
  AlertTriangle,
  BookOpen,
  CheckCircle,
  Zap,
  Target,
  BarChart3,
  Dumbbell,
  ChevronRight,
  Eye,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { LessonContent as LessonContentType } from "@/types"
import { completeLesson } from "@/app/(dashboard)/lesson/[slug]/actions"
import { TradingVisualRenderer } from "@/components/trading-visuals/TradingVisualRenderer"
import { ChartCard } from "@/components/trading-visuals/ChartCard"

// Lesson media
import { LessonHeroIllustration } from "@/components/lesson-media/LessonHeroIllustration"
import { LessonImageBlock } from "@/components/lesson-media/LessonImageBlock"
import { LessonVisualGallery } from "@/components/lesson-media/LessonMediaRenderer"
import {
  getLessonVisualConfig,
  type LessonVisualConfig,
} from "@/lib/academy/lesson-visuals"

interface LessonContentProps {
  content: LessonContentType
  lessonId?: string
  title?: string
  slug?: string
  description?: string
  levelColor?: string
}

const slugToVisualKey: Record<string, string> = {
  "fondations-quest-ce-que-le-trading": "marketParticipants",
  "fondations-acheter-vendre-simplement": "buySell",
  "fondations-prix-marche-acteurs": "marketParticipants",
  "lecture-graphique-quest-ce-quun-graphique": "candlestickBasics",
  "lecture-graphique-bougies-japonaises": "candlestickBasics",
  "lecture-graphique-corps-meches-ouverture-cloture": "candlestickBasics",
  "lecture-graphique-bougies-haussieres-baissieres": "candlestickBasics",
  "lecture-graphique-impulsion-correction": "bullishTrend",
  "structure-marche-tendance-haussiere": "bullishTrend",
  "structure-marche-tendance-baissiere": "bearishTrend",
  "structure-marche-marche-en-range": "rangeMarket",
  "structure-marche-sommets-creux": "bullishTrend",
  "structure-marche-higher-high-higher-low": "bullishTrend",
  "structure-marche-lower-high-lower-low": "bearishTrend",
  "structure-marche-bos-break-of-structure": "bos",
  "structure-marche-choch-change-of-character": "choch",
  "supports-resistances-support": "supportResistance",
  "supports-resistances-resistance": "supportResistance",
  "supports-resistances-zone-plutot-que-ligne": "supportResistance",
  "supports-resistances-cassure-retest": "supportResistance",
  "supports-resistances-fausse-cassure": "fakeBreakout",
  "supports-resistances-order-block-simple": "orderBlock",
  "strategies-strategie-tendance-pullback": "pullbackExtension",
  "strategies-strategie-support-resistance": "supportResistance",
  "strategies-strategie-cassure-retest": "fakeBreakout",
  "strategies-strategie-bos-pullback": "bos",
  "strategies-confirmation-bougie": "candlestickBasics",
  "strategies-entree-stop-loss-take-profit": "riskReward",
  "gestion-risque-risque-plus-important-que-entree": "riskReward",
  "gestion-risque-risquer-faible-pourcentage": "riskReward",
  "gestion-risque-calcul-stop-loss-take-profit": "riskReward",
  "gestion-risque-ratio-risque-rendement": "riskReward",
  "gestion-risque-drawdown-overtrading-revenge": "emotionalDiscipline",
  "gestion-risque-journal-trading-discipline": "emotionalDiscipline",
  "analyse-complete-identifier-tendance-principale": "bullishTrend",
  "analyse-complete-identifier-zones-cles": "supportResistance",
  "analyse-complete-construire-plan-acheteur": "bullishTrend",
  "analyse-complete-construire-plan-vendeur": "bearishTrend",
  "analyse-complete-attendre-confirmation": "pullbackExtension",
  "analyse-complete-exemple-analyse-complete": "bos",
  "pratique-guidee-lire-graphique-simple": "candlestickBasics",
  "pratique-guidee-trouver-tendance-zones": "supportResistance",
  "pratique-guidee-identifier-bos-choch": "choch",
  "pratique-guidee-construire-plan-trade": "riskReward",
  "pratique-guidee-decider-acheter-vendre-rien": "rangeMarket",
}

function getChartForSlug(slug: string | undefined): React.ReactNode | null {
  if (!slug) return null
  const key = slugToVisualKey[slug]
  if (!key) return null
  return (
    <TradingVisualRenderer
      visualKey={key}
      className="w-full"
    />
  )
}

function getSecondaryChartForSlug(slug: string | undefined): React.ReactNode | null {
  if (!slug) return null
  if (slug.includes("bougie") || slug.includes("candlestick")) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <ChartCard title="Bougie haussière" description="Le prix clôture au-dessus de l'ouverture">
          <div className="py-2">
            <svg viewBox="0 0 60 120" className="mx-auto h-32 w-auto">
              <line x1="30" y1="20" x2="30" y2="100" stroke="#10b981" strokeWidth="2" />
              <rect x="22" y="40" width="16" height="40" fill="#10b981" rx="2" />
              <text x="30" y="14" textAnchor="middle" fill="#34d399" fontSize="8" fontWeight="600">HAUSSIÈRE</text>
            </svg>
          </div>
        </ChartCard>
        <ChartCard title="Bougie baissière" description="Le prix clôture en dessous de l'ouverture">
          <div className="py-2">
            <svg viewBox="0 0 60 120" className="mx-auto h-32 w-auto">
              <line x1="30" y1="20" x2="30" y2="100" stroke="#f43f5e" strokeWidth="2" />
              <rect x="22" y="40" width="16" height="40" fill="#f43f5e" rx="2" />
              <text x="30" y="14" textAnchor="middle" fill="#fb7185" fontSize="8" fontWeight="600">BAISSIÈRE</text>
            </svg>
          </div>
        </ChartCard>
      </div>
    )
  }
  return null
}

const sectionVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
} as const;

export function LessonContent({
  content,
  lessonId,
  title,
  slug,
  description,
  levelColor,
}: LessonContentProps) {
  const [exerciseAnswer, setExerciseAnswer] = useState<number | null>(null)
  const [exerciseSubmitted, setExerciseSubmitted] = useState(false)
  const [completing, setCompleting] = useState(false)

  const exercise = content.exercise
  const primaryChart = getChartForSlug(slug)
  const secondaryChart = getSecondaryChartForSlug(slug)
  const visualConfig: LessonVisualConfig | undefined = slug
    ? getLessonVisualConfig(slug)
    : undefined

  const accentColor = visualConfig?.accentColor || levelColor || undefined

  const handleExerciseSubmit = () => {
    if (exerciseAnswer !== null) setExerciseSubmitted(true)
  }

  const handleComplete = async () => {
    if (!lessonId) return
    setCompleting(true)
    try {
      await completeLesson(lessonId)
    } catch {
      // silent
    } finally {
      setCompleting(false)
    }
  }

  const explanationParagraphs = content.explanation
    .split("\n\n")
    .filter((p) => p.trim().length > 0)

  return (
    <div className="flex flex-col gap-8">
      {/* 1. HERO VISUAL — Image or Chart */}
      <AnimatePresence>
        {visualConfig?.heroVisual?.type === "image" && visualConfig.heroVisual.imageUrl && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <LessonImageBlock
              src={visualConfig.heroVisual.imageUrl}
              alt={visualConfig.heroVisual.alt || visualConfig.heroVisual.title}
              title={visualConfig.heroVisual.title}
              caption={visualConfig.heroVisual.caption}
              accentColor={accentColor}
              priority
            />
          </motion.div>
        )}
        {visualConfig?.heroVisual && visualConfig.heroVisual.type !== "image" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <LessonHeroIllustration
              title={visualConfig.heroVisual.title}
              caption={visualConfig.heroVisual.caption}
              visualType={visualConfig.heroVisual.type}
              accentColor={accentColor}
            >
              {primaryChart}
            </LessonHeroIllustration>
          </motion.div>
        )}
      </AnimatePresence>

      {/* If no hero visual but we have a chart, show it prominently */}
      {!visualConfig?.heroVisual && primaryChart && (
        <motion.div
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <ChartCard
            title={title || "Visualisation"}
            description={description || "Schéma pédagogique associé à cette leçon"}
          >
            <div className="py-2">{primaryChart}</div>
          </ChartCard>
        </motion.div>
      )}

      {/* 2. OBJECTIVE */}
      {visualConfig?.objective && (
        <motion.div
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 px-5 py-4">
            <Target className="mt-0.5 size-5 shrink-0 text-primary" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                Objectif pédagogique
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                {visualConfig.objective}
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* 3. INTRODUCTION */}
      <motion.div
        custom={2}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <div className="relative rounded-xl border border-slate-800/50 bg-gradient-to-br from-slate-900/80 to-slate-950/80 px-6 py-6 md:px-8 md:py-7">
          <div
            className="absolute left-0 top-0 h-full w-1 rounded-l-xl"
            style={{ backgroundColor: accentColor || "hsl(215 80% 60%)" }}
          />
          <p className="text-sm leading-relaxed text-foreground/90 md:text-base md:leading-relaxed">
            {content.introduction}
          </p>
        </div>
      </motion.div>

      {/* 4. PRIMARY CHART (if not shown in hero) */}
      {visualConfig?.heroVisual && primaryChart && (
        <motion.div
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <ChartCard title="En pratique sur un graphique" description="Observe ce schéma en lien avec la leçon">
            <div className="py-2">{primaryChart}</div>
          </ChartCard>
        </motion.div>
      )}

      {/* 5. EXPLANATION SECTION */}
      <motion.div
        custom={4}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
        className="space-y-5"
      >
        <div className="flex items-center gap-2">
          <div
            className="flex h-8 w-8 items-center justify-center rounded-lg"
            style={{ backgroundColor: accentColor ? `${accentColor}20` : "hsl(225 15% 18%)" }}
          >
            <Eye className="size-4" style={{ color: accentColor || "hsl(215 80% 70%)" }} />
          </div>
          <h2 className="text-lg font-bold md:text-xl">Comprendre la notion</h2>
        </div>

        <div className="space-y-4">
          {explanationParagraphs.map((paragraph, idx) => (
            <motion.p
              key={idx}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-sm leading-relaxed text-foreground/85 md:text-base md:leading-relaxed"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
      </motion.div>

      {/* 6. INLINE VISUALS */}
      {visualConfig && visualConfig.inlineVisuals.length > 0 && (
        <motion.div
          custom={5}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <LessonVisualGallery
            visuals={visualConfig.inlineVisuals}
            accentColor={accentColor}
            columns={visualConfig.inlineVisuals.length > 2 ? 2 : 1}
          />
        </motion.div>
      )}

      {/* 7. ANALOGY */}
      <motion.div
        custom={6}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <Card className="overflow-hidden border-blue-500/15 bg-gradient-to-br from-blue-500/[0.07] to-slate-950/60">
          <CardHeader className="flex flex-row items-center gap-2 pb-3 pt-5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/15">
              <Lightbulb className="size-4 text-blue-400" />
            </div>
            <CardTitle className="text-sm font-semibold text-blue-400 md:text-base">
              Analogie simple
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-5">
            <p className="text-sm leading-relaxed text-foreground/85 md:text-base">
              {content.analogy}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* 8. EXAMPLE */}
      <motion.div
        custom={7}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <Card className="overflow-hidden border-amber-500/15 bg-gradient-to-br from-amber-500/[0.07] to-slate-950/60">
          <CardHeader className="flex flex-row items-center gap-2 pb-3 pt-5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15">
              <Zap className="size-4 text-amber-400" />
            </div>
            <CardTitle className="text-sm font-semibold text-amber-400 md:text-base">
              Exemple concret
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-5">
            <p className="text-sm leading-relaxed text-foreground/85 md:text-base">
              {content.example}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* 9. SECONDARY CHART */}
      {secondaryChart && (
        <motion.div
          custom={8}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="size-5 text-primary" />
              <h3 className="font-semibold">Pour aller plus loin</h3>
            </div>
            {secondaryChart}
          </div>
        </motion.div>
      )}

      <Separator className="opacity-50" />

      {/* 10. KEY TAKEAWAY */}
      <motion.div
        custom={9}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <Card className="overflow-hidden border-emerald-500/20 bg-gradient-to-br from-emerald-500/[0.08] to-slate-950/60 shadow-lg shadow-emerald-500/5">
          <CardHeader className="flex flex-row items-center gap-2 pb-3 pt-5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/15">
              <Star className="size-4 text-emerald-400" />
            </div>
            <CardTitle className="text-sm font-semibold text-emerald-400 md:text-base">
              À retenir absolument
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-5">
            <p className="text-base font-medium leading-relaxed text-foreground/95 md:text-lg">
              {content.keyTakeaway}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* 11. COMMON MISTAKE */}
      <motion.div
        custom={10}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <Card className="overflow-hidden border-amber-500/20 bg-gradient-to-br from-amber-500/[0.07] to-slate-950/60">
          <CardHeader className="flex flex-row items-center gap-2 pb-3 pt-5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/15">
              <AlertTriangle className="size-4 text-amber-400" />
            </div>
            <CardTitle className="text-sm font-semibold text-amber-400 md:text-base">
              Erreur fréquente à éviter
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-5">
            <p className="text-sm leading-relaxed text-foreground/85 md:text-base">
              {content.commonMistake}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* 12. SUMMARY */}
      <motion.div
        custom={11}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={sectionVariants}
      >
        <Card className="overflow-hidden border-slate-700/40 bg-gradient-to-br from-slate-900/60 to-slate-950/60">
          <CardHeader className="flex flex-row items-center gap-2 pb-3 pt-5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-700/30">
              <BookOpen className="size-4 text-slate-300" />
            </div>
            <CardTitle className="text-sm font-semibold text-slate-300 md:text-base">
              Résumé de la leçon
            </CardTitle>
          </CardHeader>
          <CardContent className="pb-5">
            <p className="text-sm leading-relaxed text-foreground/80 md:text-base">
              {content.summary}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* 13. SUMMARY VISUALS */}
      {visualConfig && visualConfig.summaryVisuals.length > 0 && (
        <motion.div
          custom={12}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <LessonVisualGallery
            visuals={visualConfig.summaryVisuals}
            accentColor={accentColor}
          />
        </motion.div>
      )}

      <Separator className="opacity-50" />

      {/* 14. EXERCISE */}
      {exercise && (
        <motion.div
          custom={13}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <Card className="overflow-hidden border-primary/20 shadow-lg">
            <CardHeader className="flex flex-row items-center gap-2 pb-3 pt-5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15">
                <Dumbbell className="size-4 text-primary" />
              </div>
              <CardTitle className="text-base font-semibold md:text-lg">
                Teste tes connaissances
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5 pb-6">
              <p className="text-sm font-medium md:text-base">
                {exercise.question}
              </p>

              <div className="grid gap-2.5">
                {exercise.options.map((option: string, index: number) => {
                  const isSelected = exerciseAnswer === index
                  const isCorrect = exercise.correctAnswer === index
                  const showCorrect = exerciseSubmitted && isCorrect
                  const showIncorrect =
                    exerciseSubmitted && isSelected && !isCorrect

                  return (
                    <motion.button
                      key={index}
                      whileTap={!exerciseSubmitted ? { scale: 0.98 } : undefined}
                      onClick={() =>
                        !exerciseSubmitted && setExerciseAnswer(index)
                      }
                      disabled={exerciseSubmitted}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border p-4 text-left text-sm transition-all md:p-5 md:text-base",
                        showCorrect &&
                          "border-emerald-500/50 bg-emerald-500/10 shadow-sm shadow-emerald-500/10",
                        showIncorrect &&
                          "border-rose-500/50 bg-rose-500/10 shadow-sm shadow-rose-500/10",
                        isSelected &&
                          !exerciseSubmitted &&
                          "border-primary bg-primary/10 shadow-sm shadow-primary/10",
                        !isSelected &&
                          !exerciseSubmitted &&
                          "border-slate-800/60 bg-slate-950/40 hover:border-primary/40 hover:bg-primary/5"
                      )}
                    >
                      {showCorrect ? (
                        <CheckCircle className="size-5 shrink-0 text-emerald-400" />
                      ) : showIncorrect ? (
                        <AlertTriangle className="size-5 shrink-0 text-rose-400" />
                      ) : (
                        <div
                          className={cn(
                            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-colors",
                            isSelected
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-slate-600 text-slate-400"
                          )}
                        >
                          {String.fromCharCode(65 + index)}
                        </div>
                      )}
                      <span className="font-medium">{option}</span>
                      {showCorrect && (
                        <Badge
                          variant="secondary"
                          className="ml-auto shrink-0 bg-emerald-500/15 text-emerald-400"
                        >
                          Correct
                        </Badge>
                      )}
                    </motion.button>
                  )
                })}
              </div>

              {!exerciseSubmitted ? (
                <Button
                  onClick={handleExerciseSubmit}
                  disabled={exerciseAnswer === null}
                  className="w-full gap-2 text-base"
                  size="lg"
                >
                  <ChevronRight className="size-4" />
                  Vérifier ma réponse
                </Button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "rounded-xl border p-5 text-sm md:text-base",
                    exerciseAnswer === exercise.correctAnswer
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                      : "border-rose-500/30 bg-rose-500/10 text-rose-400"
                  )}
                >
                  <div className="flex items-start gap-3">
                    {exerciseAnswer === exercise.correctAnswer ? (
                      <CheckCircle className="mt-0.5 size-5 shrink-0" />
                    ) : (
                      <AlertTriangle className="mt-0.5 size-5 shrink-0" />
                    )}
                    <div>
                      <p className="font-semibold">
                        {exerciseAnswer === exercise.correctAnswer
                          ? "Bonne réponse !"
                          : "Pas tout à fait..."}
                      </p>
                      <p className="mt-1 leading-relaxed opacity-90">
                        {exercise.explanation}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* 15. COMPLETE BUTTON */}
      {lessonId && (
        <motion.div
          custom={14}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={sectionVariants}
        >
          <Button
            onClick={handleComplete}
            disabled={completing}
            className="w-full gap-2 py-6 text-base shadow-lg shadow-primary/20"
            size="lg"
          >
            <CheckCircle className="size-5" />
            {completing ? "Enregistrement..." : "Marquer cette leçon comme terminée"}
          </Button>
        </motion.div>
      )}
    </div>
  )
}

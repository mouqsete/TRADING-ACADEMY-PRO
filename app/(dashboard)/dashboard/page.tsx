import { createClient } from '@/lib/supabase/server'
import { PremiumStatCard } from '@/components/ui-premium/PremiumStatCard'
import { GradientOrb } from '@/components/ui-premium/GradientOrb'
import { FuturisticBackground } from '@/components/ui-premium/FuturisticBackground'
import { GlowCard } from '@/components/ui-premium/GlowCard'
import { NeonDivider } from '@/components/ui-premium/NeonDivider'
import { CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import {
  Flame,
  BookOpen,
  Target,
  Zap,
  ArrowRight,
  Award,
  CalendarCheck,
  Lightbulb,
  TrendingUp,
  Trophy,
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { Lesson, LearningLevel, LessonProgress, Badge as BadgeType } from '@/types'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-8">
        <p className="text-muted-foreground">Connecte-toi pour voir ton tableau de bord.</p>
        <Link href="/login" className={cn(buttonVariants())}>Se connecter</Link>
      </div>
    )
  }

  const { data: profile } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: levels } = await supabase
    .from('learning_levels')
    .select('*')
    .order('order_index')

  const { data: lessons } = await supabase
    .from('lessons')
    .select('*')
    .order('order_index')

  const { data: progress } = await supabase
    .from('lesson_progress')
    .select('*')
    .eq('user_id', user.id)

  const { data: badges } = await supabase
    .from('badges')
    .select('*')

  const { data: userBadgesRaw } = await supabase
    .from('user_badges')
    .select('badge_id')
    .eq('user_id', user.id)

  const userBadges = (userBadgesRaw || []) as { badge_id: string }[]
  const earnedBadgeIds = new Set(userBadges.map((ub) => ub.badge_id))
  const earnedBadges = (badges || []).filter((b) => earnedBadgeIds.has(b.id))
  const allBadges = badges || []

  const completedProgress = (progress || []).filter((p: LessonProgress) => p.completed)
  const totalLessonsCount = (lessons || []).length
  const lessonsCompletedCount = completedProgress.length

  const averageScore =
    completedProgress.length > 0
      ? Math.round(
          completedProgress.reduce((sum: number, p: LessonProgress) => sum + (p.score || 0), 0) /
            completedProgress.length
        )
      : 0

  const levelMap = new Map((levels || []).map((l: LearningLevel) => [l.id, l]))
  const completedLessonIds = new Set(completedProgress.map((p: LessonProgress) => p.lesson_id))

  let nextLesson: { levelTitle: string; levelColor: string; lesson: Lesson } | null = null
  for (const level of (levels || []).sort(
    (a: LearningLevel, b: LearningLevel) => a.order_index - b.order_index
  )) {
    const levelLessons = (lessons || [])
      .filter((l: Lesson) => l.level_id === level.id)
      .sort((a: Lesson, b: Lesson) => a.order_index - b.order_index)
    for (const lesson of levelLessons) {
      if (!completedLessonIds.has(lesson.id)) {
        nextLesson = { levelTitle: level.title, levelColor: level.color, lesson }
        break
      }
    }
    if (nextLesson) break
  }

  const recentLessons = [...completedProgress]
    .sort(
      (a, b) =>
        new Date(b.completed_at || 0).getTime() - new Date(a.completed_at || 0).getTime()
    )
    .slice(0, 5)
    .map((p) => {
      const lesson = (lessons || []).find((l: Lesson) => l.id === p.lesson_id)
      const level = levelMap.get(lesson?.level_id || '')
      return lesson
        ? {
            ...lesson,
            levelTitle: level?.title || 'Niveau',
            levelColor: level?.color || '',
            completed: p.completed,
            score: p.score,
          }
        : null
    })
    .filter(Boolean)

  const streakDays = profile?.streak_days || 0
  const progressPercent = totalLessonsCount > 0 ? Math.round((lessonsCompletedCount / totalLessonsCount) * 100) : 0

  return (
    <div className="flex flex-col gap-6 p-4 md:p-8">
      {/* Hero Welcome */}
      <FuturisticBackground variant="minimal" intensity="strong" className="relative overflow-hidden rounded-2xl">
        <GradientOrb color="cyan" size="lg" opacity={0.1} position="top-right" />
        <GradientOrb color="violet" size="md" opacity={0.06} position="bottom-left" />
        <div className="relative z-10 p-6 md:p-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3 py-1">
                <Zap className="size-3.5 text-cyan-400" />
                <span className="text-xs font-medium text-cyan-400">
                  {streakDays > 0 ? `${streakDays} jours de série` : 'Prêt à commencer'}
                </span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                Bonjour {profile?.full_name || 'trader'} !
              </h1>
              <p className="mt-1 text-muted-foreground">
                Voici un aperçu de ton parcours d&apos;apprentissage.
              </p>
            </div>
            <div className="hidden items-center justify-center md:flex">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary shadow-lg shadow-cyan-500/20">
                <TrendingUp className="size-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </FuturisticBackground>

      {/* Row 1: Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <PremiumStatCard
          title="Niveau actuel"
          value={profile?.level || 'Débutant'}
          subtitle="Continue comme ça !"
          icon={<Zap className="size-5" />}
          color="amber"
        />
        <div className="group relative overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-5 shadow-lg shadow-black/20 transition-all duration-300 hover:border-white/[0.1] hover:shadow-xl hover:shadow-black/30 hover:shadow-[0_0_20px_hsl(160_64%_45%/0.08)]">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-emerald-500/10 p-2.5 text-emerald-400">
              <TrendingUp className="size-5" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Progression</span>
              <span className="text-2xl font-bold tracking-tight text-emerald-400">{progressPercent}%</span>
              <span className="text-xs text-muted-foreground">{lessonsCompletedCount} / {totalLessonsCount} leçons</span>
            </div>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        <PremiumStatCard
          title="Leçons terminées"
          value={`${lessonsCompletedCount} / ${totalLessonsCount}`}
          subtitle={`${progressPercent}% du parcours`}
          icon={<BookOpen className="size-5" />}
          color="cyan"
        />
        <PremiumStatCard
          title="Score moyen"
          value={`${averageScore}%`}
          subtitle="Sur les quiz et exercices"
          icon={<Target className="size-5" />}
          color="violet"
        />
      </div>

      {/* Row 2: Streak + Next Lesson */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <GlowCard glowColor="amber" borderGradient className="p-0">
          <div className="p-5">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 shadow-[0_0_20px_hsl(40_92%_56%/0.1)]">
                <Flame className="size-7 text-amber-400" />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="text-3xl font-bold tracking-tight">{streakDays} jours</span>
                <span className="text-sm text-muted-foreground">
                  {streakDays > 0
                    ? 'Bravo, tu maintiens ta régularité !'
                    : "Reviens demain pour démarrer ta série !"}
                </span>
              </div>
            </div>
          </div>
        </GlowCard>

        {nextLesson ? (
          <GlowCard glowColor="cyan" borderGradient className="p-0">
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                <Badge
                  variant="secondary"
                  style={{
                    backgroundColor: `${nextLesson.levelColor}20`,
                    color: nextLesson.levelColor,
                    borderColor: `${nextLesson.levelColor}30`,
                  }}
                >
                  {nextLesson.levelTitle}
                </Badge>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <BookOpen className="size-3" />
                  {nextLesson.lesson.estimated_minutes} min
                </span>
              </div>
              <h3 className="text-base font-semibold">{nextLesson.lesson.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{nextLesson.lesson.description}</p>
              <Link
                href={`/lesson/${nextLesson.lesson.slug}`}
                className={cn(buttonVariants({ size: 'sm' }), 'mt-4 gap-1.5 gradient-primary border-0 text-white shadow-lg shadow-cyan-500/20')}
              >
                Continuer <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </GlowCard>
        ) : (
          <GlowCard glowColor="emerald" borderGradient className="p-0">
            <CardContent className="flex flex-col items-center justify-center gap-2 py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500/20 to-green-500/10">
                <Trophy className="size-7 text-emerald-400" />
              </div>
              <p className="text-sm font-semibold">Parcours terminé !</p>
              <p className="text-xs text-muted-foreground">
                Tu as complété toutes les leçons disponibles.
              </p>
            </CardContent>
          </GlowCard>
        )}
      </div>

      <NeonDivider color="gradient" />

      {/* Row 3: Recent Activity + Objectives */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2 overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] shadow-lg shadow-black/20">
          <div className="p-5 pb-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10">
                  <BookOpen className="size-4 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-base font-semibold">Activité récente</h3>
                  <p className="text-xs text-muted-foreground">Tes 5 dernières leçons</p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5 flex flex-col gap-2">
            {recentLessons.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04]">
                  <BookOpen className="size-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Aucune leçon terminée. Commence ton parcours !
                </p>
              </div>
            ) : (
              recentLessons.map((lesson) => (
                <div
                  key={(lesson as Lesson & { levelTitle: string }).id}
                  className="flex items-center gap-3 rounded-lg border border-white/[0.04] bg-white/[0.02] p-3 transition-colors hover:bg-white/[0.04]"
                >
                  <div
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: (lesson as Lesson & { levelColor: string }).levelColor || 'hsl(199,89%,48%)' }}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {(lesson as Lesson & { levelTitle: string }).title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {(lesson as Lesson & { levelTitle: string }).levelTitle}
                    </p>
                  </div>
                  {(lesson as Lesson & { score: number }).score !== undefined && (lesson as Lesson & { score: number }).score !== null && (
                    <Badge variant="secondary" className="text-xs shrink-0">
                      {(lesson as Lesson & { score: number }).score}%
                    </Badge>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-5 shadow-lg shadow-black/20">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10">
                <CalendarCheck className="size-4 text-cyan-400" />
              </div>
              <h3 className="text-base font-semibold">Objectif du jour</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Terminer une leçon pour avancer dans ton parcours.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-5 shadow-lg shadow-black/20">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-500/10">
                <Lightbulb className="size-4 text-amber-400" />
              </div>
              <h3 className="text-base font-semibold">Révision rapide</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Revois les concepts de base du niveau actuel pour renforcer tes fondations.
            </p>
            <Link
              href="/academy"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'mt-3 inline-flex border-white/[0.1] hover:border-white/[0.2]'
              )}
            >
              Voir le parcours
            </Link>
          </div>
        </div>
      </div>

      {/* Row 4: Badges */}
      <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] shadow-lg shadow-black/20">
        <div className="p-5 pb-0">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10">
              <Award className="size-4 text-violet-400" />
            </div>
            <div>
              <h3 className="text-base font-semibold">Badges</h3>
              <p className="text-xs text-muted-foreground">
                {earnedBadges.length} / {allBadges.length} badges débloqués
              </p>
            </div>
          </div>
        </div>
        <div className="p-5">
          {earnedBadges.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/[0.04]">
                <Award className="size-6 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">
                Aucun badge pour le moment. Continue tes leçons pour en débloquer !
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {earnedBadges.map((badge: BadgeType) => (
                <div key={badge.id} className="flex flex-col items-center gap-1.5 rounded-lg border border-white/[0.04] bg-white/[0.02] p-3 text-center">
                  <div className="text-2xl">🏆</div>
                  <span className="text-xs font-medium">{badge.title}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
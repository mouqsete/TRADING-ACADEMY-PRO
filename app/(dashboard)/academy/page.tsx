import { createClient } from '@/lib/supabase/server'
import { Roadmap } from '@/components/academy/roadmap'
import type { LearningLevel, Lesson, LessonProgress } from '@/types'
import { GraduationCap, Layers, BookOpen, CheckCircle, Flame } from 'lucide-react'
import { GradientOrb } from '@/components/ui-premium/GradientOrb'
import { FuturisticBackground } from '@/components/ui-premium/FuturisticBackground'

export default async function AcademyPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: levels } = await supabase
    .from('learning_levels')
    .select('*')
    .order('order_index')

  const { data: lessons } = await supabase
    .from('lessons')
    .select('*')
    .order('order_index')

  const { data: progress } = user
    ? await supabase.from('lesson_progress').select('*').eq('user_id', user.id)
    : { data: [] }

  let profileData: { level?: string; streak_days?: number } | null = null
  if (user) {
    const { data } = await supabase.from('user_profiles').select('level, streak_days').eq('id', user.id).single()
    profileData = data as { level?: string; streak_days?: number } | null
  }

  const levelsData = (levels || []) as LearningLevel[]
  const lessonsData = (lessons || []) as Lesson[]
  const progressData = (progress || []) as LessonProgress[]

  const completedLessonIds = new Set(
    progressData.filter((p) => p.completed).map((p) => p.lesson_id)
  )

  const totalLevels = levelsData.length
  const totalLessons = lessonsData.length
  const completedLessons = completedLessonIds.size
  const currentStreak = profileData?.streak_days || 0

  const userProgress = {
    currentLevel: profileData?.level || levelsData[0]?.title || '',
    completedLessons: Array.from(completedLessonIds),
    totalLessons: lessonsData.length,
  }

  return (
    <div className="flex flex-col gap-6 p-4 md:p-8">
      {/* Hero */}
      <FuturisticBackground variant="minimal" intensity="strong" className="relative overflow-hidden rounded-2xl">
        <GradientOrb color="violet" size="lg" opacity={0.1} position="top-right" />
        <GradientOrb color="cyan" size="md" opacity={0.06} position="bottom-left" />
        <div className="relative z-10 p-6 md:p-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/5 px-3 py-1">
                <GraduationCap className="size-3.5 text-violet-400" />
                <span className="text-xs font-medium text-violet-400">Parcours complet</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Académie</h1>
              <p className="mt-1 max-w-lg text-sm text-muted-foreground md:text-base">
                Maîtrise les marchés étape par étape. Chaque leçon te rapproche de la rentabilité.
              </p>
            </div>
            <div className="hidden items-center justify-center md:flex">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-purple-500/10 shadow-[0_0_20px_hsl(263_70%_58%/0.15)]">
                <GraduationCap className="size-8 text-violet-400" />
              </div>
            </div>
          </div>
        </div>
      </FuturisticBackground>

      {/* Stats bar */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <div className="group overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-4 shadow-lg shadow-black/20 transition-all duration-300 hover:border-white/[0.1] hover:shadow-[0_0_30px_hsl(199_89%_48%/0.08)]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/10">
              <Layers className="size-4 text-cyan-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Niveaux</p>
              <p className="text-lg font-bold">{totalLevels}</p>
            </div>
          </div>
        </div>
        <div className="group overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-4 shadow-lg shadow-black/20 transition-all duration-300 hover:border-white/[0.1] hover:shadow-[0_0_30px_hsl(160_64%_45%/0.08)]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/10">
              <BookOpen className="size-4 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Leçons</p>
              <p className="text-lg font-bold">{totalLessons}</p>
            </div>
          </div>
        </div>
        <div className="group overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-4 shadow-lg shadow-black/20 transition-all duration-300 hover:border-white/[0.1] hover:shadow-[0_0_30px_hsl(40_92%_56%/0.08)]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
              <CheckCircle className="size-4 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Terminées</p>
              <p className="text-lg font-bold">{completedLessons}</p>
            </div>
          </div>
        </div>
        <div className="group overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-4 shadow-lg shadow-black/20 transition-all duration-300 hover:border-white/[0.1] hover:shadow-[0_0_30px_hsl(40_92%_56%/0.08)]">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/10">
              <Flame className="size-4 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Série</p>
              <p className="text-lg font-bold">{currentStreak}j</p>
            </div>
          </div>
        </div>
      </div>

      {levelsData.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed py-12">
          <p className="text-sm text-muted-foreground">
            Le parcours est en cours de préparation. Reviens bientôt !
          </p>
        </div>
      ) : (
        <Roadmap
          levels={levelsData}
          lessons={lessonsData}
          userProgress={userProgress}
        />
      )}
    </div>
  )
}
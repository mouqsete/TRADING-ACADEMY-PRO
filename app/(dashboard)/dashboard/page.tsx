import { createClient } from '@/lib/supabase/server';
import { StatCard } from '@/components/dashboard/stat-card';
import { ProgressCard } from '@/components/dashboard/progress-card';
import { LessonCard } from '@/components/dashboard/lesson-card';
import { BadgeCard } from '@/components/dashboard/badge-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button, buttonVariants } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Flame,
  BookOpen,
  Target,
  Zap,
  ArrowRight,
  Dumbbell,
  Award,
  CalendarCheck,
  Lightbulb,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import type { Lesson, LearningLevel, LessonProgress, Badge as BadgeType } from '@/types';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 p-8">
        <p className="text-muted-foreground">Connecte-toi pour voir ton tableau de bord.</p>
        <Link href="/login" className={cn(buttonVariants())}>
          Se connecter
        </Link>
      </div>
    );
  }

  const { data: profile } = await supabase
    .from('user_profiles')
    .select('*')
    .eq('id', user.id)
    .single();

  const { data: levels } = await supabase
    .from('learning_levels')
    .select('*')
    .order('order_index');

  const { data: lessons } = await supabase
    .from('lessons')
    .select('*')
    .order('order_index');

  const { data: progress } = await supabase
    .from('lesson_progress')
    .select('*')
    .eq('user_id', user.id);

  const { data: badges } = await supabase
    .from('badges')
    .select('*');

  const { data: userBadgesRaw } = await supabase
    .from('user_badges')
    .select('badge_id')
    .eq('user_id', user.id);

  const userBadges = (userBadgesRaw || []) as { badge_id: string }[];
  const earnedBadgeIds = new Set(userBadges.map((ub) => ub.badge_id));
  const earnedBadges = (badges || []).filter((b) => earnedBadgeIds.has(b.id));
  const allBadges = badges || [];

  const completedProgress = (progress || []).filter((p: LessonProgress) => p.completed);
  const totalLessonsCount = (lessons || []).length;
  const lessonsCompletedCount = completedProgress.length;

  const averageScore =
    completedProgress.length > 0
      ? Math.round(
          completedProgress.reduce((sum: number, p: LessonProgress) => sum + (p.score || 0), 0) /
            completedProgress.length
        )
      : 0;

  const levelMap = new Map((levels || []).map((l: LearningLevel) => [l.id, l]));
  const completedLessonIds = new Set(completedProgress.map((p: LessonProgress) => p.lesson_id));

  let nextLesson: { levelTitle: string; levelColor: string; lesson: Lesson } | null = null;
  for (const level of (levels || []).sort(
    (a: LearningLevel, b: LearningLevel) => a.order_index - b.order_index
  )) {
    const levelLessons = (lessons || [])
      .filter((l: Lesson) => l.level_id === level.id)
      .sort((a: Lesson, b: Lesson) => a.order_index - b.order_index);
    for (const lesson of levelLessons) {
      if (!completedLessonIds.has(lesson.id)) {
        nextLesson = { levelTitle: level.title, levelColor: level.color, lesson };
        break;
      }
    }
    if (nextLesson) break;
  }

  const recentLessons = [...completedProgress]
    .sort(
      (a, b) =>
        new Date(b.completed_at || 0).getTime() - new Date(a.completed_at || 0).getTime()
    )
    .slice(0, 5)
    .map((p) => {
      const lesson = (lessons || []).find((l: Lesson) => l.id === p.lesson_id);
      const level = levelMap.get(lesson?.level_id || '');
      return lesson
        ? {
            ...lesson,
            levelTitle: level?.title || 'Niveau',
            levelColor: level?.color || '',
            completed: p.completed,
            score: p.score,
          }
        : null;
    })
    .filter(Boolean);

  const streakDays = profile?.streak_days || 0;
  const currentLevel = (levels || []).find((l: LearningLevel) => l.title === profile?.level);

  return (
    <div className="flex flex-col gap-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Bonjour {profile?.full_name || 'trader'} ! Prêt à progresser aujourd&apos;hui ?
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Voici un aperçu de ton parcours d&apos;apprentissage.
        </p>
      </div>

      {/* Row 1: Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Niveau actuel"
          value={profile?.level || 'Débutant'}
          subtitle="Continue comme ça !"
          icon={<Zap className="size-5" />}
          color="bg-amber-500/10 text-amber-400"
        />
        <ProgressCard
          title="Progression globale"
          current={lessonsCompletedCount}
          total={totalLessonsCount}
        />
        <StatCard
          title="Leçons terminées"
          value={`${lessonsCompletedCount} / ${totalLessonsCount}`}
          subtitle={`${totalLessonsCount > 0 ? Math.round((lessonsCompletedCount / totalLessonsCount) * 100) : 0}% du parcours`}
          icon={<BookOpen className="size-5" />}
          color="bg-emerald-500/10 text-emerald-400"
        />
        <StatCard
          title="Score moyen"
          value={`${averageScore}%`}
          subtitle="Sur les quiz et exercices"
          icon={<Target className="size-5" />}
          color="bg-blue-500/10 text-blue-400"
        />
      </div>

      {/* Row 2: Streak + Next Lesson */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="gradient-card">
          <CardContent className="flex items-center gap-4 pt-6">
            <div className="rounded-full bg-orange-500/10 p-3 text-orange-400">
              <Flame className="size-8" />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-3xl font-bold">{streakDays} jours</span>
              <span className="text-sm text-muted-foreground">
                {streakDays > 0
                  ? 'Bravo, tu maintiens ta régularité ! 🔥'
                  : "Reviens demain pour démarrer ta série !"}
              </span>
            </div>
          </CardContent>
        </Card>

        {nextLesson ? (
          <Card className="gradient-card">
            <CardHeader>
              <div className="flex items-center justify-between">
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
              <CardTitle className="text-base">{nextLesson.lesson.title}</CardTitle>
              <CardDescription>{nextLesson.lesson.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href={`/lesson/${nextLesson.lesson.slug}`}
                className={cn(buttonVariants({ size: 'sm' }), 'gap-1')}
              >
                Continuer <ArrowRight className="size-4" />
              </Link>
            </CardContent>
          </Card>
        ) : (
          <Card className="gradient-card">
            <CardContent className="flex flex-col items-center justify-center gap-2 py-8 text-center">
              <Award className="size-8 text-muted-foreground" />
              <p className="text-sm font-medium">Parcours terminé !</p>
              <p className="text-xs text-muted-foreground">
                Tu as complété toutes les leçons disponibles.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Row 3: Recent Activity + Objectives */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="gradient-card lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Activité récente</CardTitle>
            <CardDescription>Tes 5 dernières leçons</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {recentLessons.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 py-6 text-center">
                <Dumbbell className="size-6 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Aucune leçon terminée pour le moment. Commence ton parcours !
                </p>
              </div>
            ) : (
              recentLessons.map((lesson: any) => (
                <LessonCard
                  key={lesson.id}
                  lesson={lesson}
                  levelTitle={lesson.levelTitle}
                  levelColor={lesson.levelColor}
                  completed={lesson.completed}
                />
              ))
            )}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <Card className="gradient-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <CalendarCheck className="size-5 text-primary" />
                Objectif du jour
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Terminer une leçon pour avancer dans ton parcours.
              </p>
            </CardContent>
          </Card>

          <Card className="gradient-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Lightbulb className="size-5 text-amber-400" />
                Révision rapide
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Revois les concepts de base du niveau actuel pour renforcer tes fondations.
              </p>
              <Link
                href="/academy"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'sm' }),
                  'mt-3 inline-flex'
                )}
              >
                Voir le parcours
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Row 4: Badges */}
      <Card className="gradient-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Award className="size-5 text-primary" />
            Badges
          </CardTitle>
          <CardDescription>
            {earnedBadges.length} / {allBadges.length} badges débloqués
          </CardDescription>
        </CardHeader>
        <CardContent>
          {earnedBadges.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-6 text-center">
              <Award className="size-6 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                Aucun badge pour le moment. Continue tes leçons pour en débloquer !
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {earnedBadges.map((badge: BadgeType) => (
                <BadgeCard key={badge.id} badge={badge} earned />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

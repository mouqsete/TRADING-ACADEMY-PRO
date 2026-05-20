import Link from "next/link"
import { notFound } from "next/navigation"
import { Clock, CheckCircle, GraduationCap, ArrowLeft, ArrowRight, BookOpen } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { getLessonBySlug, getLessonNavigation } from "@/lib/data/lessons"
import { LessonContent } from "@/components/lessons/lesson-content"
import { LessonNavigation } from "@/components/lessons/lesson-navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GradientOrb } from "@/components/ui-premium/GradientOrb"
import { FuturisticBackground } from "@/components/ui-premium/FuturisticBackground"

interface LessonPageProps {
  params: Promise<{ slug: string }>
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { slug } = await params
  const lesson = await getLessonBySlug(slug)

  if (!lesson) {
    notFound()
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  let isCompleted = false
  if (user) {
    const { data: progress } = await supabase
      .from("lesson_progress")
      .select("completed")
      .eq("user_id", user.id)
      .eq("lesson_id", lesson.id)
      .single()
    isCompleted = progress?.completed ?? false
  }

  const navigation = await getLessonNavigation(slug)

  return (
    <div className="flex flex-col p-4 md:p-8">
      <div className="mx-auto w-full max-w-4xl flex-col gap-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link
            href="/academy"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Académie
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <Link
            href={`/academy?level=${lesson.levelSlug}`}
            className="transition-colors hover:text-foreground"
          >
            {lesson.levelTitle}
          </Link>
          <span className="text-muted-foreground/40">/</span>
          <span className="truncate font-medium text-foreground">
            {lesson.title}
          </span>
        </nav>

        {/* Header */}
        <FuturisticBackground variant="minimal" intensity="medium" className="relative overflow-hidden rounded-2xl border border-white/[0.06] mb-8">
          <GradientOrb color="cyan" size="md" opacity={0.08} position="top-right" />
          <div className="relative z-10 p-6 md:p-8">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <Badge
                className="gap-1 border-0 font-medium"
                style={{
                  backgroundColor: `${lesson.levelColor}25`,
                  color: lesson.levelColor,
                }}
              >
                <GraduationCap className="size-3" />
                {lesson.levelTitle}
              </Badge>
              <Badge variant="secondary" className="gap-1 border-white/[0.06] bg-white/[0.04]">
                <Clock className="size-3" />
                {lesson.estimated_minutes} min
              </Badge>
              {isCompleted && (
                <Badge
                  className="gap-1 border-0 bg-emerald-500 text-white"
                >
                  <CheckCircle className="size-3" />
                  Terminé
                </Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
              {lesson.title}
            </h1>
            <p className="mt-2 text-muted-foreground">{lesson.description}</p>
          </div>
        </FuturisticBackground>

        {/* Content */}
        <div className="rounded-xl border border-white/[0.04] bg-white/[0.01] p-1">
          <LessonContent
            content={lesson.content}
            lessonId={!isCompleted ? lesson.id : undefined}
            title={lesson.title}
            slug={slug}
            description={lesson.description}
            levelColor={lesson.levelColor}
          />
        </div>

        {/* Quiz link */}
        {lesson.quizId && (
          <div className="mt-8 overflow-hidden rounded-xl border border-violet-500/20 bg-gradient-to-br from-violet-500/5 to-transparent">
            <div className="p-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10">
                  <BookOpen className="size-5 text-violet-400" />
                </div>
                <div>
                  <h3 className="font-semibold">Quiz disponible</h3>
                  <p className="text-sm text-muted-foreground">Teste tes connaissances sur cette leçon</p>
                </div>
              </div>
              <Link href={`/quiz/${lesson.quizId}`} className="w-full sm:w-auto">
                <Button className="w-full gap-2 gradient-violet border-0 text-white shadow-lg shadow-violet-500/20">
                  Passer le quiz
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8">
          <LessonNavigation
            prevLesson={navigation.prevLesson}
            nextLesson={navigation.nextLesson}
          />
        </div>
      </div>
    </div>
  )
}
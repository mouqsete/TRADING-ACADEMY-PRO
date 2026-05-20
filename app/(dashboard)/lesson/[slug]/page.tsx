import Link from "next/link"
import { notFound } from "next/navigation"
import { Clock, CheckCircle, GraduationCap } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import { getLessonBySlug, getLessonNavigation } from "@/lib/data/lessons"
import { LessonContent } from "@/components/lessons/lesson-content"
import { LessonNavigation } from "@/components/lessons/lesson-navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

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
    <div className="mx-auto flex max-w-4xl flex-col gap-6 p-4 md:p-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link
          href="/academy"
          className="transition-colors hover:text-foreground"
        >
          Académie
        </Link>
        <span>/</span>
        <Link
          href={`/academy?level=${lesson.levelSlug}`}
          className="transition-colors hover:text-foreground"
        >
          {lesson.levelTitle}
        </Link>
        <span>/</span>
        <span className="truncate font-medium text-foreground">
          {lesson.title}
        </span>
      </nav>

      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Badge
            className="gap-1"
            style={{
              backgroundColor: lesson.levelColor,
              color: "#fff",
            }}
          >
            <GraduationCap className="size-3" />
            {lesson.levelTitle}
          </Badge>
          <Badge variant="secondary" className="gap-1">
            <Clock className="size-3" />
            {lesson.estimated_minutes} min
          </Badge>
          {isCompleted && (
            <Badge
              variant="default"
              className="gap-1 bg-emerald-500 text-white"
            >
              <CheckCircle className="size-3" />
              Terminé
            </Badge>
          )}
        </div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          {lesson.title}
        </h1>
        <p className="text-muted-foreground">{lesson.description}</p>
      </div>

      <Separator />

      {/* Content */}
      <LessonContent
        content={lesson.content}
        lessonId={!isCompleted ? lesson.id : undefined}
      />

      <Separator />

      {/* Quiz link */}
      {lesson.quizId && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link href={`/quiz/${lesson.quizId}`} className="w-full sm:w-auto">
            <Button variant="outline" className="w-full gap-2">
              Passer le quiz
            </Button>
          </Link>
        </div>
      )}

      <Separator />

      {/* Navigation */}
      <LessonNavigation
        prevLesson={navigation.prevLesson}
        nextLesson={navigation.nextLesson}
      />
    </div>
  )
}

import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface LessonNavigationProps {
  prevLesson?: { slug: string; title: string }
  nextLesson?: { slug: string; title: string }
}

export function LessonNavigation({
  prevLesson,
  nextLesson,
}: LessonNavigationProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      {prevLesson ? (
        <Link href={`/lesson/${prevLesson.slug}`} className="flex-1">
          <Button variant="outline" className="w-full gap-2 sm:w-auto">
            <ChevronLeft className="size-4" />
            <span className="hidden sm:inline">Leçon précédente</span>
            <span className="sm:hidden">Précédent</span>
          </Button>
        </Link>
      ) : (
        <div className="flex-1" />
      )}
      {nextLesson ? (
        <Link href={`/lesson/${nextLesson.slug}`} className="flex-1">
          <Button
            variant="outline"
            className="w-full gap-2 sm:w-auto sm:ml-auto"
          >
            <span className="hidden sm:inline">Leçon suivante</span>
            <span className="sm:hidden">Suivant</span>
            <ChevronRight className="size-4" />
          </Button>
        </Link>
      ) : (
        <div className="flex-1" />
      )}
    </div>
  )
}

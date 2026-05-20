"use client"

import { motion } from "framer-motion"
import { Lightbulb, BadgeCheck } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface VisualExplanationCardProps {
  title: string
  children: React.ReactNode
  explanation?: string
  badge?: string
  className?: string
  accentColor?: string
}

export function VisualExplanationCard({
  title,
  children,
  explanation,
  badge,
  className,
  accentColor,
}: VisualExplanationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "overflow-hidden rounded-xl border border-slate-800/60 bg-slate-950/60 shadow-lg",
        className
      )}
    >
      {/* Visual area */}
      <div className="relative p-4 md:p-5">
        {badge && (
          <Badge
            variant="secondary"
            className="absolute right-3 top-3 text-[10px]"
            style={
              accentColor
                ? {
                    backgroundColor: `${accentColor}20`,
                    color: accentColor,
                    borderColor: `${accentColor}30`,
                  }
                : undefined
            }
          >
            {badge}
          </Badge>
        )}
        <h3
          className="mb-3 text-sm font-semibold md:text-base"
          style={{ color: accentColor || undefined }}
        >
          {title}
        </h3>
        <div>{children}</div>
      </div>

      {/* Explanation area */}
      {explanation && (
        <div className="border-t border-slate-800/40 bg-slate-950/40 px-4 py-3 md:px-5">
          <div className="flex items-start gap-2">
            <Lightbulb className="mt-0.5 size-4 shrink-0 text-amber-400/80" />
            <p className="text-xs leading-relaxed text-slate-400 md:text-sm">
              {explanation}
            </p>
          </div>
        </div>
      )}
    </motion.div>
  )
}

interface LessonImageCardProps {
  src?: string
  alt: string
  caption?: string
  className?: string
}

export function LessonImageCard({
  src,
  alt,
  caption,
  className,
}: LessonImageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn("overflow-hidden rounded-xl border border-slate-800/60", className)}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className="h-auto w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex h-48 w-full items-center justify-center bg-gradient-to-br from-slate-900 to-slate-950">
          <div className="text-center">
            <BadgeCheck className="mx-auto mb-2 size-10 text-slate-700" />
            <p className="px-4 text-sm text-slate-600">{alt}</p>
          </div>
        </div>
      )}
      {caption && (
        <div className="bg-slate-950/60 px-4 py-2.5">
          <p className="text-xs italic text-slate-400">{caption}</p>
        </div>
      )}
    </motion.div>
  )
}

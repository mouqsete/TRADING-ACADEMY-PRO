"use client"

import { motion } from "framer-motion"
import { TrendingUp, BarChart3, Image as ImageIcon, Layers } from "lucide-react"
import { cn } from "@/lib/utils"

interface LessonHeroIllustrationProps {
  title: string
  caption?: string
  visualType?: "chart" | "image" | "diagram" | "illustration" | "interactive"
  accentColor?: string
  children?: React.ReactNode
  className?: string
}

export function LessonHeroIllustration({
  title,
  caption,
  visualType = "chart",
  accentColor,
  children,
  className,
}: LessonHeroIllustrationProps) {
  const Icon =
    visualType === "chart"
      ? BarChart3
      : visualType === "image" || visualType === "illustration"
      ? ImageIcon
      : Layers

  const hasChildren = !!children

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={cn(
        "relative overflow-hidden rounded-2xl border shadow-xl",
        className
      )}
      style={{
        borderColor: accentColor
          ? `${accentColor}30`
          : "hsl(225 15% 20%)",
        background: accentColor
          ? `linear-gradient(135deg, ${accentColor}15 0%, hsl(225 20% 8%) 60%)`
          : "linear-gradient(135deg, hsl(225 20% 12%), hsl(225 20% 8%))",
      }}
    >
      {/* Subtle decorative element */}
      <div
        className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-10 blur-2xl"
        style={{ backgroundColor: accentColor || "hsl(215 80% 60%)" }}
      />

      <div className="relative p-6 md:p-8">
        {/* Header */}
        <div className="mb-4 flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{
              backgroundColor: accentColor
                ? `${accentColor}25`
                : "hsl(225 15% 18%)",
            }}
          >
            <Icon
              className="size-5"
              style={{ color: accentColor || "hsl(215 80% 70%)" }}
            />
          </div>
          <div>
            <h2 className="text-lg font-bold md:text-xl">{title}</h2>
            {caption && (
              <p className="mt-0.5 max-w-xl text-sm text-muted-foreground">
                {caption}
              </p>
            )}
          </div>
        </div>

        {/* Visual content */}
        {hasChildren ? (
          <div className="mt-4">{children}</div>
        ) : (
          <div className="mt-4 flex h-40 items-center justify-center rounded-xl border border-dashed border-slate-700/50 bg-slate-950/40">
            <div className="text-center">
              <TrendingUp className="mx-auto mb-2 size-8 text-slate-600" />
              <p className="text-sm text-slate-500">Visuel pédagogique</p>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  )
}

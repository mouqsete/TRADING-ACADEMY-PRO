"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface LessonImageBlockProps {
  src?: string
  alt: string
  title?: string
  caption?: string
  accentColor?: string
  className?: string
  priority?: boolean
}

function ImageFallback({
  title,
  accentColor,
}: {
  title?: string
  accentColor?: string
}) {
  return (
    <div
      className="flex flex-col items-center justify-center rounded-2xl p-8 text-center"
      style={{
        background: `linear-gradient(135deg, ${accentColor || "hsl(215,80%,60%)"}15 0%, hsl(225 20% 8%) 60%)`,
        minHeight: 220,
      }}
    >
      <div
        className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl"
        style={{
          backgroundColor: accentColor
            ? `${accentColor}20`
            : "hsl(225 15% 18%)",
        }}
      >
        <ImageIcon
          className="size-8"
          style={{ color: accentColor || "hsl(215 80% 70%)" }}
        />
      </div>
      {title && (
        <p className="text-sm font-medium text-slate-300">{title}</p>
      )}
      <p className="mt-1 text-xs text-slate-500">
        Image pédagogique à venir
      </p>
    </div>
  )
}

export function LessonImageBlock({
  src,
  alt,
  title,
  caption,
  accentColor,
  className,
  priority = false,
}: LessonImageBlockProps) {
  const [imgError, setImgError] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const showFallback = !src || imgError

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("overflow-hidden rounded-2xl border border-slate-800/60", className)}
    >
      {showFallback ? (
        <ImageFallback title={title} accentColor={accentColor} />
      ) : (
        <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            onError={() => setImgError(true)}
            onLoad={() => setImgLoaded(true)}
            className={cn(
              "w-full object-cover transition-opacity duration-500",
              imgLoaded ? "opacity-100" : "opacity-0"
            )}
            style={{ maxHeight: 420 }}
          />
          {!imgLoaded && (
            <div className="absolute inset-0 animate-pulse bg-slate-900/80" />
          )}
        </div>
      )}
      {(title || caption) && (
        <div className="bg-slate-950/80 px-4 py-3 md:px-6 md:py-4">
          {title && (
            <p className="text-sm font-semibold text-slate-200">{title}</p>
          )}
          {caption && (
            <p className="mt-0.5 text-xs text-slate-400">{caption}</p>
          )}
        </div>
      )}
    </motion.div>
  )
}

"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface ChartCardProps {
  title: string
  description?: string
  children: React.ReactNode
  badge?: string
  className?: string
}

export function ChartCard({ title, description, children, badge, className }: ChartCardProps) {
  return (
    <motion.div
      className={cn(
        "rounded-2xl bg-slate-950/80 border border-slate-800/60 shadow-xl overflow-hidden",
        className
      )}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="p-4 md:p-6">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
            {description && (
              <p className="text-xs text-slate-400 mt-0.5">{description}</p>
            )}
          </div>
          {badge && (
            <span className="inline-flex items-center rounded-full bg-slate-800/80 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300 border border-slate-700/50">
              {badge}
            </span>
          )}
        </div>
        <div className="mt-2">{children}</div>
      </div>
    </motion.div>
  )
}

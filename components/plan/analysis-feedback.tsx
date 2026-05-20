"use client"

import { motion } from "framer-motion"
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from "lucide-react"

export interface FeedbackItem {
  type: "success" | "warning" | "error"
  message: string
}

interface AnalysisFeedbackProps {
  items: FeedbackItem[]
}

export function AnalysisFeedback({ items }: AnalysisFeedbackProps) {
  const icons = {
    success: <CheckCircle2 className="size-5 shrink-0 text-emerald-400" />,
    warning: <AlertTriangle className="size-5 shrink-0 text-amber-400" />,
    error: <XCircle className="size-5 shrink-0 text-rose-400" />,
  }

  const styles = {
    success: "border-emerald-500/20 bg-emerald-500/10",
    warning: "border-amber-500/20 bg-amber-500/10",
    error: "border-rose-500/20 bg-rose-500/10",
  }

  return (
    <div className="flex flex-col gap-2">
      {items.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08, duration: 0.3 }}
          className={`flex items-start gap-3 rounded-lg border px-3 py-2.5 text-sm ${styles[item.type]}`}
        >
          {icons[item.type]}
          <span className="leading-snug">{item.message}</span>
        </motion.div>
      ))}
    </div>
  )
}

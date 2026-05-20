"use client"

import { motion } from "framer-motion"
import { Image as ImageIcon, Layers, MousePointerClick } from "lucide-react"
import { LessonImageCard } from "./VisualExplanationCard"
import { VisualExplanationCard } from "./VisualExplanationCard"
import { TradingVisualRenderer } from "@/components/trading-visuals/TradingVisualRenderer"
import type { LessonVisual } from "@/lib/academy/lesson-visuals"

// Import all chart components
import { CandlestickChartDemo } from "@/components/trading-visuals/CandlestickChartDemo"
import { BullishTrendChart } from "@/components/trading-visuals/BullishTrendChart"
import { BearishTrendChart } from "@/components/trading-visuals/BearishTrendChart"
import { RangeMarketChart } from "@/components/trading-visuals/RangeMarketChart"
import { SupportResistanceChart } from "@/components/trading-visuals/SupportResistanceChart"
import { PullbackExtensionChart } from "@/components/trading-visuals/PullbackExtensionChart"
import { BosChart } from "@/components/trading-visuals/BosChart"
import { ChochChart } from "@/components/trading-visuals/ChochChart"
import { FakeBreakoutChart } from "@/components/trading-visuals/FakeBreakoutChart"
import { OrderBlockChart } from "@/components/trading-visuals/OrderBlockChart"
import { RiskRewardChart } from "@/components/trading-visuals/RiskRewardChart"

const chartComponents: Record<string, React.ReactNode> = {
  CandlestickChartDemo: <CandlestickChartDemo />,
  BullishTrendChart: <BullishTrendChart />,
  BearishTrendChart: <BearishTrendChart />,
  RangeMarketChart: <RangeMarketChart />,
  SupportResistanceChart: <SupportResistanceChart />,
  PullbackExtensionChart: <PullbackExtensionChart />,
  BosChart: <BosChart />,
  ChochChart: <ChochChart />,
  FakeBreakoutChart: <FakeBreakoutChart />,
  OrderBlockChart: <OrderBlockChart />,
  RiskRewardChart: <RiskRewardChart />,
}

function getChartComponent(name?: string): React.ReactNode | null {
  if (!name) return null
  return chartComponents[name] || null
}

interface LessonMediaRendererProps {
  visual: LessonVisual
  accentColor?: string
}

export function LessonMediaRenderer({ visual, accentColor }: LessonMediaRendererProps) {
  const { type, title, caption, componentName, visualKey, imageUrl, alt, explanation } = visual

  switch (type) {
    case "chart":
    case "diagram": {
      const chart = getChartComponent(componentName)
      if (visualKey) {
        return (
          <VisualExplanationCard title={title} explanation={caption || explanation} badge={type === "diagram" ? "Schéma" : undefined} accentColor={accentColor}>
            <TradingVisualRenderer visualKey={visualKey} className="w-full" />
          </VisualExplanationCard>
        )
      }
      if (chart) {
        return (
          <VisualExplanationCard title={title} explanation={caption || explanation} accentColor={accentColor}>
            {chart}
          </VisualExplanationCard>
        )
      }
      return (
        <VisualExplanationCard title={title} explanation={caption || explanation} badge={type === "diagram" ? "Schéma" : undefined} accentColor={accentColor}>
          <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-slate-700/40 bg-slate-950/40">
            <div className="text-center">
              <Layers className="mx-auto mb-2 size-8 text-slate-600" />
              <p className="text-sm text-slate-500">{title}</p>
              {caption && <p className="mt-1 text-xs text-slate-600">{caption}</p>}
            </div>
          </div>
        </VisualExplanationCard>
      )
    }

    case "image":
    case "illustration":
      return (
        <div className="space-y-2">
          <LessonImageCard src={imageUrl} alt={alt || title} caption={caption || explanation} />
        </div>
      )

    case "interactive":
      return (
        <VisualExplanationCard title={title} explanation={caption || explanation} badge="Interactif" accentColor={accentColor}>
          <div className="flex h-40 items-center justify-center rounded-lg border border-dashed border-slate-700/40 bg-slate-950/40">
            <div className="text-center">
              <MousePointerClick className="mx-auto mb-2 size-8 text-slate-600" />
              <p className="text-sm text-slate-500">Exercice interactif</p>
            </div>
          </div>
        </VisualExplanationCard>
      )

    default:
      return (
        <VisualExplanationCard title={title} explanation={caption || explanation} accentColor={accentColor}>
          <div className="flex h-32 items-center justify-center rounded-lg bg-slate-950/40">
            <ImageIcon className="size-8 text-slate-700" />
          </div>
        </VisualExplanationCard>
      )
  }
}

interface LessonVisualGalleryProps {
  visuals: LessonVisual[]
  accentColor?: string
  columns?: 1 | 2 | 3
}

export function LessonVisualGallery({ visuals, accentColor, columns = 2 }: LessonVisualGalleryProps) {
  const gridCols =
    columns === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : "grid-cols-1"

  return (
    <div className={`grid ${gridCols} gap-4`}>
      {visuals.map((visual, index) => (
        <motion.div
          key={visual.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
        >
          <LessonMediaRenderer visual={visual} accentColor={accentColor} />
        </motion.div>
      ))}
    </div>
  )
}

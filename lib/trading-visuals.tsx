"use client"

import { lazy } from "react"

const CandlestickBasicsChart = lazy(() => import("@/components/trading-visuals/CandlestickBasicsChart").then(m => ({ default: m.CandlestickBasicsChart })))
const BullishTrendChart = lazy(() => import("@/components/trading-visuals/BullishTrendChart").then(m => ({ default: m.BullishTrendChart })))
const BearishTrendChart = lazy(() => import("@/components/trading-visuals/BearishTrendChart").then(m => ({ default: m.BearishTrendChart })))
const RangeMarketChart = lazy(() => import("@/components/trading-visuals/RangeMarketChart").then(m => ({ default: m.RangeMarketChart })))
const SupportResistanceChart = lazy(() => import("@/components/trading-visuals/SupportResistanceChart").then(m => ({ default: m.SupportResistanceChart })))
const PullbackExtensionChart = lazy(() => import("@/components/trading-visuals/PullbackExtensionChart").then(m => ({ default: m.PullbackExtensionChart })))
const BosChart = lazy(() => import("@/components/trading-visuals/BosChart").then(m => ({ default: m.BosChart })))
const ChochChart = lazy(() => import("@/components/trading-visuals/ChochChart").then(m => ({ default: m.ChochChart })))
const FakeBreakoutChart = lazy(() => import("@/components/trading-visuals/FakeBreakoutChart").then(m => ({ default: m.FakeBreakoutChart })))
const OrderBlockChart = lazy(() => import("@/components/trading-visuals/OrderBlockChart").then(m => ({ default: m.OrderBlockChart })))
const LiquiditySweepChart = lazy(() => import("@/components/trading-visuals/LiquiditySweepChart").then(m => ({ default: m.LiquiditySweepChart })))
const RiskRewardChart = lazy(() => import("@/components/trading-visuals/RiskRewardChart").then(m => ({ default: m.RiskRewardChart })))
const BuySellChart = lazy(() => import("@/components/trading-visuals/BuySellChart").then(m => ({ default: m.BuySellChart })))
const MarketParticipantsDiagram = lazy(() => import("@/components/trading-visuals/MarketParticipantsDiagram").then(m => ({ default: m.MarketParticipantsDiagram })))
const EmotionalDisciplineIllustration = lazy(() => import("@/components/trading-visuals/EmotionalDisciplineIllustration").then(m => ({ default: m.EmotionalDisciplineIllustration })))
const GenericFallbackChart = lazy(() => import("@/components/trading-visuals/GenericFallbackChart").then(m => ({ default: m.GenericFallbackChart })))

export const tradingVisuals: Record<string, React.ComponentType<{ width?: number; height?: number }>> = {
  candlestickBasics: CandlestickBasicsChart,
  bullishTrend: BullishTrendChart,
  bearishTrend: BearishTrendChart,
  rangeMarket: RangeMarketChart,
  supportResistance: SupportResistanceChart,
  pullbackExtension: PullbackExtensionChart,
  bos: BosChart,
  choch: ChochChart,
  fakeBreakout: FakeBreakoutChart,
  orderBlock: OrderBlockChart,
  liquiditySweep: LiquiditySweepChart,
  riskReward: RiskRewardChart,
  buySell: BuySellChart,
  marketParticipants: MarketParticipantsDiagram,
  emotionalDiscipline: EmotionalDisciplineIllustration,
  generic: GenericFallbackChart,
}

export type TradingVisualKey = keyof typeof tradingVisuals

export function deduceVisualKey(text: string, type?: string): TradingVisualKey {
  const t = text.toLowerCase()

  if (t.includes("choch") || t.includes("change of character")) return "choch"
  if (t.includes("bos") || t.includes("break of structure")) return "bos"
  if (t.includes("order block")) return "orderBlock"
  if (t.includes("fausse cassure") || t.includes("fakeout") || t.includes("fake breakout")) return "fakeBreakout"
  if (t.includes("cassure")) return "fakeBreakout"
  if (t.includes("liquidité") || t.includes("liquidite") || t.includes("liquidity")) return "liquiditySweep"
  if (t.includes("risque") || t.includes("risk") || t.includes("rendement") || t.includes("stop loss") || t.includes("take profit")) return "riskReward"
  if (t.includes("bougie") || t.includes("candlestick") || t.includes("japonaise") || t.includes("corps") || t.includes("mèche")) return "candlestickBasics"
  if (t.includes("support") || t.includes("résistance") || t.includes("resistance")) return "supportResistance"
  if (t.includes("pullback") || t.includes("extension")) return "pullbackExtension"
  if (t.includes("tendance") && (t.includes("baissière") || t.includes("baissiere") || t.includes("downtrend"))) return "bearishTrend"
  if (t.includes("tendance")) return "bullishTrend"
  if (t.includes("range")) return "rangeMarket"
  if (t.includes("acheter") || t.includes("vendre") || t.includes("buy") || t.includes("sell")) return "buySell"
  if (t.includes("marché") || t.includes("acteur") || t.includes("participant")) return "marketParticipants"
  if (t.includes("émotion") || t.includes("emotion") || t.includes("discipline")) return "emotionalDiscipline"

  if (type === "bos_choch") return "bos"
  if (type === "trend") return "bullishTrend"
  if (type === "support_resistance") return "supportResistance"
  if (type === "candlestick") return "candlestickBasics"
  if (type === "trade_decision") return "bullishTrend"

  return "generic"
}

export function getVisualComponent(key: string) {
  return tradingVisuals[key] || null
}

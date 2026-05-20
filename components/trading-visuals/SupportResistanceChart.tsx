"use client"

import { motion } from "framer-motion"
import { RotateCcw } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 74, high: 76, low: 69, close: 71 },
  { open: 71, high: 72, low: 65, close: 67 },
  { open: 67, high: 68, low: 54, close: 57 },
  { open: 57, high: 60, low: 54, close: 59 },
  { open: 59, high: 64, low: 57, close: 62 },
  { open: 62, high: 72, low: 61, close: 70 },
  { open: 70, high: 73, low: 67, close: 68 },
  { open: 68, high: 69, low: 61, close: 63 },
]

const SUPPORT_ZONE = { min: 52, max: 56 }
const RESISTANCE_ZONE = { min: 69, max: 74 }

export function SupportResistanceChart({ width, height }: { width?: number; height?: number }) {
  const n = candles.length
  const paddingLeft = 44
  const paddingRight = 44
  const paddingTop = 20
  const paddingBottom = 28
  const chartW = 400 - paddingLeft - paddingRight
  const chartH = 220 - paddingTop - paddingBottom

  const prices = candles.flatMap((c) => [c.open, c.high, c.low, c.close])
  const minPrice = Math.min(...prices, SUPPORT_ZONE.min) - 4
  const maxPrice = Math.max(...prices, RESISTANCE_ZONE.max) + 4
  const range = maxPrice - minPrice

  function py(price: number) {
    return paddingTop + chartH - ((price - minPrice) / range) * chartH
  }

  const candleWidth = 10
  const step = chartW / n

  return (
    <motion.div
      className="rounded-2xl bg-slate-950/80 border border-slate-800/60 shadow-xl p-4 md:p-6 overflow-hidden"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={width || height ? { width, height } : undefined}
    >
      <div className="flex items-center gap-2 mb-3">
        <RotateCcw className="w-4 h-4 text-cyan-400" />
        <h3 className="text-sm font-semibold text-slate-200">Support et Résistance</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Rebond sur support et rejet sur résistance</p>

      <svg width="100%" viewBox="0 0 400 220" className="overflow-visible">
        {/* Grid */}
        {[0.2, 0.4, 0.6, 0.8].map((pct) => (
          <line
            key={pct}
            x1={paddingLeft}
            y1={220 * pct}
            x2={400 - paddingRight}
            y2={220 * pct}
            stroke="currentColor"
            className="text-slate-800/30"
            strokeWidth={1}
            strokeDasharray="4 4"
          />
        ))}

        {/* Support zone */}
        <rect
          x={paddingLeft}
          y={py(SUPPORT_ZONE.max)}
          width={chartW}
          height={py(SUPPORT_ZONE.min) - py(SUPPORT_ZONE.max)}
          fill="hsl(142 76% 36% / 0.2)"
          rx={2}
        />
        <motion.text
          x={paddingLeft + 8}
          y={py((SUPPORT_ZONE.min + SUPPORT_ZONE.max) / 2) + 3}
          className="text-[10px] fill-emerald-400 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          Zone de support
        </motion.text>

        {/* Resistance zone */}
        <rect
          x={paddingLeft}
          y={py(RESISTANCE_ZONE.max)}
          width={chartW}
          height={py(RESISTANCE_ZONE.min) - py(RESISTANCE_ZONE.max)}
          fill="hsl(346 87% 56% / 0.2)"
          rx={2}
        />
        <motion.text
          x={paddingLeft + 8}
          y={py((RESISTANCE_ZONE.min + RESISTANCE_ZONE.max) / 2) + 3}
          className="text-[10px] fill-rose-400 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          Zone de résistance
        </motion.text>

        {candles.map((c, i) => {
          const x = paddingLeft + i * step + (step - candleWidth) / 2
          const isBullish = c.close >= c.open
          const bodyTop = py(Math.max(c.open, c.close))
          const bodyBottom = py(Math.min(c.open, c.close))
          const bodyHeight = Math.max(1, bodyBottom - bodyTop)
          const fillColor = isBullish ? "rgba(16,185,129,0.9)" : "rgba(244,63,94,0.9)"
          const strokeColor = isBullish ? "#34d399" : "#fb7185"
          const wickColor = isBullish ? "rgba(52,211,153,0.8)" : "rgba(251,113,133,0.8)"

          return (
            <motion.g
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
            >
              <line
                x1={x + candleWidth / 2}
                y1={py(c.high)}
                x2={x + candleWidth / 2}
                y2={py(c.low)}
                stroke={wickColor}
                strokeWidth={1.5}
              />
              <rect
                x={x}
                y={bodyTop}
                width={candleWidth}
                height={bodyHeight}
                fill={fillColor}
                stroke={strokeColor}
                strokeWidth={1}
                rx={1}
              />
            </motion.g>
          )
        })}

        {/* Rebond arrow at candle 2-3 */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.4 }}
        >
          <path
            d="M 155 155 Q 165 140, 175 150"
            fill="none"
            stroke="#34d399"
            strokeWidth={1.5}
            markerEnd="url(#rebond-arrow)"
          />
          <text x={140} y={148} className="text-[9px] fill-emerald-400 font-semibold">
            Rebond
          </text>
        </motion.g>

        {/* Rejet arrow at candle 6 */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.4 }}
        >
          <path
            d="M 275 55 Q 285 70, 295 60"
            fill="none"
            stroke="#fb7185"
            strokeWidth={1.5}
            markerEnd="url(#rejet-arrow)"
          />
          <text x={260} y={62} className="text-[9px] fill-rose-400 font-semibold">
            Rejet
          </text>
        </motion.g>

        <defs>
          <marker id="rebond-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#34d399" />
          </marker>
          <marker id="rejet-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#fb7185" />
          </marker>
        </defs>
      </svg>
    </motion.div>
  )
}

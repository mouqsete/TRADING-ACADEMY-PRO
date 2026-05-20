"use client"

import { motion } from "framer-motion"
import { Waves } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 50, high: 58, low: 49, close: 56 },
  { open: 56, high: 64, low: 55, close: 62 },
  { open: 62, high: 70, low: 61, close: 68 },
  { open: 68, high: 71, low: 65, close: 66 },
  { open: 66, high: 68, low: 63, close: 64 },
  { open: 64, high: 72, low: 63, close: 70 },
  { open: 70, high: 78, low: 69, close: 76 },
  { open: 76, high: 85, low: 75, close: 82 },
]

export function PullbackExtensionChart() {
  const n = candles.length
  const paddingLeft = 44
  const paddingRight = 44
  const paddingTop = 20
  const paddingBottom = 28
  const chartW = 400 - paddingLeft - paddingRight
  const chartH = 220 - paddingTop - paddingBottom

  const prices = candles.flatMap((c) => [c.open, c.high, c.low, c.close])
  const minPrice = Math.min(...prices) - 3
  const maxPrice = Math.max(...prices) + 3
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
    >
      <div className="flex items-center gap-2 mb-3">
        <Waves className="w-4 h-4 text-cyan-400" />
        <h3 className="text-sm font-semibold text-slate-200">Extension et Pullback</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Impulsion, consolidation, puis continuation du mouvement</p>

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

        {/* Zone backgrounds */}
        <rect
          x={paddingLeft}
          y={py(72)}
          width={step * 3}
          height={py(48) - py(72)}
          fill="hsl(142 76% 36% / 0.12)"
          rx={2}
        />
        <rect
          x={paddingLeft + step * 3}
          y={py(70)}
          width={step * 2}
          height={py(62) - py(70)}
          fill="hsl(45 93% 47% / 0.12)"
          rx={2}
        />
        <rect
          x={paddingLeft + step * 5}
          y={py(86)}
          width={step * 3}
          height={py(62) - py(86)}
          fill="hsl(142 76% 36% / 0.12)"
          rx={2}
        />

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

        {/* Extension label wave 1 */}
        <motion.text
          x={paddingLeft + step * 1.5}
          y={py(48) - 6}
          textAnchor="middle"
          className="text-[10px] fill-emerald-400 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          Extension
        </motion.text>

        {/* Pullback label */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.4 }}
        >
          <text
            x={paddingLeft + step * 4}
            y={py(60) - 6}
            textAnchor="middle"
            className="text-[10px] fill-amber-400 font-semibold"
          >
            Pullback
          </text>
          <path
            d={`M ${paddingLeft + step * 3.5} ${py(66)} Q ${paddingLeft + step * 4} ${py(68)}, ${paddingLeft + step * 4.5} ${py(66)}`}
            fill="none"
            stroke="#fbbf24"
            strokeWidth={1.5}
            markerEnd="url(#pullback-arrow)"
          />
        </motion.g>

        {/* Continuation label */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.4 }}
        >
          <text
            x={paddingLeft + step * 6.5}
            y={py(62) - 6}
            textAnchor="middle"
            className="text-[10px] fill-emerald-400 font-semibold"
          >
            Continuation
          </text>
          <path
            d={`M ${paddingLeft + step * 5.5} ${py(72)} Q ${paddingLeft + step * 6.5} ${py(78)}, ${paddingLeft + step * 7.5} ${py(82)}`}
            fill="none"
            stroke="#34d399"
            strokeWidth={1.5}
            strokeDasharray="4 3"
            markerEnd="url(#cont-arrow)"
          />
        </motion.g>

        <defs>
          <marker id="pullback-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#fbbf24" />
          </marker>
          <marker id="cont-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#34d399" />
          </marker>
        </defs>
      </svg>
    </motion.div>
  )
}

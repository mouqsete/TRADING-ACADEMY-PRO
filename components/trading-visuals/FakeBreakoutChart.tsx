"use client"

import { motion } from "framer-motion"
import { ShieldAlert } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 56, high: 60, low: 55, close: 58 },
  { open: 58, high: 62, low: 57, close: 60 },
  { open: 60, high: 64, low: 59, close: 62 },
  { open: 62, high: 66, low: 61, close: 64 },
  { open: 64, high: 76, low: 63, close: 65 },
  { open: 65, high: 68, low: 60, close: 62 },
  { open: 62, high: 64, low: 58, close: 59 },
  { open: 59, high: 61, low: 55, close: 56 },
]

const RESISTANCE = 68

export function FakeBreakoutChart() {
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
        <ShieldAlert className="w-4 h-4 text-orange-400" />
        <h3 className="text-sm font-semibold text-slate-200">Fake Breakout / Piège</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Cassure fausse de résistance suivie d&apos;un retour brutal</p>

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

        {/* Resistance line */}
        <line
          x1={paddingLeft}
          y1={py(RESISTANCE)}
          x2={400 - paddingRight}
          y2={py(RESISTANCE)}
          stroke="#fb7185"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          opacity={0.8}
        />
        <text x={400 - paddingRight + 4} y={py(RESISTANCE) + 3} className="text-[10px] fill-rose-400 font-medium">
          Résistance
        </text>

        {candles.map((c, i) => {
          const x = paddingLeft + i * step + (step - candleWidth) / 2
          const isBullish = c.close >= c.open
          const bodyTop = py(Math.max(c.open, c.close))
          const bodyBottom = py(Math.min(c.open, c.close))
          const bodyHeight = Math.max(1, bodyBottom - bodyTop)
          const fillColor = isBullish ? "rgba(16,185,129,0.9)" : "rgba(244,63,94,0.9)"
          const strokeColor = isBullish ? "#34d399" : "#fb7185"
          const wickColor = isBullish ? "rgba(52,211,153,0.8)" : "rgba(251,113,133,0.8)"
          const isBreakout = i === 4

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
                stroke={isBreakout ? "#fbbf24" : strokeColor}
                strokeWidth={isBreakout ? 2 : 1}
                rx={1}
              />
            </motion.g>
          )
        })}

        {/* Cassure label */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          <text
            x={paddingLeft + step * 4.5}
            y={py(candles[4].high) - 6}
            textAnchor="middle"
            className="text-[9px] fill-amber-400 font-semibold"
          >
            Cassure
          </text>
        </motion.g>

        {/* Retour arrow */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.4 }}
        >
          <path
            d={`M ${paddingLeft + step * 5} ${py(66)} Q ${paddingLeft + step * 5.5} ${py(60)}, ${paddingLeft + step * 6} ${py(58)}`}
            fill="none"
            stroke="#fb7185"
            strokeWidth={1.5}
            markerEnd="url(#retour-arrow)"
          />
          <text x={paddingLeft + step * 5.2} y={py(56)} className="text-[9px] fill-rose-400 font-semibold">
            Retour
          </text>
        </motion.g>

        {/* Piège label */}
        <motion.text
          x={paddingLeft + step * 6.5}
          y={py(52)}
          textAnchor="middle"
          className="text-[10px] fill-orange-400 font-bold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.4 }}
        >
          Piège
        </motion.text>

        <defs>
          <marker id="retour-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#fb7185" />
          </marker>
        </defs>
      </svg>
    </motion.div>
  )
}

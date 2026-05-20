"use client"

import { motion } from "framer-motion"
import { Box } from "lucide-react"

interface Candle {
  open: number
  high: number
  low: number
  close: number
}

const candles: Candle[] = [
  { open: 62, high: 64, low: 58, close: 60 },
  { open: 60, high: 62, low: 55, close: 56 },
  { open: 56, high: 57, low: 47, close: 49 },
  { open: 49, high: 55, low: 47, close: 53 },
  { open: 53, high: 60, low: 52, close: 58 },
  { open: 58, high: 66, low: 57, close: 64 },
  { open: 64, high: 68, low: 62, close: 66 },
  { open: 66, high: 67, low: 55, close: 57 },
]

const OB_ZONE = { min: 47, max: 56 }

export function OrderBlockChart() {
  const n = candles.length
  const paddingLeft = 44
  const paddingRight = 44
  const paddingTop = 20
  const paddingBottom = 28
  const chartW = 400 - paddingLeft - paddingRight
  const chartH = 220 - paddingTop - paddingBottom

  const prices = candles.flatMap((c) => [c.open, c.high, c.low, c.close])
  const minPrice = Math.min(...prices, OB_ZONE.min) - 3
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
        <Box className="w-4 h-4 text-violet-400" />
        <h3 className="text-sm font-semibold text-slate-200">Order Block</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">Zone de liquidité institutionnelle créée avant un mouvement fort</p>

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

        {/* Order Block zone */}
        <rect
          x={paddingLeft}
          y={py(OB_ZONE.max)}
          width={chartW}
          height={py(OB_ZONE.min) - py(OB_ZONE.max)}
          fill="hsl(270 70% 60% / 0.18)"
          rx={2}
        />
        <motion.text
          x={paddingLeft + chartW / 2}
          y={py((OB_ZONE.min + OB_ZONE.max) / 2) + 3}
          textAnchor="middle"
          className="text-[10px] fill-violet-300 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          Zone Order Block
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
          const isOb = i === 2
          const isReturn = i === 7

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
                stroke={isOb || isReturn ? "#c084fc" : strokeColor}
                strokeWidth={isOb || isReturn ? 2 : 1}
                rx={1}
              />
            </motion.g>
          )
        })}

        {/* Dernière bougie vendeuse label */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          <text
            x={paddingLeft + step * 2}
            y={py(candles[2].high) - 6}
            textAnchor="middle"
            className="text-[9px] fill-rose-400 font-semibold"
          >
            Dernière bougie vendeuse
          </text>
        </motion.g>

        {/* Retour arrow */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.4 }}
        >
          <path
            d={`M ${paddingLeft + step * 7 + candleWidth / 2 + 6} ${py(candles[7].open)} L ${paddingLeft + step * 7 + candleWidth / 2 + 22} ${py(candles[7].open) + 18}`}
            fill="none"
            stroke="#c084fc"
            strokeWidth={1.5}
            markerEnd="url(#ob-retour-arrow)"
          />
          <text
            x={paddingLeft + step * 7 + candleWidth / 2 + 26}
            y={py(candles[7].open) + 22}
            className="text-[9px] fill-violet-300 font-semibold"
          >
            Retour
          </text>
        </motion.g>

        {/* Réaction haussière label */}
        <motion.text
          x={paddingLeft + step * 7}
          y={py(candles[7].close) + 16}
          textAnchor="middle"
          className="text-[10px] fill-emerald-400 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.4 }}
        >
          Réaction haussière
        </motion.text>

        <defs>
          <marker id="ob-retour-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#c084fc" />
          </marker>
        </defs>
      </svg>
    </motion.div>
  )
}

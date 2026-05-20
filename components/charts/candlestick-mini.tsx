"use client"

import { motion } from "framer-motion"

interface CandleData {
  open: number
  high: number
  low: number
  close: number
  bullish?: boolean
}

interface CandlestickMiniProps {
  data: CandleData[]
  width?: number
  height?: number
  showLabels?: boolean
}

export function CandlestickMini({
  data,
  width = 320,
  height = 160,
  showLabels = true,
}: CandlestickMiniProps) {
  const padding = 24
  const chartW = width - padding * 2
  const chartH = height - padding * 2

  const allValues = data.flatMap((d) => [d.high, d.low])
  const max = Math.max(...allValues)
  const min = Math.min(...allValues)
  const range = max - min || 1

  const candleWidth = Math.max(4, chartW / data.length - 4)

  function y(value: number) {
    return padding + chartH - ((value - min) / range) * chartH
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      {showLabels && (
        <>
          <text x={4} y={padding + 6} className="fill-muted-foreground text-[10px]">
            {max.toFixed(2)}
          </text>
          <text x={4} y={height - padding + 4} className="fill-muted-foreground text-[10px]">
            {min.toFixed(2)}
          </text>
        </>
      )}

      {data.map((candle, i) => {
        const x = padding + i * (chartW / data.length) + (chartW / data.length - candleWidth) / 2
        const isBullish = candle.bullish ?? candle.close >= candle.open
        const color = isBullish ? "#10b981" : "#f43f5e"
        const bodyTop = y(Math.max(candle.open, candle.close))
        const bodyBottom = y(Math.min(candle.open, candle.close))
        const bodyHeight = Math.max(1, bodyBottom - bodyTop)

        return (
          <motion.g
            key={i}
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={{ delay: i * 0.06, duration: 0.3 }}
            style={{ transformOrigin: `${x + candleWidth / 2}px ${y(candle.close)}px` }}
          >
            <line
              x1={x + candleWidth / 2}
              y1={y(candle.high)}
              x2={x + candleWidth / 2}
              y2={y(candle.low)}
              stroke={color}
              strokeWidth={1}
            />
            <rect
              x={x}
              y={bodyTop}
              width={candleWidth}
              height={bodyHeight}
              fill={color}
              rx={1}
            />
          </motion.g>
        )
      })}
    </svg>
  )
}

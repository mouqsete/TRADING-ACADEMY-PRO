"use client"

import { motion } from "framer-motion"

interface TrendChartProps {
  type: "uptrend" | "downtrend" | "range"
  width?: number
  height?: number
}

export function TrendChart({ type, width = 320, height = 140 }: TrendChartProps) {
  const padding = 24
  const w = width - padding * 2
  const h = height - padding * 2

  const points: [number, number][] =
    type === "uptrend"
      ? [
          [0, h * 0.85],
          [w * 0.2, h * 0.7],
          [w * 0.4, h * 0.75],
          [w * 0.6, h * 0.45],
          [w * 0.8, h * 0.5],
          [w, h * 0.15],
        ]
      : type === "downtrend"
        ? [
            [0, h * 0.15],
            [w * 0.2, h * 0.35],
            [w * 0.4, h * 0.25],
            [w * 0.6, h * 0.6],
            [w * 0.8, h * 0.5],
            [w, h * 0.85],
          ]
        : [
            [0, h * 0.5],
            [w * 0.2, h * 0.35],
            [w * 0.4, h * 0.6],
            [w * 0.6, h * 0.4],
            [w * 0.8, h * 0.55],
            [w, h * 0.45],
          ]

  const areaPath =
    `M ${points[0][0]} ${points[0][1]} ` +
    points.slice(1).map((p) => `L ${p[0]} ${p[1]}`).join(" ") +
    ` L ${w} ${h} L 0 ${h} Z`

  const linePath =
    `M ${points[0][0]} ${points[0][1]} ` +
    points.slice(1).map((p) => `L ${p[0]} ${p[1]}`).join(" ")

  const color =
    type === "uptrend"
      ? "#10b981"
      : type === "downtrend"
        ? "#f43f5e"
        : "#f59e0b"

  const labels: Record<string, string> = {
    uptrend: "Tendance haussière",
    downtrend: "Tendance baissière",
    range: "Range / Consolidation",
  }

  const labelPositions: Record<string, [number, number]> = {
    uptrend: [w * 0.7, h * 0.25],
    downtrend: [w * 0.7, h * 0.7],
    range: [w * 0.5, h * 0.2],
  }

  const [lx, ly] = labelPositions[type]

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <g transform={`translate(${padding}, ${padding})`}>
        <motion.path
          d={areaPath}
          fill={color}
          fillOpacity={0.1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        />
        <motion.path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        {points.map((p, i) => (
          <motion.circle
            key={i}
            cx={p[0]}
            cy={p[1]}
            r={3}
            fill={color}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + i * 0.1, duration: 0.25 }}
          />
        ))}
        <motion.text
          x={lx}
          y={ly}
          className="fill-foreground text-xs font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.4 }}
        >
          {labels[type]}
        </motion.text>
      </g>
    </svg>
  )
}

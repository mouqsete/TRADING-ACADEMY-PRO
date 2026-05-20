"use client"

import { motion } from "framer-motion"

interface BOSChoCHChartProps {
  type: "bos" | "choch"
  width?: number
  height?: number
}

export function BOSChoCHChart({ type, width = 320, height = 160 }: BOSChoCHChartProps) {
  const padding = 24
  const w = width - padding * 2
  const h = height - padding * 2

  const isBOS = type === "bos"

  const points: [number, number][] = isBOS
    ? [
        [0, h * 0.75],
        [w * 0.2, h * 0.6],
        [w * 0.35, h * 0.65],
        [w * 0.5, h * 0.35],
        [w * 0.65, h * 0.4],
        [w * 0.8, h * 0.2],
        [w, h * 0.25],
      ]
    : [
        [0, h * 0.25],
        [w * 0.2, h * 0.35],
        [w * 0.35, h * 0.3],
        [w * 0.5, h * 0.55],
        [w * 0.65, h * 0.5],
        [w * 0.8, h * 0.75],
        [w, h * 0.7],
      ]

  const pathD =
    `M ${points[0][0]} ${points[0][1]} ` +
    points.slice(1).map((p) => `L ${p[0]} ${p[1]}`).join(" ")

  const arrowX = w * 0.55
  const arrowY = isBOS ? h * 0.28 : h * 0.62
  const arrowDir = isBOS ? -1 : 1

  const color = isBOS ? "#10b981" : "#f43f5e"
  const title = isBOS ? "Break of Structure (BOS)" : "Change of Character (CHoCH)"
  const subtitle = isBOS
    ? "Le prix casse un plus haut précédent = continuation haussière"
    : "Le prix casse un plus bas précédent = retournement baissier"

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <g transform={`translate(${padding}, ${padding})`}>
        <motion.path
          d={pathD}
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
            transition={{ delay: 0.8 + i * 0.08, duration: 0.2 }}
          />
        ))}

        <motion.g
          initial={{ opacity: 0, y: 10 * arrowDir }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.4 }}
        >
          <line
            x1={arrowX}
            y1={arrowY}
            x2={arrowX + 20}
            y2={arrowY + 20 * arrowDir}
            stroke="#f59e0b"
            strokeWidth={2}
            markerEnd="url(#arrowhead)"
          />
          <text
            x={arrowX + 24}
            y={arrowY + 20 * arrowDir + 4}
            className="fill-amber-400 text-[10px] font-semibold"
          >
            Break
          </text>
        </motion.g>

        <motion.text
          x={w / 2}
          y={-8}
          textAnchor="middle"
          className="fill-foreground text-xs font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.4 }}
        >
          {title}
        </motion.text>
        <motion.text
          x={w / 2}
          y={h + 14}
          textAnchor="middle"
          className="fill-muted-foreground text-[10px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.4 }}
        >
          {subtitle}
        </motion.text>

        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#f59e0b" />
          </marker>
        </defs>
      </g>
    </svg>
  )
}

"use client"

import { motion } from "framer-motion"

interface FakeoutChartProps {
  width?: number
  height?: number
}

export function FakeoutChart({ width = 320, height = 160 }: FakeoutChartProps) {
  const padding = 24
  const w = width - padding * 2
  const h = height - padding * 2

  const pathD =
    `M 0 ${h * 0.6} ` +
    `Q ${w * 0.15} ${h * 0.45}, ${w * 0.3} ${h * 0.5} ` +
    `T ${w * 0.55} ${h * 0.35} ` +
    `L ${w * 0.62} ${h * 0.15} ` +
    `L ${w * 0.65} ${h * 0.25} ` +
    `L ${w * 0.7} ${h * 0.2} ` +
    `Q ${w * 0.8} ${h * 0.55}, ${w} ${h * 0.65}`

  const resistanceY = h * 0.22

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <g transform={`translate(${padding}, ${padding})`}>
        <motion.line
          x1={0}
          y1={resistanceY}
          x2={w}
          y2={resistanceY}
          stroke="#f43f5e"
          strokeWidth={1.5}
          strokeDasharray="6 4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
        />
        <motion.text
          x={w + 4}
          y={resistanceY + 4}
          className="fill-rose-400 text-[10px] font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.3 }}
        >
          Résistance
        </motion.text>

        <motion.path
          d={pathD}
          fill="none"
          stroke="#94a3b8"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        />

        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.4 }}
        >
          <circle cx={w * 0.62} cy={h * 0.15} r={4} fill="#f43f5e" opacity={0.8} />
          <line
            x1={w * 0.62}
            y1={h * 0.15}
            x2={w * 0.72}
            y2={h * 0.05}
            stroke="#f43f5e"
            strokeWidth={1.5}
            markerEnd="url(#fakeout-arrow)"
          />
          <text
            x={w * 0.74}
            y={h * 0.08}
            className="fill-rose-400 text-[10px] font-semibold"
          >
            Fake breakout
          </text>
        </motion.g>

        <motion.text
          x={w / 2}
          y={h + 14}
          textAnchor="middle"
          className="fill-muted-foreground text-[10px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.4 }}
        >
          Le prix casse la résistance puis revient rapidement en dessous = piège
        </motion.text>

        <defs>
          <marker id="fakeout-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#f43f5e" />
          </marker>
        </defs>
      </g>
    </svg>
  )
}

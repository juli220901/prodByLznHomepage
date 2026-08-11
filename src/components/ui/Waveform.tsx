import { motion } from 'framer-motion'
import { useMemo } from 'react'

type Props = {
  bars?: number
  className?: string
  /** true = Balken pulsieren dauerhaft (z.B. während Wiedergabe). */
  animated?: boolean
}

/**
 * Dekorative Wellenform. Die Höhen sind deterministisch aus dem Index
 * berechnet, damit das Muster bei jedem Render identisch aussieht.
 */
export function Waveform({ bars = 64, className = '', animated = true }: Props) {
  const heights = useMemo(
    () =>
      Array.from({ length: bars }, (_, i) => {
        const wave = Math.sin(i * 0.34) * 0.5 + Math.sin(i * 0.11) * 0.3 + Math.sin(i * 0.83) * 0.2
        return 0.18 + Math.abs(wave) * 0.82
      }),
    [bars],
  )

  return (
    <div className={`flex h-full w-full items-center justify-between gap-[2px] ${className}`}>
      {heights.map((h, i) => (
        <motion.span
          key={i}
          className="h-full min-w-[2px] flex-1 rounded-full bg-current"
          style={{ transformOrigin: 'center' }}
          initial={{ scaleY: h }}
          animate={animated ? { scaleY: [h, Math.min(1, h * 1.6), h * 0.55, h] } : { scaleY: h }}
          transition={
            animated
              ? {
                  duration: 1.6 + (i % 5) * 0.35,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: (i % 11) * 0.08,
                }
              : undefined
          }
        />
      ))}
    </div>
  )
}

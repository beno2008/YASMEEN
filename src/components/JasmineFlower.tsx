import { motion } from 'motion/react'
import type { CSSProperties } from 'react'

type JasmineFlowerProps = {
  size?: number
  open?: boolean
  className?: string
  delay?: number
}

export function JasmineFlower({
  size = 92,
  open = true,
  className = '',
  delay = 0,
}: JasmineFlowerProps) {
  const petals = Array.from({ length: 8 })

  return (
    <motion.div
      className={`jasmine-flower ${open ? 'is-open' : 'is-closed'} ${className}`}
      style={{ width: size, height: size }}
      initial={{ opacity: 0, scale: 0.72, rotate: -12 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden="true"
    >
      {petals.map((_, index) => (
        <span
          key={index}
          className="jasmine-petal"
          style={{ '--petal-rotation': `${index * 45}deg` } as CSSProperties}
        />
      ))}
      <span className="jasmine-center" />
    </motion.div>
  )
}

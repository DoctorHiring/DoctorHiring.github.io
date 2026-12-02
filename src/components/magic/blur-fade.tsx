import * as React from 'react'
import { motion, useInView } from 'motion/react'

type Props = {
  children: React.ReactNode
  delay?: number
  className?: string
  y?: number
  once?: boolean
}

/** Reveals content with a short blur-and-rise; quiet enough to read as part of the page. */
export function BlurFade({ children, delay = 0, className, y = 8, once = true }: Props) {
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once, margin: '-12% 0px -8% 0px' })

  return (
    <motion.div
      ref={ref}
      className={className ? `reveal ${className}` : 'reveal'}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
      transition={{ duration: 0.62, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

import { useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'

/** Fades its content in once, when it is scrolled into view. */
export default function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const [seen, setSeen] = useState(false)
  return (
    <motion.div
      className={`${className} ${seen ? 'seen' : ''}`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      onViewportEnter={() => setSeen(true)}
    >
      {children}
    </motion.div>
  )
}

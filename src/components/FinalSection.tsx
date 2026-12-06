import { motion } from 'motion/react'
import { JasmineFlower } from './JasmineFlower'

export function FinalSection() {
  return (
    <footer className="final-section section-shell">
      <div className="final-flowers" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, index) => (
          <JasmineFlower key={index} size={54 + index * 7} open delay={index * 0.08} />
        ))}
      </div>
      <motion.div
        className="final-copy"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="eyebrow">CHAPTER XIX</p>
        <h2>19 looks beautiful on you.</h2>
        <p className="final-happy">Happy Birthday, Yasmeen.</p>
        <p className="final-signoff">With love, from your girls 🤍</p>
      </motion.div>
    </footer>
  )
}

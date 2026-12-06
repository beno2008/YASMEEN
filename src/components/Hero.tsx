import { motion } from 'motion/react'
import { JasmineFlower } from './JasmineFlower'

export function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            A MIDNIGHT GARDEN FOR Yasmeen
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Nineteen years.<br />Nineteen blooms.
          </motion.h2>
          <motion.p
            className="hero-lead"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8 }}
          >
            A little digital garden made from memories, people, dreams and all the versions of Yasmeen that brought her here.
          </motion.p>
          <a className="text-link" href="#years">Begin with year one ↓</a>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit--outer" />
          <div className="orbit orbit--inner" />
          <JasmineFlower size={220} open />
          <span className="hero-number">19</span>
        </div>
      </div>
    </section>
  )
}

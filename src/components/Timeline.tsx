import { motion } from 'motion/react'
import { timelineYears } from '../data/timeline'
import { JasmineFlower } from './JasmineFlower'

export function Timeline() {
  return (
    <section className="timeline-section section-shell" id="years">
      <div className="section-heading">
        <p className="eyebrow">THE BLOOM YEARS</p>
        <h2>Every year left something behind.</h2>
      </div>

      <div className="timeline-list">
        {timelineYears.map((item, index) => (
          <motion.article
            className={`year-card ${item.featured ? 'year-card--featured' : ''}`}
            key={item.year}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.55, delay: Math.min(index * 0.025, 0.25) }}
          >
            <div className="year-index">
              <span>{String(item.year).padStart(2, '0')}</span>
              <JasmineFlower size={44} open={item.featured} />
            </div>
            <div className="year-content">
              <h3>{item.title}</h3>
              <p>{item.note}</p>
              {item.friends && (
                <div className="friend-chips" aria-label="People who entered Yasmeen's story that year">
                  {item.friends.map((friend) => (
                    <span key={friend}>{friend}</span>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

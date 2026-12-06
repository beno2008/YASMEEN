import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

export function WishSection() {
  const [wishMade, setWishMade] = useState(false)

  return (
    <section className={`wish-section section-shell ${wishMade ? 'wish-section--made' : ''}`} id="wish">
      <div className="wish-inner">
        <p className="eyebrow">ONE SMALL RITUAL</p>
        <h2>Yasmeen, make a wish.</h2>
        <p>Keep it to yourself. Then tap the flame.</p>

        <button
          type="button"
          className="candle-button"
          onClick={() => setWishMade(true)}
          aria-label="Blow out the birthday candle"
          disabled={wishMade}
        >
          <AnimatePresence>
            {!wishMade && (
              <motion.span
                className="flame"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: [1, 0.9, 1.08, 1] }}
                exit={{ opacity: 0, scale: 0.2, y: -8 }}
                transition={{ repeat: Infinity, duration: 1.7 }}
              />
            )}
          </AnimatePresence>
          <span className="wick" />
          <span className="candle" />
        </button>

        <AnimatePresence>
          {wishMade && (
            <motion.div
              className="wish-saved"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <div className="sparkle-row" aria-hidden="true">✦ · ✧ · ✦ · ✧ · ✦</div>
              <strong>Wish saved. 🤍</strong>
              <span>May chapter nineteen be gentle with it.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

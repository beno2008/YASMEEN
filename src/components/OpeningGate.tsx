import { motion } from 'motion/react'
import { JasmineFlower } from './JasmineFlower'

type OpeningGateProps = {
  onEnter: () => void
}

const gardenFlowers = [
  { x: 2, y: 7, size: 78, rotate: -18 },
  { x: 9, y: 12, size: 55, rotate: 14 },
  { x: 15, y: 4, size: 92, rotate: -8 },
  { x: 23, y: 14, size: 48, rotate: 25 },
  { x: 29, y: 5, size: 68, rotate: -20 },
  { x: 36, y: 12, size: 42, rotate: 8 },
  { x: 43, y: 4, size: 72, rotate: 12 },
  { x: 52, y: 10, size: 52, rotate: -12 },
  { x: 61, y: 3, size: 86, rotate: 20 },
  { x: 69, y: 13, size: 48, rotate: -20 },
  { x: 76, y: 5, size: 74, rotate: 9 },
  { x: 84, y: 13, size: 55, rotate: -16 },
  { x: 91, y: 4, size: 96, rotate: 17 },
  { x: 97, y: 12, size: 62, rotate: -12 },
]

export function OpeningGate({ onEnter }: OpeningGateProps) {
  return (
    <motion.section
      className="opening-gate"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: 'blur(15px)',
      }}
      transition={{ duration: 1.1 }}
    >
      {/* SKY */}
      <div className="opening-sky" aria-hidden="true">
        <div className="moon-glow" />
        <div className="moon" />

        <div className="tiny-stars tiny-stars--one" />
        <div className="tiny-stars tiny-stars--two" />
      </div>

      {/* FLOATING PETALS */}
      <div className="petal-field" aria-hidden="true">
        {Array.from({ length: 13 }).map((_, index) => (
          <motion.span
            key={index}
            className={`floating-petal floating-petal--${index + 1}`}
            animate={{
              y: [0, 25, 60],
              x: [0, index % 2 === 0 ? 15 : -15, 5],
              rotate: [0, 90, 180],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: 6 + (index % 4),
              repeat: Infinity,
              delay: index * 0.55,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* SIDE BRANCHES */}
      <div className="jasmine-branch jasmine-branch--left" aria-hidden="true">
        <span className="branch-line" />
        <span className="leaf leaf--1" />
        <span className="leaf leaf--2" />
        <span className="leaf leaf--3" />
        <span className="leaf leaf--4" />
        <span className="branch-flower branch-flower--1">
          <JasmineFlower size={66} open />
        </span>
        <span className="branch-flower branch-flower--2">
          <JasmineFlower size={45} open />
        </span>
      </div>

      <div className="jasmine-branch jasmine-branch--right" aria-hidden="true">
        <span className="branch-line" />
        <span className="leaf leaf--1" />
        <span className="leaf leaf--2" />
        <span className="leaf leaf--3" />
        <span className="leaf leaf--4" />
        <span className="branch-flower branch-flower--1">
          <JasmineFlower size={70} open />
        </span>
        <span className="branch-flower branch-flower--2">
          <JasmineFlower size={48} open />
        </span>
      </div>

      {/* MAIN CONTENT */}
      <motion.div
        className="opening-center"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 1 }}
      >
        <p className="opening-date">
          07 DECEMBER · CHAPTER XIX
        </p>

        <motion.div
          className="opening-main-flower"
          initial={{ scale: 0.65, opacity: 0 }}
          animate={{
            scale: 1,
            opacity: 1,
          }}
          transition={{
            delay: 0.35,
            duration: 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="flower-aura" />
          <JasmineFlower size={155} open />
        </motion.div>

        <motion.p
          className="opening-years"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          19 years later…
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, letterSpacing: '0.25em' }}
          animate={{
            opacity: 1,
            letterSpacing: '0.08em',
          }}
          transition={{
            delay: 0.95,
            duration: 1.3,
          }}
        >
          Yasmeen
        </motion.h1>

        <motion.div
          className="opening-divider"
          initial={{ width: 0 }}
          animate={{ width: 110 }}
          transition={{ delay: 1.3, duration: 1 }}
        />

        <motion.p
          className="opening-chapter"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.45 }}
        >
          Chapter 19 begins.
        </motion.p>

        <motion.button
          className="garden-entry-button"
          type="button"
          onClick={onEnter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7 }}
          whileHover={{
            y: -4,
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.97,
          }}
        >
          <span>Enter her garden</span>
          <span className="garden-entry-arrow">↘</span>
        </motion.button>
      </motion.div>

      {/* GROUND GARDEN */}
      <div className="garden-ground" aria-hidden="true">
        <div className="garden-haze" />

        <div className="grass-layer grass-layer--back" />
        <div className="grass-layer grass-layer--front" />

        <div className="opening-flower-bed">
          {gardenFlowers.map((flower, index) => (
            <motion.div
              key={index}
              className="ground-flower"
              style={{
                left: `${flower.x}%`,
                bottom: `${flower.y}%`,
                transform: `rotate(${flower.rotate}deg)`,
              }}
              initial={{
                opacity: 0,
                y: 35,
                scale: 0.7,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                delay: 0.4 + index * 0.07,
                duration: 1,
              }}
            >
              <span className="flower-stem" />
              <span className="stem-leaf stem-leaf--left" />
              <span className="stem-leaf stem-leaf--right" />

              <JasmineFlower
                size={flower.size}
                open
              />
            </motion.div>
          ))}
        </div>

        <div className="garden-darkness" />
      </div>

      <motion.p
        className="opening-footnote"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
      >
        a little garden made for Yasmeen · with love
      </motion.p>
    </motion.section>
  )
}
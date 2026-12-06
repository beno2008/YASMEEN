import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useMemo, useState } from 'react'
import { birthdayMessages } from '../data/messages'
import { JasmineFlower } from './JasmineFlower'

const STORAGE_KEY = 'Yasmeen-read-messages'

export function MessageGarden() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const [readIds, setReadIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(readIds))
  }, [readIds])

  const activeMessage = useMemo(
    () => birthdayMessages.find((message) => message.id === activeId) ?? null,
    [activeId],
  )

  function openMessage(id: string) {
    setActiveId(id)
    setReadIds((current) => (current.includes(id) ? current : [...current, id]))
  }

  const allOpened = readIds.length >= birthdayMessages.length

  return (
    <section className="messages-section section-shell" id="messages">
      <div className="section-heading section-heading--center">
        <p className="eyebrow">FROM HER PEOPLE</p>
        <h2>A garden grown by the people who love you.</h2>
        <p>Every flower holds a name.</p>
      </div>

      <div className="message-garden">
        {birthdayMessages.map((item, index) => {
          const opened = readIds.includes(item.id)
          return (
            <motion.button
              type="button"
              className={`message-flower ${opened ? 'message-flower--opened' : ''}`}
              key={item.id}
              onClick={() => openMessage(item.id)}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <JasmineFlower size={90} open={opened} />
              <span>{item.name}</span>
              <small>{opened ? 'opened' : 'tap to bloom'}</small>
            </motion.button>
          )
        })}
      </div>

      <AnimatePresence>
        {activeMessage && (
          <motion.div
            className="message-modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveId(null)}
          >
            <motion.div
              className="message-modal"
              role="dialog"
              aria-modal="true"
              aria-label={`Birthday message from ${activeMessage.name}`}
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setActiveId(null)} aria-label="Close message">×</button>
              <JasmineFlower size={78} open />
              <p className="eyebrow">A NOTE FROM</p>
              <h3>{activeMessage.name}</h3>
              <p className="message-copy">
                {activeMessage.message ?? 'Her birthday message will bloom here as soon as we add it. 🤍'}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {allOpened && (
          <motion.p
            className="garden-complete"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Look what you made bloom. ✦
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  )
}

import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import { AISection } from './components/AISection'
import { FinalSection } from './components/FinalSection'
import { Hero } from './components/Hero'
import { MessageGarden } from './components/MessageGarden'
import { OpeningGate } from './components/OpeningGate'
import { Timeline } from './components/Timeline'
import { WishSection } from './components/WishSection'

function App() {
  const [entered, setEntered] = useState(false)

  return (
    <div className="site-shell">
      <div className="page-noise" aria-hidden="true" />
      <div className="star-field" aria-hidden="true" />

      <AnimatePresence>
        {!entered && <OpeningGate onEnter={() => setEntered(true)} />}
      </AnimatePresence>

      <main className={entered ? 'site-content site-content--visible' : 'site-content'}>
        <Hero />
        <Timeline />
        <MessageGarden />
        <AISection />
        <WishSection />
        <FinalSection />
      </main>
    </div>
  )
}

export default App

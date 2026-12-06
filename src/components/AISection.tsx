import { motion } from 'motion/react'

const nodes = [
  { x: 16, y: 50 }, { x: 33, y: 25 }, { x: 34, y: 72 },
  { x: 52, y: 18 }, { x: 52, y: 48 }, { x: 53, y: 79 },
  { x: 71, y: 32 }, { x: 72, y: 66 }, { x: 88, y: 49 },
]

const lines = [
  [0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5],
  [3, 6], [4, 6], [4, 7], [5, 7], [6, 8], [7, 8],
]

export function AISection() {
  return (
    <section className="ai-section section-shell" id="future">
      <div className="ai-card">
        <div className="ai-network" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            {lines.map(([a, b], index) => (
              <motion.line
                key={index}
                x1={nodes[a].x}
                y1={nodes[a].y}
                x2={nodes[b].x}
                y2={nodes[b].y}
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 0.5 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: index * 0.06 }}
              />
            ))}
          </svg>
          {nodes.map((node, index) => (
            <motion.span
              key={index}
              className="network-node"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.05 }}
            />
          ))}
        </div>

        <div className="ai-copy">
          <p className="eyebrow">Yasmeen.AI</p>
          <h2>The next version is already loading.</h2>
          <div className="terminal-card" aria-label="Yasmeen profile terminal">
            <p><span>name</span> Yasmeen</p>
            <p><span>age</span> 19</p>
            <p><span>major</span> Artificial Intelligence Engineering</p>
            <p><span>status</span> building the future</p>
            <p><span>model_accuracy</span> still figuring life out</p>
            <p className="terminal-ready">› loading chapter_19... 100%</p>
          </div>
        </div>
      </div>
    </section>
  )
}

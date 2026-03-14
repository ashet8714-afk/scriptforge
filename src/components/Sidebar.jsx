import { useState } from 'react'
import styles from './Sidebar.module.css'

const TONES = [
  { value: 'energetic', label: '⚡ Energetic' },
  { value: 'educational', label: '📚 Educational' },
  { value: 'storytelling', label: '🎭 Story' },
  { value: 'controversial', label: '🔥 Controversial' },
]

const LENGTHS = ['5', '10', '15']

export default function Sidebar({ onRun, isRunning }) {
  const [topic, setTopic] = useState('')
  const [audience, setAudience] = useState('')
  const [tone, setTone] = useState('energetic')
  const [length, setLength] = useState('10')

  const handleSubmit = () => {
    if (!topic.trim()) return
    onRun({ topic: topic.trim(), audience: audience.trim() || 'general YouTube viewers', tone, length })
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.section}>
        <p className={styles.label}>Topic</p>
        <input
          className={styles.input}
          type="text"
          placeholder="e.g. How to make $1000 with no skills"
          value={topic}
          onChange={e => setTopic(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSubmit()}
        />
      </div>

      <div className={styles.section}>
        <p className={styles.label}>Target Audience</p>
        <input
          className={styles.input}
          type="text"
          placeholder="e.g. broke college students, beginners"
          value={audience}
          onChange={e => setAudience(e.target.value)}
        />
      </div>

      <div className={styles.section}>
        <p className={styles.label}>Tone</p>
        <div className={styles.chips}>
          {TONES.map(t => (
            <button
              key={t.value}
              className={`${styles.chip} ${tone === t.value ? styles.active : ''}`}
              onClick={() => setTone(t.value)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.section}>
        <p className={styles.label}>Video Length</p>
        <div className={styles.chips}>
          {LENGTHS.map(l => (
            <button
              key={l}
              className={`${styles.chip} ${length === l ? styles.active : ''}`}
              onClick={() => setLength(l)}
            >
              {l} min
            </button>
          ))}
        </div>
      </div>

      <div className={styles.spacer} />

      <button
        className={styles.runBtn}
        onClick={handleSubmit}
        disabled={isRunning || !topic.trim()}
      >
        {isRunning ? '⏳ Generating...' : '▶ Generate Script'}
      </button>
    </aside>
  )
}

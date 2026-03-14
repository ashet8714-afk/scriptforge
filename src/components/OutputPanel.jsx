import { useState, useEffect } from 'react'
import { STAGES } from '../hooks/usePipeline'
import styles from './OutputPanel.module.css'

function copyToClipboard(text, setCopied) {
  navigator.clipboard.writeText(text).then(() => {
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  })
}

function Skeleton({ lines = 5 }) {
  return (
    <div className={styles.skeletonWrap}>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className={styles.skeleton} style={{ width: `${65 + Math.random() * 30}%` }} />
      ))}
    </div>
  )
}

function HooksPanel({ hooks, selectedHook, onSelect, status }) {
  if (status === STAGES.LOADING) return <Skeleton lines={5} />
  if (!hooks.length) return <p className={styles.hint}>Hooks will appear here after generation.</p>
  return (
    <div className={styles.hooksList}>
      {hooks.map((hook, i) => (
        <div
          key={i}
          className={`${styles.hookCard} ${i === selectedHook ? styles.selected : ''}`}
          onClick={() => onSelect(i)}
        >
          <span className={styles.hookNum}>H{i + 1}</span>
          <span>{hook}</span>
        </div>
      ))}
    </div>
  )
}

function OutlinePanel({ outline, status }) {
  const [copied, setCopied] = useState(false)
  if (status === STAGES.LOADING) return <Skeleton lines={7} />
  if (!outline) return <p className={styles.hint}>Outline will appear here after hooks are generated.</p>

  const lines = outline.split('\n').filter(l => l.trim())
  let num = 1

  return (
    <>
      <div className={styles.panelActions}>
        <button className={styles.copyBtn} onClick={() => copyToClipboard(outline, setCopied)}>
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
      <div className={styles.outlineList}>
        {lines.map((line, i) => {
          const isSection = line.includes('SECTION:')
          const parts = isSection ? line.replace('SECTION:', '').split('|') : null
          return (
            <div key={i} className={styles.outlineItem}>
              <span className={`${styles.outlineNum} ${isSection ? styles.sectionNum : styles.dotNum}`}>
                {isSection ? `S${num++}` : '·'}
              </span>
              <div>
                <div className={styles.outlineText}>{parts ? parts[0].trim() : line}</div>
                {parts?.[1] && <div className={styles.outlineSub}>{parts[1].trim()}</div>}
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

function ScriptPanel({ script, status }) {
  const [copied, setCopied] = useState(false)
  if (status === STAGES.LOADING) return <Skeleton lines={14} />
  if (!script) return <p className={styles.hint}>Your full script will appear here last.</p>
  return (
    <>
      <div className={styles.panelActions}>
        <button className={styles.copyBtn} onClick={() => copyToClipboard(script, setCopied)}>
          {copied ? '✓ Copied' : 'Copy Script'}
        </button>
      </div>
      <pre className={styles.scriptBody}>{script}</pre>
    </>
  )
}

const TABS = [
  { key: 'hooks', label: 'Hooks' },
  { key: 'outline', label: 'Outline' },
  { key: 'script', label: 'Full Script' },
]

export default function OutputPanel({ pipelineState, onSelectHook }) {
  const { hooks, selectedHook, outline, script, stages, error } = pipelineState
  const [activeTab, setActiveTab] = useState('hooks')

  // Auto-advance to latest completed tab
  useEffect(() => {
    if (stages.script === STAGES.DONE) setActiveTab('script')
    else if (stages.outline === STAGES.DONE) setActiveTab('outline')
    else if (stages.hooks === STAGES.DONE || stages.hooks === STAGES.LOADING) setActiveTab('hooks')
  }, [stages.hooks, stages.outline, stages.script])

  const tabStatus = (key) => stages[key]

  return (
    <div className={styles.wrapper}>
      <div className={styles.tabs}>
        {TABS.map(tab => {
          const st = tabStatus(tab.key)
          return (
            <button
              key={tab.key}
              className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ''} ${st === STAGES.DONE ? styles.tabDone : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              <span className={`${styles.dot} ${st === STAGES.DONE ? styles.dotDone : ''} ${st === STAGES.LOADING ? styles.dotLoading : ''}`} />
              {tab.label}
            </button>
          )
        })}
      </div>

      <div className={styles.content}>
        {error && (
          <div className={styles.error}>
            ⚠️ {error}
          </div>
        )}

        {activeTab === 'hooks' && !error && (
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>
                {stages.hooks === STAGES.LOADING ? '⚡ Generating Hooks...' : '🎯 5 Hook Options'}
              </span>
              {stages.hooks === STAGES.DONE && (
                <span className={styles.panelHint}>Click to select</span>
              )}
            </div>
            <div className={styles.panelBody}>
              <HooksPanel hooks={hooks} selectedHook={selectedHook} onSelect={onSelectHook} status={stages.hooks} />
            </div>
          </div>
        )}

        {activeTab === 'outline' && !error && (
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>
                {stages.outline === STAGES.LOADING ? '📋 Building Outline...' : '📋 Video Outline'}
              </span>
            </div>
            <div className={styles.panelBody}>
              <OutlinePanel outline={outline} status={stages.outline} />
            </div>
          </div>
        )}

        {activeTab === 'script' && !error && (
          <div className={styles.panel}>
            <div className={styles.panelHeader}>
              <span className={styles.panelTitle}>
                {stages.script === STAGES.LOADING ? '✍️ Writing Script...' : '✍️ Full Script'}
              </span>
            </div>
            <div className={styles.panelBody}>
              <ScriptPanel script={script} status={stages.script} />
            </div>
          </div>
        )}

        {stages.hooks === STAGES.IDLE && !error && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>🎬</div>
            <p>Enter your topic and hit Generate.<br />The agent runs 3 stages automatically.</p>
          </div>
        )}
      </div>
    </div>
  )
}

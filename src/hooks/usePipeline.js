import { useState, useCallback } from 'react'
import { generateHooks, generateOutline, generateScript } from '../lib/claude'

export const STAGES = {
  IDLE: 'idle',
  LOADING: 'loading',
  DONE: 'done',
  ERROR: 'error',
}

const initialState = {
  hooks: [],
  selectedHook: 0,
  outline: '',
  script: '',
  stages: {
    hooks: STAGES.IDLE,
    outline: STAGES.IDLE,
    script: STAGES.IDLE,
  },
  error: null,
  isRunning: false,
}

export function usePipeline() {
  const [state, setState] = useState(initialState)

  const setStage = (stage, status) =>
    setState(prev => ({
      ...prev,
      stages: { ...prev.stages, [stage]: status },
    }))

  const selectHook = useCallback((index) => {
    setState(prev => ({ ...prev, selectedHook: index }))
  }, [])

  const reset = useCallback(() => setState(initialState), [])

  const run = useCallback(async ({ topic, audience, tone, length }) => {
    // Reset output, keep settings
    setState(prev => ({
      ...prev,
      ...initialState,
      isRunning: true,
      error: null,
    }))

    try {
      // ── Stage 1: Hooks ──
      setState(prev => ({ ...prev, stages: { ...prev.stages, hooks: STAGES.LOADING } }))
      const hooksRaw = await generateHooks({ topic, audience, tone, length })
      const hooks = hooksRaw
        .split('---')
        .map(h => h.trim())
        .filter(h => h.length > 10)
        .slice(0, 5)

      setState(prev => ({
        ...prev,
        hooks,
        stages: { ...prev.stages, hooks: STAGES.DONE },
      }))

      // ── Stage 2: Outline ──
      setState(prev => ({ ...prev, stages: { ...prev.stages, outline: STAGES.LOADING } }))
      const outline = await generateOutline({ topic, hook: hooks[0], audience, tone, length })

      setState(prev => ({
        ...prev,
        outline,
        stages: { ...prev.stages, outline: STAGES.DONE },
      }))

      // ── Stage 3: Script ──
      setState(prev => ({ ...prev, stages: { ...prev.stages, script: STAGES.LOADING } }))
      const script = await generateScript({
        topic,
        hook: hooks[0],
        outline,
        audience,
        tone,
        length,
      })

      setState(prev => ({
        ...prev,
        script,
        stages: { ...prev.stages, script: STAGES.DONE },
        isRunning: false,
      }))
    } catch (err) {
      setState(prev => ({
        ...prev,
        error: err.message || 'Something went wrong. Check your API key.',
        isRunning: false,
      }))
    }
  }, [])

  return { state, run, reset, selectHook }
}

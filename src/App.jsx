import Sidebar from './components/Sidebar'
import OutputPanel from './components/OutputPanel'
import { usePipeline } from './hooks/usePipeline'
import styles from './App.module.css'

export default function App() {
  const { state, run, selectHook } = usePipeline()

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.logo}>
          Script<span>Forge</span>
        </div>
        <div className={styles.badge}>AI AGENT</div>
      </header>

      <div className={styles.layout}>
        <Sidebar onRun={run} isRunning={state.isRunning} />
        <OutputPanel pipelineState={state} onSelectHook={selectHook} />
      </div>
    </div>
  )
}

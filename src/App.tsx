import styles from './App.module.css'
import Places from './components/Places/Places'

function App() {
  return (
    <div className={styles.app}>
      <h1>빅퍼스</h1>
      <h2>중대형견과 함께 하는 생활</h2>
      <Places />
    </div>
  )
}

export default App

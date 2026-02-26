import styles from './App.module.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AddPlace from './pages/AddPlace';
import Home from './pages/Home';

function App() {
  return (
    <BrowserRouter>
      <div className={styles.app}>
        <h1>빅퍼스</h1>
        <h2>중대형견과 함께 하는 생활</h2>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/places/new" element={<AddPlace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App

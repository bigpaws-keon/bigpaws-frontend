import styles from './App.module.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import AddPlace from './pages/AddPlace';
import Home from './pages/Home';
import PlaceDetail from './pages/PlaceDetail';

function App() {
  return (
    <BrowserRouter>
      <div className={styles.app}>
        <h1>빅퍼스</h1>
        <h2>중대형견과 함께 하는 생활</h2>
        <p>중대형 견주들이 반려견과 함께 가기 좋은 장소들을 아카이빙 합니다.</p>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/places/new" element={<AddPlace />} />
          <Route path="/places/:id" element={<PlaceDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App

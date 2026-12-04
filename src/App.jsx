import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Beranda from './pages/Beranda';
import CekTabungan from './pages/CekTabungan';
import LoginPengurus from './pages/LoginPengurus';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route path="/cek-tabungan" element={<CekTabungan />} />
        <Route path="/login" element={<LoginPengurus />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
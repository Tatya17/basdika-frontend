import React, { useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import Beranda from './pages/Beranda';
import CekTabungan from './pages/CekTabungan';
import LoginPengurus from './pages/LoginPengurus';
import BukuIndukNasabah from './pages/BukuIndukNasabah';
import RekapKas from './pages/RekapKas';
import KatalogHarga from './pages/KatalogHarga';
import JadwalPenjemputan from './pages/JadwalPenjemputan';

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Beranda />} />
        <Route
          path="/jadwal-penjemputan"
          element={<Navigate to="/#jadwal" replace />}
        />
        <Route
          path="/katalog-harga"
          element={<Navigate to="/#katalog" replace />}
        />
        <Route path="/cek-tabungan" element={<CekTabungan />} />
        <Route path="/login" element={<LoginPengurus />} />
        <Route
          path="/dashboard-pengurus/buku-induk"
          element={<BukuIndukNasabah />}
        />
        <Route path="/dashboard-pengurus" element={<RekapKas />} />
        <Route
          path="/dashboard-pengurus/katalog-harga"
          element={<KatalogHarga />}
        />
        <Route
          path="/dashboard-pengurus/jadwal-penjemputan"
          element={<JadwalPenjemputan />}
        />
      </Routes>
    </Router>
  );
}

export default App;
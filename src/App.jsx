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

const ProtectedAdminRoute = ({ children }) => {
  const isAdminLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';
  return isAdminLoggedIn ? children : <Navigate to="/login" replace />;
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
          element={
            <ProtectedAdminRoute>
              <BukuIndukNasabah />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/dashboard-pengurus"
          element={
            <ProtectedAdminRoute>
              <RekapKas />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/dashboard-pengurus/katalog-harga"
          element={
            <ProtectedAdminRoute>
              <KatalogHarga />
            </ProtectedAdminRoute>
          }
        />
        <Route
          path="/dashboard-pengurus/jadwal-penjemputan"
          element={
            <ProtectedAdminRoute>
              <JadwalPenjemputan />
            </ProtectedAdminRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
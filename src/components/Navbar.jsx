import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import logoBankSampah from '../assets/logo-banksampah.png';
import './Navbar.css';

const Navbar = ({ activeTab, setActiveTab }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleMenuClick = (tabName, sectionId) => {
    if (tabName === 'cek-tabungan') {
      navigate('/cek-tabungan');
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        if (setActiveTab) setActiveTab(tabName);
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      if (setActiveTab) setActiveTab(tabName);
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentTab =
    location.pathname === '/cek-tabungan' ? 'cek-tabungan' : activeTab;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div
          className="navbar-brand"
          style={{ cursor: 'pointer' }}
          onClick={() => handleMenuClick('beranda', 'beranda')}
        >
          <img src={logoBankSampah} alt="Logo" className="navbar-logo" />
          <span className="navbar-brand-text">Bank Sampah Desa Kebraon</span>
        </div>

        <div className="navbar-links">
          <button
            type="button"
            className={`nav-item ${currentTab === 'beranda' ? 'active' : ''}`}
            onClick={() => handleMenuClick('beranda', 'beranda')}
          >
            Beranda
          </button>
          <button
            type="button"
            className={`nav-item ${currentTab === 'katalog' ? 'active' : ''}`}
            onClick={() => handleMenuClick('katalog', 'katalog')}
          >
            Katalog Harga
          </button>
          <button
            type="button"
            className={`nav-item ${currentTab === 'jadwal' ? 'active' : ''}`}
            onClick={() => handleMenuClick('jadwal', 'jadwal')}
          >
            Jadwal Penjemputan
          </button>
          <button
            type="button"
            className={`nav-item ${
              currentTab === 'cek-tabungan' ? 'active' : ''
            }`}
            onClick={() => handleMenuClick('cek-tabungan', '')}
          >
            Cek Tabungan
          </button>
        </div>

        <Link to="/login" className="btn-login-nav">
          <LogIn size={16} />
          <span>Login Pengurus</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
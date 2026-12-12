import React from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { ShieldCheck, LayoutGrid } from 'lucide-react';
import logoBasdika from '../assets/logo-banksampah.png';
import './Navbar.css';

const Navbar = () => {
  const { pathname, hash } = useLocation();
  const isAdminLoggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';

  const handleNavBeranda = (e, targetHash) => {
    if (pathname === '/') {
      e.preventDefault();
      window.history.pushState(null, '', targetHash ? `/${targetHash}` : '/');
      window.dispatchEvent(new PopStateEvent('popstate'));

      if (targetHash) {
        document
          .querySelector(targetHash)
          ?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link
          to="/"
          className="navbar-brand"
          onClick={(e) => handleNavBeranda(e, '')}
        >
          <img
            src={logoBasdika}
            alt="Logo BASDIKA"
            className="navbar-logo"
          />
          <div className="navbar-brand-group">
            <span className="navbar-brand-title">BASDIKA</span>
            <span className="navbar-brand-subtitle">
              Bank Sampah Digital Kebraon
            </span>
          </div>
        </Link>

        <nav className="navbar-links">
          <Link
            to="/"
            onClick={(e) => handleNavBeranda(e, '')}
            className={
              pathname === '/' && !hash ? 'nav-item active' : 'nav-item'
            }
          >
            Beranda
          </Link>
          <Link
            to="/#jadwal"
            onClick={(e) => handleNavBeranda(e, '#jadwal')}
            className={hash === '#jadwal' ? 'nav-item active' : 'nav-item'}
          >
            Jadwal Penjemputan
          </Link>
          <Link
            to="/#katalog"
            onClick={(e) => handleNavBeranda(e, '#katalog')}
            className={hash === '#katalog' ? 'nav-item active' : 'nav-item'}
          >
            Katalog Harga
          </Link>
          <NavLink
            to="/cek-tabungan"
            className={({ isActive }) =>
              isActive ? 'nav-item active' : 'nav-item'
            }
          >
            Cek Tabungan
          </NavLink>
        </nav>

        {isAdminLoggedIn ? (
          <Link to="/dashboard-pengurus/buku-induk" className="btn-login-nav">
            <LayoutGrid size={16} />
            <span>Dashboard Pengurus</span>
          </Link>
        ) : (
          <Link to="/login" className="btn-login-nav">
            <ShieldCheck size={16} />
            <span>Login Pengurus</span>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Navbar;
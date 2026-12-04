import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  IdCard,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeftCircle,
  ShieldCheck,
} from 'lucide-react';
import logoBankSampah from '../assets/logo-banksampah.png';
import './LoginPengurus.css';

const LoginPengurus = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Login berhasil diproses untuk ID: ${username}`);
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-card-box">
        {/* LOGO */}
        <div className="login-logo-area">
          <img
            src={logoBankSampah}
            alt="Logo Bank Sampah Desa Kebraon"
            className="login-logo-img"
          />
        </div>

        {/* JUDUL & SUBJUDUL */}
        <h1 className="login-heading">Login Pengurus Bank Sampah</h1>
        <p className="login-subtext">
          Portal authentikasi pengurus Bank Sampah Desa Kebraon
        </p>

        {/* FORM LOGIN */}
        <form className="login-form-area" onSubmit={handleSubmit}>
          {/* USERNAME */}
          <div className="login-field-group">
            <label className="login-field-label">
              USERNAME / ID PENGURUS
            </label>
            <div className="login-input-box">
              <IdCard size={17} className="login-field-icon" />
              <input
                type="text"
                placeholder="Contoh: ADM-DESA-01"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          {/* KATA SANDI */}
          <div className="login-field-group">
            <div className="login-label-header">
              <label className="login-field-label">KATA SANDI</label>
              <a
                href="#lupa-sandi"
                className="login-forgot-btn"
                onClick={(e) => {
                  e.preventDefault();
                  alert(
                    'Silakan hubungi Admin Pusat RW 01–05 untuk reset kata sandi pengurus.'
                  );
                }}
              >
                Lupa Kata Sandi?
              </a>
            </div>
            <div className="login-input-box">
              <Lock size={17} className="login-field-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="login-eye-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Tampilkan atau sembunyikan kata sandi"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* TOMBOL MASUK */}
          <button type="submit" className="login-submit-btn">
            <span>Masuk Sistem</span>
            <ArrowRight size={17} />
          </button>
        </form>

        {/* LINK KEMBALI KE BERANDA */}
        <div className="login-back-area">
          <Link to="/" className="login-back-link">
            <ArrowLeftCircle size={15} />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>

        {/* KOTAK PERINGATAN KEAMANAN */}
        <div className="login-security-box">
          <ShieldCheck size={18} className="login-shield-icon" />
          <p className="login-security-text">
            <strong>Peringatan Keamanan:</strong> Akses terbatas hanya untuk
            pengurus terdaftar RT/RW. Semua upaya authentikasi dicatat secara
            digital.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPengurus;
import React, { useState } from 'react';
import { IdCard, Lock, Eye, EyeOff, ArrowRight, ArrowLeftCircle, ShieldCheck } from 'lucide-react';
import logoBankSampah from '../assets/logo-banksampah.png';
import './LoginPengurus.css';

const LoginPengurus = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Login berhasil dengan ID: ${username}`);
  };

  return (
    <div className="login-page-container">
      <div className="login-card">
        {/* Bagian Logo & Judul */}
        <div className="login-header">
          <img 
            src={logoBankSampah} 
            alt="Logo Bank Sampah Desa Kebraon" 
            className="login-logo" 
          />
          <h1 className="login-title">Login Pengurus Bank Sampah</h1>
          <p className="login-subtitle">
            Portal authentikasi pengurus Bank Sampah Desa Kebraon
          </p>
        </div>

        {/* Form Login */}
        <form onSubmit={handleSubmit} className="login-form">
          {/* Input Username */}
          <div className="form-group">
            <label htmlFor="username" className="form-label">
              USERNAME / ID PENGURUS
            </label>
            <div className="input-wrapper">
              <IdCard className="input-icon" size={18} />
              <input
                type="text"
                id="username"
                placeholder="Contoh: ADM-DESA-01"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Input Kata Sandi */}
          <div className="form-group">
            <div className="label-row">
              <label htmlFor="password" className="form-label">
                KATA SANDI
              </label>
              <a href="#lupa-sandi" className="forgot-link">
                Lupa Kata Sandi?
              </a>
            </div>
            <div className="input-wrapper">
              <Lock className="input-icon" size={18} />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="toggle-password-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Tampilkan kata sandi"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Tombol Masuk */}
          <button type="submit" className="submit-btn">
            <span>Masuk Sistem</span>
            <ArrowRight size={18} />
          </button>
        </form>

        {/* Link Kembali ke Beranda */}
        <div className="back-link-wrapper">
          <a href="#beranda" className="back-link">
            <ArrowLeftCircle size={15} />
            <span>Kembali ke Beranda</span>
          </a>
        </div>

        {/* Kotak Peringatan Keamanan */}
        <div className="security-alert-box">
          <ShieldCheck className="security-icon" size={20} />
          <p className="security-text">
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
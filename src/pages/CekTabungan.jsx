import React, { useState } from 'react';
import { Search, CheckCircle2, UserSearch, Building2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import './CekTabungan.css';

const CekTabungan = () => {
  const [nomorKartu, setNomorKartu] = useState('');
  const [hasilCari, setHasilCari] = useState(null);

  const handleCekSaldo = (e) => {
    e.preventDefault();
    if (!nomorKartu.trim()) {
      setHasilCari(null);
      return;
    }
    setHasilCari({
      nomor: nomorKartu.trim().toUpperCase(),
      nama: 'Siti Aminah (Warga RW 02)',
      saldo: 'Rp 145.500',
      totalBerat: '42,5 kg',
      terakhirSetor: 'Sabtu, 28 November 2026',
    });
  };

  return (
    <div className="cek-tabungan-page">
      <Navbar />

      <main className="cek-main">
        {/* KARTU HEADER */}
        <section className="cek-card-box text-left">
          <span className="pill-sync">Sinkronisasi Realtime</span>
          <h1 className="cek-title">CEK SALDO TABUNGAN WARGA</h1>
          <p className="cek-subtitle">
            Pantau akumulasi saldo tabungan dan total setoran sampah rumah
            tangga Anda secara transparan cukup dengan memasukkan Nomor Induk
            Kependudukan (NIK) atau Nomor Kartu Anggota Bank Sampah.
          </p>
        </section>

        {/* KARTU FORM PENCARIAN */}
        <section className="cek-card-box text-left">
          <div className="cek-form-header">
            <span className="dot-green">●</span> Pencarian Data Warga Terdaftar
          </div>

          <form onSubmit={handleCekSaldo}>
            <label className="cek-label">
              MASUKKAN NOMOR KARTU ANGGOTA ATAU 16 DIGIT NIK
            </label>
            <div className="cek-input-row">
              <div className="cek-input-group">
                <span className="cek-input-prefix">
                  NO. KARTU /<br />
                  NIK
                </span>
                <input
                  type="text"
                  placeholder="Contoh: DK-2026-0123"
                  value={nomorKartu}
                  onChange={(e) => setNomorKartu(e.target.value)}
                />
                {nomorKartu && (
                  <button
                    type="button"
                    className="btn-reset-input"
                    onClick={() => {
                      setNomorKartu('');
                      setHasilCari(null);
                    }}
                  >
                    Reset
                  </button>
                )}
              </div>

              <button type="submit" className="btn-cek-saldo">
                <Search size={16} />
                <span>Cek Saldo</span>
              </button>
            </div>
          </form>

          <div className="cek-form-footer">
            <span className="sync-info">
              <CheckCircle2 size={14} /> Data tersinkronisasi dengan Buku Kas
              Induk RW 02 Desa Kebraon (Pembaruan terakhir: Hari ini 09:40 WIB)
            </span>
            <span className="lupa-info">
              Lupa nomor kartu? Cukup ketik 16 digit NIK
            </span>
          </div>
        </section>

        {/* KARTU HASIL / EMPTY STATE */}
        <section className="cek-card-box cek-result-box">
          {!hasilCari ? (
            <div className="empty-state-content">
              <div className="empty-icon">
                <UserSearch size={76} strokeWidth={1.5} />
              </div>
              <h2>Belum Ada Data yang Dicari</h2>
              <p>
                Silahkan masukkan 16 digit NIK atau Nomor Kartu Anggota pada
                kolom di atas, lalu klik tombol &apos;Cek Saldo&apos; untuk
                menampilkan rincian tabungan dan riwayat setoran Anda.
              </p>
            </div>
          ) : (
            <div className="saldo-found-box text-left">
              <div className="saldo-found-header">
                <div>
                  <span className="pill-sync">Data Nasabah Ditemukan</span>
                  <h3>{hasilCari.nama}</h3>
                  <p className="nasabah-id">ID Anggota: {hasilCari.nomor}</p>
                </div>
                <div className="saldo-nominal-box">
                  <span>Total Saldo Tabungan</span>
                  <h2>{hasilCari.saldo}</h2>
                </div>
              </div>
              <div className="saldo-stats-row">
                <div className="stat-item">
                  <span>Total Sampah Terkumpul</span>
                  <strong>{hasilCari.totalBerat}</strong>
                </div>
                <div className="stat-item">
                  <span>Setoran Terakhir</span>
                  <strong>{hasilCari.terakhirSetor}</strong>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-info text-left">
              <p className="footer-heading">
                <Building2 size={15} /> INFORMASI SEKRETARIAT &amp; LAYANAN
              </p>
              <p className="footer-address">
                Sekretariat Bank Sampah Desa Kebraon: Balai Desa RW 01-05, Desa
                Kebraon • Kontak: 0812-3456-7890 • Jam Layanan: Senin – Sabtu
                08.00 – 14.00 WIB
              </p>
            </div>
            <div className="footer-status">
              <p className="status-text">
                ● STATUS SISTEM: <strong>PRODUKSI AKTIF</strong>
              </p>
              <span className="badge-eco">DESA RAMAH LINGKUNGAN</span>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © 2026 Bank Sampah Desa Kebraon. Bersama mewujudkan desa bersih
              dan lestari.
            </p>
            <div className="footer-links">
              <a href="#panduan">Panduan Warga</a>
              <span>•</span>
              <a href="#privasi">Kebijakan Privasi</a>
              <span>•</span>
              <a href="#ketentuan">Ketentuan Layanan</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CekTabungan;
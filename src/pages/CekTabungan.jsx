import React, { useState } from 'react';
import {
  Search,
  AlertTriangle,
  RefreshCw,
  UserSquare2,
  MapPin,
  CreditCard,
  Wallet,
  Scale,
  TrendingUp,
  Building2,
  ChevronRight,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import './CekTabungan.css';

const DATA_WARGA_SIMULASI = {
  'DK-2026-0123': {
    idWarga: '#DK-2026-0123',
    tanggalRegistrasi: '12 Januari 2026',
    nama: 'Bpk. Bambang Supriyadi',
    alamat: 'RT 003 / RW 009',
    desa: 'Desa Kebraon',
    noKartu: 'DK-2026-0123',
    nikMasked: 'NIK: 3201***********02',
    nikAsli: '3201010101850002',
    totalSaldo: 'Rp 450.000',
    frekuensi: 14,
    rataRataBerat: 'Rata-rata 0,55 kg per bulan',
    totalBerat: '5.5',
    keteranganBerat: 'Akumulasi bersih dari seluruh transaksi',
    komposisi: ['Logam: 3 kg', 'Kertas: 1,5 kg', 'Plastik: 1 kg'],
    riwayat: [
      {
        id: 1,
        tanggal: '14 April 2025',
        judul: 'Setoran Sampah (Kardus & Plastik)',
        lokasi: 'Pos Timbang: Balai RW 02',
        petugas: 'Petugas: Hendra',
        kategori: 'Setoran Sampah',
        berat: '12.5 Kg',
        nominal: '+ Rp 38.500',
        isPenarikan: false,
        status: 'Selesai / Terverifikasi',
      },
      {
        id: 2,
        tanggal: '7 Mei 2026',
        judul: 'Setoran Sampah (Kaleng Aluminium)',
        lokasi: 'Pos Timbang: Balai RW 02',
        petugas: 'Petugas: Hendra',
        kategori: 'Setoran Sampah',
        berat: '8.0 Kg',
        nominal: '+ Rp 54.000',
        isPenarikan: false,
        status: 'Selesai / Terverifikasi',
      },
      {
        id: 3,
        tanggal: '26 Juli 2026',
        judul: 'Penarikan Tunai Saldo',
        lokasi: 'Sekretariat Pusat Bank Sampah',
        petugas: 'Petugas: Siti M.',
        kategori: 'Penarikan Saldo',
        berat: '-',
        nominal: '- Rp 78.000',
        isPenarikan: true,
        status: 'Selesai / Cair',
      },
      {
        id: 4,
        tanggal: '13 September 2026',
        judul: 'Setoran Sampah (Gelas Plastik)',
        lokasi: 'Pos Timbang: Balai RW 02',
        petugas: 'Petugas: Hendra',
        kategori: 'Setoran Sampah',
        berat: '2.0 Kg',
        nominal: '+ Rp 34.000',
        isPenarikan: false,
        status: 'Selesai / Terverifikasi',
      },
      {
        id: 5,
        tanggal: '17 Oktober 2026',
        judul: 'Setoran Sampah (Koran Bekas)',
        lokasi: 'Pos Timbang: Balai RW 02',
        petugas: 'Petugas: Hendra',
        kategori: 'Setoran Sampah',
        berat: '4.0 Kg',
        nominal: '+ Rp 62.000',
        isPenarikan: false,
        status: 'Selesai / Terverifikasi',
      },
    ],
  },
};

const ITEMS_PER_PAGE = 5;

const CekTabungan = () => {
  const [inputNomor, setInputNomor] = useState('');
  const [statusPencarian, setStatusPencarian] = useState('idle');
  const [dataWarga, setDataWarga] = useState(null);
  const [filterMutasi, setFilterMutasi] = useState('Semua Transaksi');
  const [halamanAktif, setHalamanAktif] = useState(1);

  const handleCekSaldo = (e) => {
    e.preventDefault();
    const query = inputNomor.trim().toUpperCase();

    if (!query) {
      setStatusPencarian('error');
      setDataWarga(null);
      return;
    }

    const hasil =
      DATA_WARGA_SIMULASI[query] ||
      Object.values(DATA_WARGA_SIMULASI).find((w) => w.nikAsli === query);

    if (hasil) {
      setDataWarga(hasil);
      setStatusPencarian('found');
      setFilterMutasi('Semua Transaksi');
      setHalamanAktif(1);
    } else {
      setDataWarga(null);
      setStatusPencarian('error');
    }
  };

  const handleReset = () => {
    setInputNomor('');
    setStatusPencarian('idle');
    setDataWarga(null);
    setFilterMutasi('Semua Transaksi');
    setHalamanAktif(1);
  };

  const riwayatTerfilter = dataWarga
    ? dataWarga.riwayat.filter((item) => {
        if (filterMutasi === 'Semua Transaksi') return true;
        return item.kategori === filterMutasi;
      })
    : [];

  const totalHalaman = Math.max(
    1,
    Math.ceil(riwayatTerfilter.length / ITEMS_PER_PAGE)
  );
  const indexMulai = (halamanAktif - 1) * ITEMS_PER_PAGE;
  const riwayatTampil = riwayatTerfilter.slice(
    indexMulai,
    indexMulai + ITEMS_PER_PAGE
  );
  const jumlahBarisKosong = Math.max(0, ITEMS_PER_PAGE - riwayatTampil.length);

  return (
    <div className="cek-page">
      <Navbar />

      <main className="cek-main">
        <section className="cek-header-card">
          <span className="badge-realtime">Sinkronisasi Realtime</span>
          <h1 className="cek-title">CEK SALDO TABUNGAN WARGA</h1>
          <p className="cek-subtitle">
            Pantau akumulasi saldo tabungan dan total setoran sampah rumah tangga
            Anda secara transparan cukup dengan memasukkan Nomor Induk
            Kependudukan (NIK) atau Nomor Kartu Anggota Bank Sampah.
          </p>
        </section>

        <section className="cek-search-card">
          <div className="search-card-header">
            <span className="dot-green">●</span>
            <span>Pencarian Data Warga Terdaftar</span>
          </div>

          <form onSubmit={handleCekSaldo}>
            <label className="search-label" htmlFor="input-nomor-warga">
              MASUKKAN NOMOR KARTU ANGGOTA ATAU 16 DIGIT NIK
            </label>

            <div className="search-bar-row">
              <div
                className={`search-input-box ${
                  statusPencarian === 'error' ? 'input-error' : ''
                }`}
              >
                <span className="input-prefix">
                  NO. KARTU /
                  <br />
                  NIK
                </span>
                <input
                  id="input-nomor-warga"
                  type="text"
                  autoComplete="off"
                  placeholder="Contoh: DK-2026-0123 atau 3201010101850002"
                  value={inputNomor}
                  onChange={(e) => setInputNomor(e.target.value)}
                />
                <button
                  type="button"
                  className={`btn-reset-inline ${
                    !inputNomor && statusPencarian === 'idle' ? 'is-empty' : ''
                  }`}
                  onClick={handleReset}
                >
                  Reset
                </button>
              </div>

              <button type="submit" className="btn-cek-saldo">
                <Search size={16} />
                <span>Cek Saldo</span>
              </button>
            </div>

            {statusPencarian === 'error' && (
              <p className="search-feedback error">
                <AlertTriangle size={14} />
                <span>Nomor Kartu Anggota atau NIK tidak terdaftar</span>
              </p>
            )}

            {statusPencarian === 'found' && (
              <p className="search-feedback success">
                <RefreshCw size={13} />
                <span>
                  Data tersinkronisasi dengan Buku Kas Induk RW 02 Desa Kebraon
                  (Pembaruan terakhir: Hari ini, 09:42 WIB)
                </span>
              </p>
            )}
          </form>
        </section>

        {statusPencarian !== 'found' && (
          <section className="cek-empty-card">
            <div className="empty-icon-wrapper">
              <UserSquare2 size={84} strokeWidth={1.6} />
            </div>
            <h2 className="empty-title">Belum Ada Data yang Dicari</h2>
            <p className="empty-desc">
              Silahkan masukkan 16 digit NIK atau Nomor Kartu Anggota pada kolom
              di atas, lalu klik tombol &apos;Cek Saldo&apos; untuk menampilkan
              rincian tabungan dan riwayat setoran Anda.
            </p>
          </section>
        )}

        {statusPencarian === 'found' && dataWarga && (
          <>
            <section className="profil-summary-card">
              <div className="profil-top-bar">
                <div className="profil-meta-left">
                  <span className="badge-aktif-verif">
                    ● Status: Aktif Terverifikasi
                  </span>
                  <span className="meta-id">
                    ID Warga: <strong>{dataWarga.idWarga}</strong>
                  </span>
                  <span className="meta-reg">
                    Tanggal Registrasi: {dataWarga.tanggalRegistrasi}
                  </span>
                </div>
                <span className="meta-kartu-label">
                  KARTU TABUNGAN SAMPAH DESA KEBRAON
                </span>
              </div>

              <div className="identitas-grid">
                <div className="info-box-item">
                  <div className="avatar-warga-box">
                    <svg
                      viewBox="0 0 64 64"
                      width="48"
                      height="48"
                      aria-hidden="true"
                    >
                      <rect width="64" height="64" rx="8" fill="#dbeafe" />
                      <path
                        d="M14 64c0-10 8-16 18-16s18 6 18 16"
                        fill="#1e293b"
                      />
                      <path d="M27 48l5 9 5-9z" fill="#ffffff" />
                      <path d="M31 50h2l1 8h-4z" fill="#dc2626" />
                      <rect
                        x="27"
                        y="39"
                        width="10"
                        height="10"
                        rx="4"
                        fill="#eab38f"
                      />
                      <ellipse cx="32" cy="27" rx="11" ry="13" fill="#f1c29b" />
                      <path
                        d="M21 24c0-7 5-12 11-12s11 5 11 12c-2-4-6-6-11-6s-9 2-11 6z"
                        fill="#1f2937"
                      />
                      <circle cx="28" cy="27" r="1.3" fill="#1f2937" />
                      <circle cx="36" cy="27" r="1.3" fill="#1f2937" />
                      <path
                        d="M29 33c2 1.5 4 1.5 6 0"
                        stroke="#9a6b4c"
                        strokeWidth="1.5"
                        fill="none"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <span className="info-micro-label upper">
                      KEPALA KELUARGA
                    </span>
                    <p className="info-main-val">{dataWarga.nama}</p>
                  </div>
                </div>

                <div className="info-box-item">
                  <div className="info-icon-circle">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="info-micro-label">Alamat Domisili</span>
                    <p className="info-main-val">{dataWarga.alamat}</p>
                    <span className="info-sub-val">{dataWarga.desa}</span>
                  </div>
                </div>

                <div className="info-box-item">
                  <div className="info-icon-circle">
                    <CreditCard size={18} />
                  </div>
                  <div>
                    <span className="info-micro-label">
                      Nomor Kartu Anggota atau NIK
                    </span>
                    <p className="info-main-val">{dataWarga.noKartu}</p>
                    <span className="info-sub-val">{dataWarga.nikMasked}</span>
                  </div>
                </div>
              </div>

              <hr className="profil-divider" />

              <div className="statistik-grid">
                <div className="saldo-box-highlight">
                  <div className="saldo-box-top">
                    <span className="info-micro-label upper">TOTAL SALDO</span>
                    <div className="icon-badge-soft">
                      <Wallet size={18} />
                    </div>
                  </div>
                  <p className="saldo-nominal">{dataWarga.totalSaldo}</p>
                  <p className="saldo-note">
                    Dapat ditarik tunai melalui kasir balai desa,{' '}
                    <strong>
                      dikonversi ke token listrik PLN, atau dialokasikan
                    </strong>{' '}
                    untuk iuran PBB.
                  </p>
                </div>

                <div className="stat-right-stack">
                  <div className="stat-box-wide">
                    <div>
                      <span className="info-micro-label upper">
                        FREKUENSI SETORAN
                      </span>
                      <p className="stat-big-num">
                        {dataWarga.frekuensi} <span>Kali</span>
                      </p>
                      <span className="info-sub-val">
                        {dataWarga.rataRataBerat}
                      </span>
                    </div>
                    <div className="icon-badge-soft">
                      <TrendingUp size={17} />
                    </div>
                  </div>

                  <div className="stat-bottom-two">
                    <div className="stat-box-small">
                      <div>
                        <span className="info-micro-label upper">
                          TOTAL BERAT SAMPAH DISETOR
                        </span>
                        <p className="stat-big-num">
                          {dataWarga.totalBerat} <span>Kg</span>
                        </p>
                        <span className="info-sub-val">
                          {dataWarga.keteranganBerat}
                        </span>
                      </div>
                      <div className="icon-badge-soft">
                        <Scale size={17} />
                      </div>
                    </div>

                    <div className="stat-box-small column-layout">
                      <span className="info-micro-label upper">
                        KOMPOSISI MATERIAL TERKUMPUL
                      </span>
                      <div className="komposisi-tags">
                        {dataWarga.komposisi.map((item, idx) => (
                          <span key={idx} className="tag-material">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="mutasi-card">
              <div className="mutasi-header">
                <div>
                  <span className="mutasi-eyebrow">
                    ● TABEL RIWAYAT MUTASI
                  </span>
                  <h2 className="mutasi-title">
                    Riwayat Transaksi Penimbangan &amp; Transaksi
                  </h2>
                </div>

                <div className="mutasi-filter-group">
                  {['Semua Transaksi', 'Setoran Sampah', 'Penarikan Saldo'].map(
                    (tab) => (
                      <button
                        key={tab}
                        type="button"
                        className={`mutasi-tab-btn ${
                          filterMutasi === tab ? 'active' : ''
                        }`}
                        onClick={() => {
                          setFilterMutasi(tab);
                          setHalamanAktif(1);
                        }}
                      >
                        {tab}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="mutasi-table-wrapper">
                <table className="mutasi-table">
                  <thead>
                    <tr>
                      <th>REF / TANGGAL</th>
                      <th>JENIS TRANSAKSI &amp; DESKRIPSI</th>
                      <th>BERAT (KG)</th>
                      <th>NOMINAL (RP)</th>
                      <th>STATUS VERIFIKASI</th>
                    </tr>
                  </thead>
                  <tbody>
                    {riwayatTampil.map((row) => (
                      <tr key={row.id}>
                        <td className="td-tanggal">{row.tanggal}</td>
                        <td>
                          <p className="td-judul">{row.judul}</p>
                          <span className="td-meta">
                            {row.lokasi} &nbsp;•&nbsp; {row.petugas}
                          </span>
                        </td>
                        <td className="td-berat">{row.berat}</td>
                        <td
                          className={`td-nominal ${
                            row.isPenarikan ? 'minus' : 'plus'
                          }`}
                        >
                          {row.nominal}
                        </td>
                        <td>
                          <span
                            className={`badge-verif ${
                              row.isPenarikan ? 'cair' : 'selesai'
                            }`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}

                    {Array.from({ length: jumlahBarisKosong }).map((_, idx) => (
                      <tr
                        key={`empty-${idx}`}
                        className="tr-empty-placeholder"
                        aria-hidden="true"
                      >
                        <td className="td-tanggal">&nbsp;</td>
                        <td>
                          <p className="td-judul">&nbsp;</p>
                          <span className="td-meta">&nbsp;</span>
                        </td>
                        <td className="td-berat">&nbsp;</td>
                        <td className="td-nominal">&nbsp;</td>
                        <td>
                          <span className="badge-verif">&nbsp;</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mutasi-pagination">
                <div className="pagination-pill">
                  {Array.from({ length: totalHalaman }, (_, idx) => idx + 1).map(
                    (page) => (
                      <button
                        key={page}
                        type="button"
                        className={`page-btn ${
                          halamanAktif === page ? 'active' : ''
                        }`}
                        onClick={() => setHalamanAktif(page)}
                      >
                        {page}
                      </button>
                    )
                  )}

                  {totalHalaman > 1 && (
                    <button
                      type="button"
                      className="page-btn"
                      disabled={halamanAktif >= totalHalaman}
                      onClick={() =>
                        setHalamanAktif((prev) =>
                          Math.min(totalHalaman, prev + 1)
                        )
                      }
                    >
                      <ChevronRight size={14} />
                    </button>
                  )}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-top">
            <div className="footer-info text-left">
              <p className="footer-heading">
                <Building2 size={15} /> INFORMASI SEKRETARIAT &amp; LAYANAN
              </p>
              <p className="footer-address">
                Sekretariat Bank Sampah Desa Kebraon: Balai Desa RW 009, Desa
                Kebraon • Kontak: 0812-3456-7890
                <br />
                - Jam Layanan: Minggu 08.00 - 12.00 WIB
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
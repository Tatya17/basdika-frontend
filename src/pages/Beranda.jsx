import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Wallet,
  BookOpen,
  Calendar,
  Clock,
  MapPin,
  FileText,
  Info,
  Building2,
  X,
  CheckSquare,
  XSquare,
} from 'lucide-react';

import Navbar from '../components/Navbar';
import bannerHero from '../assets/banner.png';
import botolPet from '../assets/botol-pet.png';
import botolKaca from '../assets/botol-kaca.png';
import kertasHvs from '../assets/kertas-hvs.png';
import kalengAluminium from '../assets/kaleng-aluminium.png';
import kardusCokelat from '../assets/kardus-cokelat.png';
import besiTua from '../assets/besi-tua.png';
import tutupHdpe from '../assets/tutup-hdpe.png';
import gelasPp from '../assets/gelas-pp.png';

import './Beranda.css';

const DATA_SAMPAH = [
  {
    id: 1,
    kategori: 'Plastik',
    nama: 'Botol Plastik PET Bersih',
    harga: 'Rp 3.500',
    gambar: botolPet,
    syaratDiterima: [
      'Kosong & Kering: Tidak ada sisa air, minuman manis, atau cairan apa pun di dalam botol.',
      'Lepas Label & Tutup: Merek plastik luar dan tutup botol sudah dilepas (tutup botol bisa dikumpulkan terpisah ke kategori Tutup Botol HDPE).',
      'Diremas / Dipipihkan: Botol sudah ditekan atau diinjak hingga pipih agar tidak memakan tempat saat ditimbang.',
      'Warna Bening Transparan: Khusus botol bening atau biru sangat muda (seperti botol air mineral).',
    ],
    tidakDiterima: [
      'Bekas Minyak & Kimia: Botol bekas minyak goreng, oli, sabun cair, sampo, atau cairan pembersih.',
      'Berwarna Gelap / Pekat: Botol berwarna hijau tua, cokelat, merah, atau hitam (seperti botol teh/minuman berenergi tertentu).',
      'Kotor Berlumpur: Botol yang bagian dalam atau luarnya penuh tanah, lumut, atau sampah lain di dalamnya (seperti puntung rokok).',
    ],
  },
  {
    id: 2,
    kategori: 'Kaca',
    nama: 'Botol Kaca Bening Utuh',
    harga: 'Rp 1.000',
    gambar: botolKaca,
    syaratDiterima: [
      'Kondisi utuh, tidak pecah, dan tidak retak tajam.',
      'Bersih dari sisa cairan (sirup, kecap, minuman) dan tidak berbau menyengat.',
      'Tutup botol logam/plastik sudah dilepas.',
    ],
    tidakDiterima: [
      'Beling atau pecahan kaca (demi keamanan petugas).',
      'Botol bekas bahan kimia, pestisida, atau oli.',
    ],
  },
  {
    id: 3,
    kategori: 'Kertas',
    nama: 'Kertas HVS Bekas / Koran',
    harga: 'Rp 1.800',
    gambar: kertasHvs,
    syaratDiterima: [
      'Kondisi kering, tidak lembap, dan tidak berjamur.',
      'Bebas dari klip besi besar, jilid spiral kawat, atau map plastik.',
      'Sudah ditumpuk rapi atau diikat.',
    ],
    tidakDiterima: [
      'Kertas basah, berminyak (seperti kertas bungkus gorengan), atau kotor tanah.',
      'Kertas tisu, struk belanja (thermal paper), dan kertas berlapis plastik/laminasi.',
    ],
  },
  {
    id: 4,
    kategori: 'Logam',
    nama: 'Kaleng Minuman Aluminium',
    harga: 'Rp 14.000',
    gambar: kalengAluminium,
    syaratDiterima: [
      'Kosong dan sudah dibilas bersih dari sisa minuman manis/soda.',
      'Dalam kondisi kering dan sudah dipipihkan/diremas.',
      'Khusus kaleng bahan aluminium ringan (seperti kaleng soda/minuman bersoda).',
    ],
    tidakDiterima: [
      'Kaleng berkarat parah, kotor berlumpur, atau berisi cairan.',
      'Kaleng berbahan besi tebal (seperti kaleng susu kental manis atau kaleng sarden—masuk kategori logam/besi terpisah).',
    ],
  },
  {
    id: 5,
    kategori: 'Kertas',
    nama: 'Kardus Box Cokelat Kering',
    harga: 'Rp 2.200',
    gambar: kardusCokelat,
    syaratDiterima: [
      'Kondisi kering sepenuhnya dan tidak lapuk/lembap.',
      'Sudah dilipat pipih agar hemat tempat saat ditimbang.',
      'Lakban plastik dan staples besar sebisa mungkin sudah dilepas.',
    ],
    tidakDiterima: [
      'Kardus basah, terkena minyak/sisa makanan (seperti kotak pizza kotor).',
      'Kemasan karton minuman berlapis aluminium foil di dalamnya (seperti kotak susu UHT/Tetra Pak).',
    ],
  },
  {
    id: 6,
    kategori: 'Logam',
    nama: 'Besi Tua / Seng Campur',
    harga: 'Rp 4.500',
    gambar: besiTua,
    syaratDiterima: [
      'Berupa potongan besi, seng bekas atap, paku, kawat, atau peralatan logam rumah tangga.',
      'Sudah dipisahkan dari komponen non-logam (seperti kayu, karet, atau plastik tebal).',
    ],
    tidakDiterima: [
      'Barang elektronik utuh (masuk kategori e-waste).',
      'Tabung gas bertekanan atau kaleng aerosol (seperti kaleng obat nyamuk semprot) yang belum dikosongkan.',
    ],
  },
  {
    id: 7,
    kategori: 'Plastik',
    nama: 'Plastik Tutup Botol HDPE',
    harga: 'Rp 3.800',
    gambar: tutupHdpe,
    syaratDiterima: [
      'Khusus tutup botol minuman atau galon berbahan plastik keras (HDPE/PP).',
      'Dalam keadaan bersih, kering, dan sudah dilepas dari botolnya.',
      'Boleh dicampur berbagai warna.',
    ],
    tidakDiterima: [
      'Tutup botol berbahan logam/seng atau gabus.',
      'Tutup wadah bekas cairan kimia berbahaya atau oli.',
    ],
  },
  {
    id: 8,
    kategori: 'Plastik',
    nama: 'Gelas Plastik PP Bening',
    harga: 'Rp 4.000',
    gambar: gelasPp,
    syaratDiterima: [
      'Kosong & Kering: Sudah dibilas dari sisa minuman manis/sirup dan dikeringkan.',
      'Lepas Lid / Tutup Plastik: Lapisan penutup atas (seal plastik/aluminium) dan sedotan sudah dilepas sepenuhnya.',
      'Bening Tanpa Sablon Tebal: Gelas plastik bening transparan atau berlogo cetak tipis (seperti gelas air mineral kemasan).',
      'Ditumpuk Rapi: Disusun bertumpuk ke atas agar hemat ruang dan mudah dihitung/ditimbang.',
    ],
    tidakDiterima: [
      'Gelas Berwarna / Sablon Penuh: Gelas plastik berwarna pekat atau gelas minuman kekinian yang penuh sablon tebal (masuk kategori gelas PP warna/campur yang harganya berbeda).',
      'Masih Ada Sisa Sedotan/Lid: Gelas yang masih menempel plastik penutup atas atau berisi sedotan dan tisu di dalamnya.',
      'Gelas Kertas / Styrofoam: Paper cup kopi atau gelas gabus (styrofoam).',
    ],
  },
];

const KATEGORI_LIST = ['Semua', 'Plastik', 'Kertas', 'Logam', 'Kaca'];

const Beranda = () => {
  const [activeTab, setActiveTab] = useState('beranda');
  const [kategoriAktif, setKategoriAktif] = useState('Semua');
  const [selectedItem, setSelectedItem] = useState(null);

  const katalogTampil =
    kategoriAktif === 'Semua'
      ? DATA_SAMPAH
      : DATA_SAMPAH.filter((item) => item.kategori === kategoriAktif);

  return (
    <div className="beranda-page">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* KONTEN UTAMA */}
      <main className="main-content" id="beranda">
        {/* HERO SECTION */}
        <section className="hero-section">
          <h1 className="hero-title">
            Ubah Sampah Jadi Berkah &amp; Tabungan Nyata
          </h1>
          <p className="hero-subtitle">
            Kelola limbah rumah tangga Anda secara mandiri bersama Bank Sampah
            Desa Kebraon. Bersihkan lingkungan desa sekaligus kumpulkan saldo
            tabungan untuk masa depan.
          </p>

          <div className="hero-buttons">
            <Link to="/cek-tabungan" className="btn-primary-green">
              <Wallet size={16} />
              <span>Cek Saldo Tabungan</span>
            </Link>
            <button
              type="button"
              className="btn-outline-white"
              onClick={() => {
                setActiveTab('katalog');
                document
                  .getElementById('katalog')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <BookOpen size={16} />
              <span>Lihat Katalog Harga</span>
            </button>
          </div>

          <div className="hero-banner-wrapper">
            <img
              src={bannerHero}
              alt="Sulap Sampah Jadi Amal & Tabungan"
              className="hero-banner-img"
            />
          </div>
        </section>

        {/* JADWAL OPERASIONAL PENIMBANGAN */}
        <section className="jadwal-section" id="jadwal">
          <div className="jadwal-header">
            <div className="text-left">
              <span className="section-eyebrow">
                <Calendar size={13} /> JADWAL RUTIN LAYANAN
              </span>
              <h2 className="section-title">Jadwal Operasional Penimbangan</h2>
              <p className="section-desc">
                Kunjungi pos terdekat di lingkungan RW Anda sesuai jadwal
                berikut
              </p>
            </div>
            <span className="badge-status-buka">● STATUS : SEDANG BUKA</span>
          </div>

          <div className="jadwal-grid">
            <div className="jadwal-card">
              <div className="jadwal-card-top">
                <div className="icon-box-green">
                  <Calendar size={18} />
                </div>
                <span className="pill-tag">3x Seminggu</span>
              </div>
              <h3 className="jadwal-card-title">Senin, Rabu, &amp; Sabtu</h3>
              <p className="jadwal-card-text">
                Rincian penimbangan sampah anorganik pilahan warga secara rutin
                setiap minggunya untuk wilayah zona utama.
              </p>
              <div className="jadwal-card-footer">
                <span>FREKUENSI: 3X / MINGGU</span>
                <span className="text-green-bold">● BUKA RUTIN</span>
              </div>
            </div>

            <div className="jadwal-card">
              <div className="jadwal-card-top">
                <div className="icon-box-green">
                  <Clock size={18} />
                </div>
                <span className="pill-tag">Jam Kerja</span>
              </div>
              <h3 className="jadwal-card-title">08.00 - 14.00 WIB</h3>
              <p className="jadwal-card-text">
                Waktu istirahat petugas pukul 12.00 – 13.00 WIB. Seluruh
                pencatatan dan penginputan buku tabungan dilakukan langsung di
                tempat.
              </p>
              <div className="jadwal-card-footer">
                <span>Istirahat: 12.00 – 13.00</span>
                <span className="text-green-bold">● REAL-TIME INPUT</span>
              </div>
            </div>

            <div className="jadwal-card">
              <div className="jadwal-card-top">
                <div className="icon-box-green">
                  <MapPin size={18} />
                </div>
                <span className="pill-tag">5 Titik Pos</span>
              </div>
              <h3 className="jadwal-card-title">Balai Warga RW 01 - RW 05</h3>
              <p className="jadwal-card-text">
                Pos pelayanan penimbangan tersebar di setiap Balai Warga RT/RW
                Desa Kebraon untuk memudahkan akses warga.
              </p>
              <div className="jadwal-card-footer">
                <span>LOKASI: DESA KEBRAON</span>
                <span className="text-green-bold">● TERJANGKAU</span>
              </div>
            </div>
          </div>
        </section>

        {/* KATALOG ESTIMASI HARGA SAMPAH */}
        <section className="katalog-section" id="katalog">
          <div className="katalog-header">
            <div className="text-left">
              <h2 className="section-title">Katalog Estimasi Harga Sampah</h2>
              <p className="section-desc">
                Daftar patokan harga beli per kilogram sampah terpilah kering
                dan bersih
              </p>
            </div>
            <span className="badge-update">
              <Clock size={13} /> PEMBARUAN: <strong>MINGGU INI</strong>
            </span>
          </div>

          <div className="filter-tabs">
            {KATEGORI_LIST.map((kat) => (
              <button
                key={kat}
                type="button"
                className={`filter-btn ${kategoriAktif === kat ? 'active' : ''}`}
                onClick={() => setKategoriAktif(kat)}
              >
                {kat}
              </button>
            ))}
          </div>

          <div className="katalog-grid-wrapper">
            <div className="katalog-grid">
              {katalogTampil.map((item) => (
                <div key={item.id} className="produk-card">
                  <div className="produk-img-box">
                    <img src={item.gambar} alt={item.nama} />
                  </div>
                  <div className="produk-body">
                    <span className="produk-kategori-badge">
                      {item.kategori}
                    </span>
                    <h3 className="produk-nama">{item.nama}</h3>
                    <p className="produk-label-harga">Estimasi Harga:</p>
                    <p className="produk-harga">
                      {item.harga} <span>/ kg</span>
                    </p>
                    <button
                      type="button"
                      className="btn-detail-syarat"
                      onClick={() => setSelectedItem(item)}
                    >
                      <FileText size={14} />
                      <span>Detail Persyaratan</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CATATAN SISTEM */}
        <div className="system-note-bar">
          <div className="system-note-left">
            <span className="note-icon">
              <Info size={16} />
            </span>
            <span>
              <strong>[ CATATAN SISTEM ]</strong> Harga dapat berubah
              sewaktu-waktu sesuai fluktuasi pasar daur ulang pengepul resmi.
            </span>
          </div>
          <span className="system-code">KODE VERIFIKASI: VER-2026-BS-08</span>
        </div>
      </main>

      {/* POPUP MODAL DETAIL PERSYARATAN */}
      {selectedItem && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="modal-syarat-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-syarat-top">
              <span className="produk-kategori-badge">
                {selectedItem.kategori}
              </span>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedItem(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-syarat-img">
              <img src={selectedItem.gambar} alt={selectedItem.nama} />
            </div>

            <h3 className="modal-syarat-title">{selectedItem.nama}</h3>

            <div className="modal-syarat-content">
              <p className="syarat-heading diterima">
                <CheckSquare size={14} /> Syarat Diterima:
              </p>
              <ol className="syarat-list">
                {selectedItem.syaratDiterima.map((poin, idx) => (
                  <li key={idx}>{poin}</li>
                ))}
              </ol>

              <p className="syarat-heading ditolak">
                <XSquare size={14} /> Tidak Diterima:
              </p>
              <ol className="syarat-list">
                {selectedItem.tidakDiterima.map((poin, idx) => (
                  <li key={idx}>{poin}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      )}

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

export default Beranda;
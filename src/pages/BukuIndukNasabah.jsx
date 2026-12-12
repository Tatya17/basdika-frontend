import React, { useState, useMemo } from 'react';
import {
  Search,
  UserPlus,
  Plus,
  ArrowUp,
  Pencil,
  Trash2,
  Download,
  ChevronRight,
  X,
  CheckCircle2,
  AlertCircle,
  Wallet,
  Scale,
  Users,
} from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import './BukuIndukNasabah.css';

const DATA_AWAL_NASABAH = [
  {
    id: 1,
    noKartu: 'BS-0821-4491',
    nik: '3578041505800001',
    nama: 'Bpk. Bambang',
    rt: 'RT 003',
    rw: 'RW 009',
    hp: '0812-3456-7801',
    saldo: 95000,
    status: 'Aktif',
  },
  {
    id: 2,
    noKartu: 'BS-0821-4492',
    nik: '3578046708920007',
    nama: 'Ibu Siti Aisyah',
    rt: 'RT 006',
    rw: 'RW 009',
    hp: '0812-3456-7802',
    saldo: 825000,
    status: 'Aktif',
  },
  {
    id: 3,
    noKartu: 'BS-0821-4493',
    nik: '3578041203750003',
    nama: 'Bpk. Asepian',
    rt: 'RT 004',
    rw: 'RW 009',
    hp: '0812-3456-7803',
    saldo: 0,
    status: 'Non-Aktif',
  },
  {
    id: 4,
    noKartu: 'BS-0821-4494',
    nik: '3578045511880004',
    nama: 'Ibu Ratna',
    rt: 'RT 005',
    rw: 'RW 009',
    hp: '0812-3456-7804',
    saldo: 4550000,
    status: 'Aktif',
  },
  {
    id: 5,
    noKartu: 'BS-0821-4495',
    nik: '3578042107830005',
    nama: 'Bpk. Hendra',
    rt: 'RT 002',
    rw: 'RW 009',
    hp: '0812-3456-7805',
    saldo: 350500,
    status: 'Aktif',
  },
  {
    id: 6,
    noKartu: 'BS-0821-4496',
    nik: '3578041009790006',
    nama: 'Bpk. Yusuf',
    rt: 'RT 005',
    rw: 'RW 009',
    hp: '0812-3456-7806',
    saldo: 0,
    status: 'Non-Aktif',
  },
  {
    id: 7,
    noKartu: 'BS-0821-4497',
    nik: '3578041802910007',
    nama: 'Bpk. Aldebaran',
    rt: 'RT 004',
    rw: 'RW 009',
    hp: '0812-3456-7807',
    saldo: 120000,
    status: 'Aktif',
  },
  {
    id: 8,
    noKartu: 'BS-0821-4498',
    nik: '3578044906850008',
    nama: 'Ibu Aminah',
    rt: 'RT 003',
    rw: 'RW 009',
    hp: '0812-3456-7808',
    saldo: 120000,
    status: 'Aktif',
  },
  {
    id: 9,
    noKartu: 'BS-0821-4499',
    nik: '3578046104950009',
    nama: 'Ibu Lisa',
    rt: 'RT 001',
    rw: 'RW 009',
    hp: '0812-3456-7809',
    saldo: 120000,
    status: 'Aktif',
  },
  {
    id: 10,
    noKartu: 'BS-0821-4500',
    nik: '3578040109970010',
    nama: 'Bpk. Jungkook',
    rt: 'RT 002',
    rw: 'RW 009',
    hp: '0812-3456-7810',
    saldo: 0,
    status: 'Non-Aktif',
  },
];

const KATALOG_SETORAN = [
  { id: 'pet', nama: 'Botol Plastik PET Bersih', harga: 3500 },
  { id: 'kaca', nama: 'Botol Kaca Bening Utuh', harga: 1000 },
  { id: 'hvs', nama: 'Kertas HVS Bekas / Koran', harga: 1800 },
  { id: 'kaleng', nama: 'Kaleng Minuman Aluminium', harga: 14000 },
  { id: 'kardus', nama: 'Kardus Box Cokelat Kering', harga: 2200 },
  { id: 'besi', nama: 'Besi Tua / Seng Campur', harga: 4500 },
];

const DAFTAR_RT = ['RT 001', 'RT 002', 'RT 003', 'RT 004', 'RT 005', 'RT 006'];
const ITEMS_PER_PAGE = 5;

const formatRupiah = (angka) => {
  return 'Rp ' + Number(angka || 0).toLocaleString('id-ID');
};

const BukuIndukNasabah = () => {
  const [daftarNasabah, setDaftarNasabah] = useState(DATA_AWAL_NASABAH);
  const [kataKunci, setKataKunci] = useState('');
  const [filterRt, setFilterRt] = useState('Semua');
  const [filterStatus, setFilterStatus] = useState('Semua');
  const [halamanAktif, setHalamanAktif] = useState(1);

  const [isModalTambahOpen, setIsModalTambahOpen] = useState(false);
  const [tambahNik, setTambahNik] = useState('');
  const [tambahNama, setTambahNama] = useState('');
  const [tambahRt, setTambahRt] = useState('');
  const [tambahRw] = useState('RW 009');
  const [tambahSaldoAwal, setTambahSaldoAwal] = useState('0');
  const [tambahStatus, setTambahStatus] = useState('Aktif');

  const [nasabahSetor, setNasabahSetor] = useState(null);
  const [setorJenisId, setSetorJenisId] = useState('');
  const [setorBerat, setSetorBerat] = useState('');
  const [setorCatatan, setSetorCatatan] = useState('');

  const [nasabahTarik, setNasabahTarik] = useState(null);
  const [tarikNominal, setTarikNominal] = useState('');
  const [tarikKeterangan, setTarikKeterangan] = useState('');

  const [nasabahEdit, setNasabahEdit] = useState(null);
  const [editNik, setEditNik] = useState('');
  const [editNama, setEditNama] = useState('');
  const [editRt, setEditRt] = useState('');
  const [editHp, setEditHp] = useState('');

  const [nasabahHapus, setNasabahHapus] = useState(null);
  const [isModalPdfOpen, setIsModalPdfOpen] = useState(false);
  const [alertBox, setAlertBox] = useState(null);

  const tampilkanAlert = (tipe, judul, pesan) => {
    setAlertBox({ tipe, judul, pesan });
    setTimeout(() => {
      setAlertBox(null);
    }, 4000);
  };

  const nextNoKartu = useMemo(() => {
    const nomorAkhir = 4490 + daftarNasabah.length + 1;
    return `BS-0821-${nomorAkhir}`;
  }, [daftarNasabah.length]);

  const jumlahSemua = daftarNasabah.length;
  const jumlahAktif = daftarNasabah.filter((n) => n.status === 'Aktif').length;
  const jumlahNonAktif = daftarNasabah.filter(
    (n) => n.status === 'Non-Aktif'
  ).length;

  const dataTerfilter = useMemo(() => {
    return daftarNasabah.filter((item) => {
      const q = kataKunci.trim().toLowerCase();
      const cocokCari =
        !q ||
        item.nama.toLowerCase().includes(q) ||
        item.nik.includes(q) ||
        item.noKartu.toLowerCase().includes(q);
      const cocokRt = filterRt === 'Semua' || item.rt === filterRt;
      const cocokStatus =
        filterStatus === 'Semua' || item.status === filterStatus;
      return cocokCari && cocokRt && cocokStatus;
    });
  }, [daftarNasabah, kataKunci, filterRt, filterStatus]);

  const totalHalaman = Math.max(
    1,
    Math.ceil(dataTerfilter.length / ITEMS_PER_PAGE)
  );
  const indexMulai = (halamanAktif - 1) * ITEMS_PER_PAGE;
  const dataTampil = dataTerfilter.slice(
    indexMulai,
    indexMulai + ITEMS_PER_PAGE
  );
  const jumlahBarisKosong = Math.max(0, ITEMS_PER_PAGE - dataTampil.length);

  const handleBukaTambah = () => {
    setTambahNik('');
    setTambahNama('');
    setTambahRt('');
    setTambahSaldoAwal('0');
    setTambahStatus('Aktif');
    setIsModalTambahOpen(true);
  };

  const handleSaldoAwalChange = (e) => {
    const hanyaAngka = e.target.value.replace(/\D/g, '');
    const tanpaNolDepan = hanyaAngka.replace(/^0+(?=\d)/, '');
    setTambahSaldoAwal(tanpaNolDepan === '' ? '0' : tanpaNolDepan);
  };

  const handleSimpanTambah = (e) => {
    e.preventDefault();
    if (tambahNik.trim().length < 16 || !tambahNama.trim() || !tambahRt) {
      tampilkanAlert(
        'error',
        'Gagal Menyimpan Data Warga',
        'Pastikan NIK (16 digit), Nama Lengkap, dan Wilayah RT sudah terisi dengan benar.'
      );
      return;
    }

    const wargaBaru = {
      id: Date.now(),
      noKartu: nextNoKartu,
      nik: tambahNik.trim(),
      nama: tambahNama.trim(),
      rt: tambahRt,
      rw: tambahRw,
      hp: '0812-3456-7890',
      saldo: Number(String(tambahSaldoAwal).replace(/\D/g, '')) || 0,
      status: tambahStatus,
    };

    setDaftarNasabah((prev) => [...prev, wargaBaru]);
    setIsModalTambahOpen(false);
    tampilkanAlert(
      'success',
      'Data Warga Berhasil Ditambahkan',
      `Nasabah Baru (${wargaBaru.noKartu}) telah tersimpan ke Buku Induk.`
    );
  };

  const handleBukaSetor = (nasabah) => {
    setNasabahSetor(nasabah);
    setSetorJenisId('');
    setSetorBerat('');
    setSetorCatatan('');
  };

  const jenisDipilih = KATALOG_SETORAN.find((k) => k.id === setorJenisId);
  const beratAngka = parseFloat(String(setorBerat).replace(',', '.')) || 0;
  const totalSetoranRupiah = jenisDipilih
    ? Math.round(jenisDipilih.harga * beratAngka)
    : 0;

  const handleSimpanSetor = (e) => {
    e.preventDefault();
    if (!jenisDipilih || beratAngka <= 0) {
      tampilkanAlert(
        'error',
        'Setoran Gagal Disimpan',
        `Data setoran untuk ${nasabahSetor.noKartu} belum lengkap. Pastikan jenis dan berat sampah sudah diisi.`
      );
      return;
    }

    setDaftarNasabah((prev) =>
      prev.map((item) =>
        item.id === nasabahSetor.id
          ? {
              ...item,
              saldo: item.saldo + totalSetoranRupiah,
              status: 'Aktif',
            }
          : item
      )
    );

    const kartu = nasabahSetor.noKartu;
    setNasabahSetor(null);
    tampilkanAlert(
      'success',
      'Setoran berhasil tersimpan',
      `Transaksi setoran ${kartu} berhasil dicatat ke Buku Tabungan.`
    );
  };

  const handleBukaTarik = (nasabah) => {
    setNasabahTarik(nasabah);
    setTarikNominal('');
    setTarikKeterangan('');
  };

  const nominalTarikAngka =
    Number(String(tarikNominal).replace(/\D/g, '')) || 0;
  const sisaSaldoTarik = nasabahTarik
    ? Math.max(0, nasabahTarik.saldo - nominalTarikAngka)
    : 0;

  const handleSimpanTarik = (e) => {
    e.preventDefault();
    if (nominalTarikAngka <= 0 || !tarikKeterangan.trim()) {
      tampilkanAlert(
        'error',
        'Penarikan saldo gagal',
        'Kolom yang tersedia belum diisi, lengkapi data terlebih dahulu.'
      );
      return;
    }

    if (nominalTarikAngka > nasabahTarik.saldo) {
      tampilkanAlert(
        'error',
        'Penarikan saldo gagal',
        `Nominal penarikan untuk ${nasabahTarik.noKartu} melebihi sisa saldo yang tersedia.`
      );
      return;
    }

    setDaftarNasabah((prev) =>
      prev.map((item) =>
        item.id === nasabahTarik.id
          ? { ...item, saldo: item.saldo - nominalTarikAngka }
          : item
      )
    );

    const kartu = nasabahTarik.noKartu;
    setNasabahTarik(null);
    tampilkanAlert(
      'success',
      'Penarikan saldo berhasil',
      `Penarikan dana untuk nasabah ${kartu} telah dicatat dan sisa saldo diperbarui.`
    );
  };

  const handleBukaEdit = (nasabah) => {
    setNasabahEdit(nasabah);
    setEditNik(nasabah.nik);
    setEditNama(nasabah.nama);
    setEditRt(nasabah.rt);
    setEditHp(nasabah.hp || '0812-3456-7890');
  };

  const handleSimpanEdit = (e) => {
    e.preventDefault();
    if (!editNama.trim() || editNik.trim().length < 16) {
      tampilkanAlert(
        'error',
        'Gagal memperbarui data warga',
        `Pastikan Nama Lengkap dan NIK (16 digit) nasabah ${nasabahEdit.noKartu} sudah terisi dengan benar.`
      );
      return;
    }

    setDaftarNasabah((prev) =>
      prev.map((item) =>
        item.id === nasabahEdit.id
          ? {
              ...item,
              nik: editNik.trim(),
              nama: editNama.trim(),
              rt: editRt || item.rt,
              hp: editHp.trim(),
            }
          : item
      )
    );

    const kartu = nasabahEdit.noKartu;
    setNasabahEdit(null);
    tampilkanAlert(
      'success',
      'Data warga berhasil diperbarui',
      `Perubahan profil dan domisili nasabah (${kartu}) telah disimpan ke Buku Induk.`
    );
  };

  const handleKonfirmasiHapus = () => {
    if (!nasabahHapus) return;
    const { id, nama, noKartu } = nasabahHapus;
    const daftarBaru = daftarNasabah.filter((item) => item.id !== id);
    setDaftarNasabah(daftarBaru);

    const maxHalamanBaru = Math.max(
      1,
      Math.ceil(daftarBaru.length / ITEMS_PER_PAGE)
    );
    if (halamanAktif > maxHalamanBaru) {
      setHalamanAktif(maxHalamanBaru);
    }

    setNasabahHapus(null);
    tampilkanAlert(
      'success',
      'Data nasabah berhasil dihapus',
      `Nasabah ${nama} (${noKartu}) telah dihapus dari Buku Induk Nasabah.`
    );
  };

  const handleSimpanPdf = () => {
    setIsModalPdfOpen(false);
    tampilkanAlert(
      'success',
      'Buku tabungan berhasil diunduh',
      'Dokumen rekap tabungan nasabah Desa Kebraon berhasil disimpan dalam format PDF.'
    );
  };

  return (
    <AdminLayout>
      <div className="buku-induk-page">
        <section className="bi-hero-card">
          <div>
            <span className="bi-pill-badge">DATA INDUK WARGA</span>
            <h1 className="bi-main-title">BUKU INDUK NASABAH WARGA</h1>
            <p className="bi-main-desc">
              Daftar data registrasi warga, nomor kartu anggota nasabah, saldo
              aktif, dan rekapitulasi rekening tabungan sampah desa
            </p>
          </div>
          <div className="bi-sync-badge">
            <CheckCircle2 size={14} />
            <span>Sinkronisasi Otomatis</span>
          </div>
        </section>

        <section className="bi-summary-grid">
          <div className="bi-stat-card">
            <div className="bi-stat-top">
              <span className="bi-stat-label">TOTAL NASABAH TERDAFTAR</span>
              <Users size={16} className="bi-stat-icon" />
            </div>
            <div className="bi-stat-main">
              <strong>150</strong>
              <span>Warga</span>
            </div>
            <div className="bi-stat-divider" />
            <div className="bi-stat-foot">
              <span>Data dari RT 001-006</span>
              <span className="bi-mini-pill green">100% Terdata</span>
            </div>
          </div>

          <div className="bi-stat-card">
            <div className="bi-stat-top">
              <span className="bi-stat-label">TOTAL SALDO TERKUMPUL WARGA</span>
              <Wallet size={16} className="bi-stat-icon" />
            </div>
            <div className="bi-stat-main">
              <strong>Rp 20.450.000</strong>
            </div>
            <div className="bi-stat-divider" />
            <div className="bi-stat-foot">
              <span>Kas Cadangan</span>
              <span className="bi-mini-pill green">100% Terdata</span>
            </div>
          </div>

          <div className="bi-stat-card">
            <div className="bi-stat-top">
              <span className="bi-stat-label">RATA-RATA SETORAN SAMPAH</span>
              <Scale size={16} className="bi-stat-icon" />
            </div>
            <div className="bi-stat-main">
              <strong>15.8</strong>
              <span>Kg/Nasabah</span>
            </div>
            <div className="bi-stat-divider" />
            <div className="bi-stat-foot">
              <span>Interval November 2026</span>
              <span className="bi-mini-pill green">+2.4% MoM</span>
            </div>
          </div>
        </section>

        <section className="bi-toolbar-card">
          <div className="bi-search-wrap">
            <Search size={16} className="bi-search-icon" />
            <input
              type="text"
              placeholder="Cari Nama Nasabah atau NIK"
              value={kataKunci}
              onChange={(e) => {
                setKataKunci(e.target.value);
                setHalamanAktif(1);
              }}
            />
          </div>

          <div className="bi-toolbar-right">
            <select
              className="bi-rt-select"
              value={filterRt}
              onChange={(e) => {
                setFilterRt(e.target.value);
                setHalamanAktif(1);
              }}
            >
              <option value="Semua">Filter RT/RW: Semua</option>
              {DAFTAR_RT.map((rt) => (
                <option key={rt} value={rt}>
                  Wilayah: {rt} / RW 009
                </option>
              ))}
            </select>

            <button
              type="button"
              className="bi-btn-tambah"
              onClick={handleBukaTambah}
            >
              <UserPlus size={16} />
              <span>Tambah Warga Baru</span>
            </button>
          </div>
        </section>

        <section className="bi-table-card">
          <div className="bi-table-top">
            <div>
              <div className="bi-table-kicker">
                <span className="bi-green-dot" />
                <span>TABEL INDUK NASABAH</span>
              </div>
              <h2 className="bi-table-title">Data Nasabah Terdaftar Desa</h2>
            </div>

            <div className="bi-status-tabs">
              <button
                type="button"
                className={`bi-status-tab ${
                  filterStatus === 'Semua' ? 'active' : ''
                }`}
                onClick={() => {
                  setFilterStatus('Semua');
                  setHalamanAktif(1);
                }}
              >
                Semua: {jumlahSemua === 10 ? 150 : jumlahSemua}
              </button>
              <button
                type="button"
                className={`bi-status-tab ${
                  filterStatus === 'Aktif' ? 'active' : ''
                }`}
                onClick={() => {
                  setFilterStatus('Aktif');
                  setHalamanAktif(1);
                }}
              >
                Aktif: {jumlahAktif === 7 ? 100 : jumlahAktif}
              </button>
              <button
                type="button"
                className={`bi-status-tab ${
                  filterStatus === 'Non-Aktif' ? 'active' : ''
                }`}
                onClick={() => {
                  setFilterStatus('Non-Aktif');
                  setHalamanAktif(1);
                }}
              >
                Non-Aktif: {jumlahNonAktif === 3 ? 50 : jumlahNonAktif}
              </button>
            </div>
          </div>

          <div className="bi-table-scroll">
            <table className="bi-table">
              <thead>
                <tr>
                  <th>NO. KARTU</th>
                  <th>NAMA WARGA</th>
                  <th>ALAMAT (RT/RW)</th>
                  <th>TOTAL SALDO (RP)</th>
                  <th>STATUS</th>
                  <th>AKSI TRANSAKSI / PROFIL</th>
                </tr>
              </thead>
              <tbody>
                {dataTampil.map((item) => (
                  <tr key={item.id}>
                    <td className="td-bi-kartu">{item.noKartu}</td>
                    <td className="td-bi-nama">{item.nama}</td>
                    <td className="td-bi-alamat">
                      {item.rt} / {item.rw}
                    </td>
                    <td
                      className={`td-bi-saldo ${
                        item.saldo > 0 ? 'green' : 'muted'
                      }`}
                    >
                      {formatRupiah(item.saldo)}
                    </td>
                    <td>
                      <span
                        className={`bi-status-pill ${
                          item.status === 'Aktif' ? 'aktif' : 'nonaktif'
                        }`}
                      >
                        <i className="status-circle" />
                        {item.status}
                      </span>
                    </td>
                    <td>
                      <div className="bi-aksi-group">
                        <button
                          type="button"
                          className="bi-aksi-btn setor"
                          onClick={() => handleBukaSetor(item)}
                        >
                          <Plus size={12} /> Setor
                        </button>
                        <button
                          type="button"
                          className="bi-aksi-btn tarik"
                          onClick={() => handleBukaTarik(item)}
                        >
                          <ArrowUp size={12} /> Tarik
                        </button>
                        <button
                          type="button"
                          className="bi-aksi-edit"
                          onClick={() => handleBukaEdit(item)}
                        >
                          <Pencil size={12} /> Edit
                        </button>
                        <button
                          type="button"
                          className="bi-aksi-hapus"
                          onClick={() => setNasabahHapus(item)}
                        >
                          <Trash2 size={13} /> Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {Array.from({ length: jumlahBarisKosong }).map((_, idx) => (
                  <tr
                    key={`empty-${idx}`}
                    className="tr-empty-bi"
                    aria-hidden="true"
                  >
                    <td>&nbsp;</td>
                    <td>&nbsp;</td>
                    <td>&nbsp;</td>
                    <td>&nbsp;</td>
                    <td>
                      <span className="bi-status-pill empty-placeholder">
                        &nbsp;
                      </span>
                    </td>
                    <td>
                      <span className="bi-aksi-btn empty-placeholder">
                        &nbsp;
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bi-table-footer">
            <button
              type="button"
              className="bi-btn-pdf"
              onClick={() => setIsModalPdfOpen(true)}
            >
              <Download size={15} />
              <span>Unduh Rekap Nasabah (PDF)</span>
            </button>

            <div className="bi-pagination">
              {Array.from({ length: totalHalaman }, (_, i) => i + 1).map(
                (page) => (
                  <button
                    key={page}
                    type="button"
                    className={`bi-page-btn ${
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
                  className="bi-page-btn"
                  disabled={halamanAktif >= totalHalaman}
                  onClick={() =>
                    setHalamanAktif((prev) => Math.min(totalHalaman, prev + 1))
                  }
                >
                  <ChevronRight size={14} />
                </button>
              )}
            </div>
          </div>
        </section>

        {isModalTambahOpen && (
          <div
            className="bimodal-overlay"
            onClick={() => setIsModalTambahOpen(false)}
          >
            <div
              className="bimodal-box"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bimodal-top-row">
                <span className="bimodal-badge green">
                  <UserPlus size={12} /> REGISTRASI NASABAH
                </span>
                <button
                  type="button"
                  className="bimodal-close"
                  onClick={() => setIsModalTambahOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>
              <h3 className="bimodal-title">Tambah Warga Baru</h3>
              <p className="bimodal-sub">
                Lengkapi identitas warga untuk penerbitan nomor kartu tabungan
                sampah desa.
              </p>

              <form onSubmit={handleSimpanTambah} className="bimodal-form">
                <div className="bi-grid-2">
                  <div className="biform-group">
                    <label>NO. KARTU ANGGOTA</label>
                    <div className="bi-readonly-box">
                      <span>{nextNoKartu}</span>
                      <span className="auto-tag">OTOMATIS</span>
                    </div>
                  </div>
                  <div className="biform-group">
                    <label>NIK (16 DIGIT)</label>
                    <input
                      type="text"
                      maxLength={16}
                      placeholder="Contoh: 3578041505800001"
                      value={tambahNik}
                      onChange={(e) =>
                        setTambahNik(e.target.value.replace(/\D/g, ''))
                      }
                      className="bi-input"
                    />
                  </div>
                </div>

                <div className="biform-group">
                  <label>NAMA LENGKAP WARGA</label>
                  <input
                    type="text"
                    placeholder="Masukkan Nama Lengkap Sesuai KTP"
                    value={tambahNama}
                    onChange={(e) => setTambahNama(e.target.value)}
                    className="bi-input"
                  />
                </div>

                <div className="bi-grid-2">
                  <div className="biform-group">
                    <label>WILAYAH RT</label>
                    <select
                      value={tambahRt}
                      onChange={(e) => setTambahRt(e.target.value)}
                      className="bi-input"
                    >
                      <option value="">Pilih RT (001-006)</option>
                      {DAFTAR_RT.map((rt) => (
                        <option key={rt} value={rt}>
                          {rt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="biform-group">
                    <label>WILAYAH RW</label>
                    <div className="bi-readonly-box">
                      <span>{tambahRw}</span>
                    </div>
                  </div>
                </div>

                <div className="bi-grid-2">
                  <div className="biform-group">
                    <label>SALDO AWAL</label>
                    <div className="bi-rp-input">
                      <span>Rp</span>
                      <input
                        type="text"
                        placeholder="0"
                        value={
                          Number(tambahSaldoAwal) > 0
                            ? Number(tambahSaldoAwal).toLocaleString('id-ID')
                            : '0'
                        }
                        onFocus={() => {
                          if (tambahSaldoAwal === '0') setTambahSaldoAwal('');
                        }}
                        onBlur={() => {
                          if (!tambahSaldoAwal) setTambahSaldoAwal('0');
                        }}
                        onChange={handleSaldoAwalChange}
                      />
                    </div>
                  </div>
                  <div className="biform-group">
                    <label>STATUS KEANGGOTAAN</label>
                    <button
                      type="button"
                      className={`bi-status-toggle ${
                        tambahStatus === 'Aktif' ? 'aktif' : 'nonaktif'
                      }`}
                      onClick={() =>
                        setTambahStatus((prev) =>
                          prev === 'Aktif' ? 'Non-Aktif' : 'Aktif'
                        )
                      }
                    >
                      <span>• {tambahStatus}</span>
                      <CheckCircle2 size={15} />
                    </button>
                  </div>
                </div>

                <div className="bimodal-footer">
                  <button
                    type="button"
                    className="bibtn-batal"
                    onClick={() => setIsModalTambahOpen(false)}
                  >
                    Batal
                  </button>
                  <button type="submit" className="bibtn-primary">
                    <UserPlus size={14} /> Tambah Warga Baru
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {nasabahSetor && (
          <div
            className="bimodal-overlay"
            onClick={() => setNasabahSetor(null)}
          >
            <div
              className="bimodal-box"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bimodal-top-row">
                <span className="bimodal-badge green">PENIMBANGAN BARU</span>
                <button
                  type="button"
                  className="bimodal-close"
                  onClick={() => setNasabahSetor(null)}
                >
                  <X size={18} />
                </button>
              </div>
              <h3 className="bimodal-title">Catat Setoran Sampah</h3>
              <div className="bimodal-nasabah-chip">
                Nasabah: <strong>{nasabahSetor.nama}</strong> (
                {nasabahSetor.noKartu})
              </div>

              <form onSubmit={handleSimpanSetor} className="bimodal-form">
                <div className="biform-group">
                  <div className="bilabel-row">
                    <label>JENIS SAMPAH*</label>
                    <span>ID nasabah permanen</span>
                  </div>
                  <select
                    value={setorJenisId}
                    onChange={(e) => setSetorJenisId(e.target.value)}
                    className="bi-input"
                  >
                    <option value="">Pilih Jenis Sampah...</option>
                    {KATALOG_SETORAN.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.nama} ({formatRupiah(item.harga)}/kg)
                      </option>
                    ))}
                  </select>
                  <span className="bi-hint">
                    Harga satuan otomatis dihitung dari katalog aktif bank
                    sampah
                  </span>
                </div>

                <div className="biform-group">
                  <label>BERAT SAMPAH (KG)*</label>
                  <div className="bi-kg-input">
                    <input
                      type="text"
                      placeholder="0"
                      value={setorBerat}
                      onChange={(e) =>
                        setSetorBerat(e.target.value.replace(/[^0-9.,]/g, ''))
                      }
                    />
                    <span>KG</span>
                  </div>
                </div>

                <div className="bi-kalkulasi-box">
                  <div className="bi-kal-top">
                    <div>
                      <span className="kal-title">KALKULASI OTOMATIS</span>
                      <p className="kal-rumus">
                        {beratAngka || 0} x{' '}
                        {jenisDipilih
                          ? `${formatRupiah(jenisDipilih.harga)}/kg`
                          : 'Rp 0/kg'}
                      </p>
                    </div>
                    <div className="kal-right">
                      <span>Estimasi Total Setoran</span>
                      <strong>{formatRupiah(totalSetoranRupiah)}</strong>
                    </div>
                  </div>
                  <div className="kal-note">
                    Saldo akan langsung ditambahkan ke buku tabungan{' '}
                    {nasabahSetor.nama}
                  </div>
                </div>

                <div className="biform-group">
                  <div className="bilabel-row">
                    <label>CATATAN PETUGAS (OPSIONAL)</label>
                    <span>Opsional</span>
                  </div>
                  <input
                    type="text"
                    placeholder="Contoh: Kondisi sampah sudah dipilah"
                    value={setorCatatan}
                    onChange={(e) => setSetorCatatan(e.target.value)}
                    className="bi-input"
                  />
                </div>

                <div className="bimodal-footer">
                  <button
                    type="button"
                    className="bibtn-batal"
                    onClick={() => setNasabahSetor(null)}
                  >
                    Batal
                  </button>
                  <button type="submit" className="bibtn-primary">
                    ✓ Simpan Setoran
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {nasabahTarik && (
          <div
            className="bimodal-overlay"
            onClick={() => setNasabahTarik(null)}
          >
            <div
              className="bimodal-box"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bimodal-top-row">
                <span className="bimodal-badge yellow">PENARIKAN TUNAI</span>
                <button
                  type="button"
                  className="bimodal-close"
                  onClick={() => setNasabahTarik(null)}
                >
                  <X size={18} />
                </button>
              </div>
              <h3 className="bimodal-title">Penarikan Saldo Tunai</h3>
              <div className="bimodal-nasabah-chip">
                Nasabah: <strong>{nasabahTarik.nama}</strong> (
                {nasabahTarik.noKartu})
              </div>

              <div className="bi-saldo-banner">
                <div>
                  <span className="saldo-label">SALDO TERSEDIA SAAT INI</span>
                  <p className="saldo-sub">Buku Induk Tabungan</p>
                </div>
                <strong className="saldo-amount">
                  {formatRupiah(nasabahTarik.saldo)}
                </strong>
              </div>

              <form onSubmit={handleSimpanTarik} className="bimodal-form">
                <div className="biform-group">
                  <div className="bilabel-row">
                    <label>NOMINAL PENARIKAN*</label>
                    <span>Minimal Rp 1.000</span>
                  </div>
                  <div className="bi-rp-input large">
                    <span>Rp</span>
                    <input
                      type="text"
                      placeholder="0"
                      value={
                        nominalTarikAngka
                          ? nominalTarikAngka.toLocaleString('id-ID')
                          : ''
                      }
                      onChange={(e) =>
                        setTarikNominal(e.target.value.replace(/\D/g, ''))
                      }
                    />
                  </div>
                  <div className="bi-quick-amounts">
                    {[25000, 50000, 100000].map((nom) => (
                      <button
                        key={nom}
                        type="button"
                        onClick={() => setTarikNominal(String(nom))}
                      >
                        {formatRupiah(nom)}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="all-saldo"
                      onClick={() =>
                        setTarikNominal(String(nasabahTarik.saldo))
                      }
                    >
                      Semua Saldo
                    </button>
                  </div>
                </div>

                <div className="bi-sisa-box">
                  <span>Sisa Saldo Setelah Penarikan</span>
                  <strong>{formatRupiah(sisaSaldoTarik)}</strong>
                </div>

                <div className="biform-group">
                  <div className="bilabel-row">
                    <label>KETERANGAN / PENERIMA *</label>
                    <span>Petugas Kasir Balai</span>
                  </div>
                  <input
                    type="text"
                    placeholder="Penarikan tunai langsung di balai"
                    value={tarikKeterangan}
                    onChange={(e) => setTarikKeterangan(e.target.value)}
                    className="bi-input"
                  />
                </div>

                <p className="bi-verify-note">
                  Penarikan akan diverifikasi oleh Admin Petugas dan kwitansi kas
                  otomatis tercatat pada Buku Desa Kebraon.
                </p>

                <div className="bimodal-footer">
                  <button
                    type="button"
                    className="bibtn-batal"
                    onClick={() => setNasabahTarik(null)}
                  >
                    Batal
                  </button>
                  <button type="submit" className="bibtn-primary">
                    Konfirmasi Penarikan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {nasabahEdit && (
          <div
            className="bimodal-overlay"
            onClick={() => setNasabahEdit(null)}
          >
            <div
              className="bimodal-box"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bimodal-top-row">
                <span className="bimodal-badge green">
                  PENGEDITAN NASABAH
                </span>
                <button
                  type="button"
                  className="bimodal-close"
                  onClick={() => setNasabahEdit(null)}
                >
                  <X size={18} />
                </button>
              </div>
              <h3 className="bimodal-title">Edit Data Warga</h3>
              <p className="bimodal-sub">
                Perbarui Profil dan Data Domisili Nasabah.
              </p>

              <form onSubmit={handleSimpanEdit} className="bimodal-form">
                <div className="bi-grid-2">
                  <div className="biform-group">
                    <label>NO. KARTU ANGGOTA</label>
                    <div className="bi-readonly-box">
                      <span>{nasabahEdit.noKartu}</span>
                      <span className="auto-tag">PERMANEN</span>
                    </div>
                  </div>
                  <div className="biform-group">
                    <label>NIK (16 DIGIT)</label>
                    <input
                      type="text"
                      maxLength={16}
                      value={editNik}
                      onChange={(e) =>
                        setEditNik(e.target.value.replace(/\D/g, ''))
                      }
                      className="bi-input"
                    />
                  </div>
                </div>

                <div className="biform-group">
                  <label>NAMA LENGKAP WARGA</label>
                  <input
                    type="text"
                    value={editNama}
                    onChange={(e) => setEditNama(e.target.value)}
                    className="bi-input"
                  />
                </div>

                <div className="bi-grid-2">
                  <div className="biform-group">
                    <label>WILAYAH RT</label>
                    <select
                      value={editRt}
                      onChange={(e) => setEditRt(e.target.value)}
                      className="bi-input"
                    >
                      {DAFTAR_RT.map((rt) => (
                        <option key={rt} value={rt}>
                          {rt}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="biform-group">
                    <label>WILAYAH RW</label>
                    <div className="bi-readonly-box">
                      <span>{nasabahEdit.rw}</span>
                      <span className="auto-tag">PERMANEN</span>
                    </div>
                  </div>
                </div>

                <div className="biform-group">
                  <label>NOMOR WHATSAPP / HP</label>
                  <input
                    type="text"
                    value={editHp}
                    onChange={(e) => setEditHp(e.target.value)}
                    className="bi-input"
                  />
                </div>

                <div className="bimodal-footer">
                  <button
                    type="button"
                    className="bibtn-batal"
                    onClick={() => setNasabahEdit(null)}
                  >
                    Batal
                  </button>
                  <button type="submit" className="bibtn-primary">
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {nasabahHapus && (
          <div
            className="bimodal-overlay"
            onClick={() => setNasabahHapus(null)}
          >
            <div
              className="bimodal-box"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bimodal-top-row">
                <span className="bimodal-badge red">
                  <Trash2 size={12} /> KONFIRMASI HAPUS
                </span>
                <button
                  type="button"
                  className="bimodal-close"
                  onClick={() => setNasabahHapus(null)}
                >
                  <X size={18} />
                </button>
              </div>
              <h3 className="bimodal-title">Hapus Data Nasabah?</h3>
              <p className="bimodal-sub">
                Anda yakin ingin menghapus data nasabah{' '}
                <strong>{nasabahHapus.nama}</strong> ({nasabahHapus.noKartu})
                dari Buku Induk? Tindakan ini tidak dapat dibatalkan.
              </p>

              <div className="bimodal-footer">
                <button
                  type="button"
                  className="bibtn-batal"
                  onClick={() => setNasabahHapus(null)}
                >
                  Batal
                </button>
                <button
                  type="button"
                  className="bibtn-danger"
                  onClick={handleKonfirmasiHapus}
                >
                  <Trash2 size={14} /> Ya, Hapus Data
                </button>
              </div>
            </div>
          </div>
        )}

        {isModalPdfOpen && (
          <div
            className="bimodal-overlay"
            onClick={() => setIsModalPdfOpen(false)}
          >
            <div
              className="bimodal-box pdf"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bimodal-top-row">
                <div>
                  <h3 className="bimodal-title">
                    Pratinjau Buku Tabungan Nasabah
                  </h3>
                  <p className="bimodal-sub">
                    Lembar rekapitulasi riwayat mutasi tabungan nasabah
                  </p>
                </div>
                <button
                  type="button"
                  className="bimodal-close"
                  onClick={() => setIsModalPdfOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <div className="bi-pdf-sheet">
                <div className="pdf-sheet-head">
                  <h4>
                    BANK SAMPAH DESA KEBRAON
                    <br />
                    (REKAP TABUNGAN)
                  </h4>
                  <span className="pdf-doc-badge">Dokumen Rekap Resmi</span>
                </div>

                <div className="pdf-meta-row">
                  <span>
                    No. Kartu: <strong>BS-0821-4500</strong>
                  </span>
                  <span>
                    Nama: <strong>Bpk. Jungkook</strong>
                  </span>
                  <span>
                    Wilayah: <strong>RT 002</strong>
                  </span>
                </div>

                <table className="pdf-mini-table">
                  <thead>
                    <tr>
                      <th>Tanggal</th>
                      <th>Jenis Transaksi</th>
                      <th>Nominal</th>
                      <th>SALDO (RP)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>12 Nov 2026</td>
                      <td>Setor Botol PET (3.5 kg)</td>
                      <td className="plus">+Rp 12.250</td>
                      <td>Rp 12.250</td>
                    </tr>
                    <tr>
                      <td>20 Nov 2026</td>
                      <td>Kertas HVS Bekas (9.0 kg)</td>
                      <td className="plus">+Rp 16.000</td>
                      <td>Rp 28.250</td>
                    </tr>
                    <tr>
                      <td>27 Nov 2026</td>
                      <td className="minus">Tarik Tunai Mandiri</td>
                      <td className="minus">-Rp 10.000</td>
                      <td>Rp 18.250</td>
                    </tr>
                  </tbody>
                </table>

                <div className="pdf-total-bar">
                  <span>TOTAL SALDO AKTIF:</span>
                  <strong>Rp 18.250</strong>
                </div>
              </div>

              <div className="bimodal-footer">
                <button
                  type="button"
                  className="bibtn-batal"
                  onClick={() => setIsModalPdfOpen(false)}
                >
                  Batal
                </button>
                <button
                  type="button"
                  className="bibtn-primary"
                  onClick={handleSimpanPdf}
                >
                  <Download size={14} /> Simpan sebagai PDF
                </button>
              </div>
            </div>
          </div>
        )}

        {alertBox && (
          <div className={`bialert-card ${alertBox.tipe}`}>
            <div className={`bialert-icon ${alertBox.tipe}`}>
              {alertBox.tipe === 'success' ? (
                <CheckCircle2 size={20} />
              ) : (
                <AlertCircle size={20} />
              )}
            </div>
            <div>
              <p className="bialert-title">{alertBox.judul}</p>
              <p className="bialert-desc">{alertBox.pesan}</p>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default BukuIndukNasabah;
import React, { useState, useMemo } from 'react';
import {
  Plus,
  Archive,
  ArrowUpRight,
  CheckCircle2,
  X,
  Camera,
} from 'lucide-react';
import AdminLayout from '../components/AdminLayout';

import botolPet from '../assets/botol-pet.png';
import botolKaca from '../assets/botol-kaca.png';
import kertasHvs from '../assets/kertas-hvs.png';
import kalengAluminium from '../assets/kaleng-aluminium.png';
import kardusCokelat from '../assets/kardus-cokelat.png';
import besiTua from '../assets/besi-tua.png';
import tutupHdpe from '../assets/tutup-hdpe.png';
import gelasPp from '../assets/gelas-pp.png';

import './KatalogHarga.css';

const DATA_AWAL_KATALOG = [
  {
    id: 1,
    nama: 'Botol Plastik PET Bersih',
    kategori: 'Plastik',
    harga: 3500,
    syarat: 'Kering, tanpa label & tutup',
    gambar: botolPet,
    tampilWarga: true,
  },
  {
    id: 2,
    nama: 'Botol Kaca Bening Utuh',
    kategori: 'Kaca',
    harga: 1000,
    syarat: 'Utuh tidak pecah, bersih',
    gambar: botolKaca,
    tampilWarga: true,
  },
  {
    id: 3,
    nama: 'Kertas HVS Bekas / Koran',
    kategori: 'Kertas',
    harga: 1800,
    syarat: 'Kering, tidak basah/berminyak',
    gambar: kertasHvs,
    tampilWarga: true,
  },
  {
    id: 4,
    nama: 'Kaleng Minuman Aluminium',
    kategori: 'Logam',
    harga: 14000,
    syarat: 'Bersih dari sisa cairan, gepeng',
    gambar: kalengAluminium,
    tampilWarga: true,
  },
  {
    id: 5,
    nama: 'Kardus Box Cokelat Kering',
    kategori: 'Kertas',
    harga: 2200,
    syarat: 'Dilipat rapi, bebas lakban tebal',
    gambar: kardusCokelat,
    tampilWarga: true,
  },
  {
    id: 6,
    nama: 'Besi Tua / Seng Campur',
    kategori: 'Logam',
    harga: 4500,
    syarat: 'Bebas material non-logam',
    gambar: besiTua,
    tampilWarga: true,
  },
  {
    id: 7,
    nama: 'Plastik Tutup Botol HDPE',
    kategori: 'Plastik',
    harga: 3800,
    syarat: 'Terpisah dari badan botol',
    gambar: tutupHdpe,
    tampilWarga: true,
  },
  {
    id: 8,
    nama: 'Gelas Plastik PP Bening',
    kategori: 'Plastik',
    harga: 4000,
    syarat: 'Bersih tanpa sedotan & lid',
    gambar: gelasPp,
    tampilWarga: true,
  },
];

const KATEGORI_LIST = ['Semua', 'Plastik', 'Kertas', 'Logam', 'Kaca'];
const MIN_ROWS = 8;

const formatRupiah = (angka) => {
  return 'Rp ' + Number(angka).toLocaleString('id-ID');
};

const KatalogHarga = () => {
  const [daftarSampah, setDaftarSampah] = useState(DATA_AWAL_KATALOG);
  const [kategoriAktif, setKategoriAktif] = useState('Semua');

  const [itemEdit, setItemEdit] = useState(null);
  const [formEditHarga, setFormEditHarga] = useState('');
  const [formEditSyarat, setFormEditSyarat] = useState('');
  const [formEditTampil, setFormEditTampil] = useState(true);

  const [itemHapus, setItemHapus] = useState(null);

  const [isModalTambahOpen, setIsModalTambahOpen] = useState(false);
  const [formTambahNama, setFormTambahNama] = useState('');
  const [formTambahKategori, setFormTambahKategori] = useState('');
  const [formTambahHarga, setFormTambahHarga] = useState('');
  const [formTambahSyarat, setFormTambahSyarat] = useState('');
  const [formTambahTampil, setFormTambahTampil] = useState(true);
  const [namaFileFoto, setNamaFileFoto] = useState('');
  const [previewFotoBaru, setPreviewFotoBaru] = useState('');

  const [notifikasi, setNotifikasi] = useState(null);

  const tampilkanNotif = (judul, pesan) => {
    setNotifikasi({ judul, pesan });
    setTimeout(() => {
      setNotifikasi(null);
    }, 4500);
  };

  const itemTertinggi = useMemo(() => {
    if (daftarSampah.length === 0) return { nama: '-', harga: 0 };
    return daftarSampah.reduce((max, item) =>
      item.harga > max.harga ? item : max
    );
  }, [daftarSampah]);

  const dataTerfilter =
    kategoriAktif === 'Semua'
      ? daftarSampah
      : daftarSampah.filter((item) => item.kategori === kategoriAktif);

  const jumlahBarisKosong = Math.max(0, MIN_ROWS - dataTerfilter.length);

  const handleBukaEdit = (item) => {
    setItemEdit(item);
    setFormEditHarga(String(item.harga));
    setFormEditSyarat(item.syarat);
    setFormEditTampil(item.tampilWarga);
  };

  const handleSimpanEdit = (e) => {
    e.preventDefault();
    const angkaBersih = Number(String(formEditHarga).replace(/\D/g, ''));
    if (!angkaBersih || angkaBersih <= 0) return;

    const updatedList = daftarSampah.map((item) =>
      item.id === itemEdit.id
        ? {
            ...item,
            harga: angkaBersih,
            syarat: formEditSyarat.trim() || item.syarat,
            tampilWarga: formEditTampil,
          }
        : item
    );

    setDaftarSampah(updatedList);
    tampilkanNotif(
      'Harga Katalog Berhasil Diperbarui',
      `Harga beli item ${itemEdit.nama} diperbarui menjadi ${formatRupiah(
        angkaBersih
      )} / kg di katalog warga.`
    );
    setItemEdit(null);
  };

  const handleKonfirmasiHapusItem = () => {
    if (!itemHapus) return;
    const { id, nama } = itemHapus;
    setDaftarSampah((prev) => prev.filter((item) => item.id !== id));
    setItemHapus(null);
    tampilkanNotif(
      'Item Katalog Berhasil Dihapus',
      `Jenis sampah ${nama} telah dihapus dari katalog harga.`
    );
  };

  const handleBukaTambah = () => {
    setFormTambahNama('');
    setFormTambahKategori('');
    setFormTambahHarga('');
    setFormTambahSyarat('');
    setFormTambahTampil(true);
    setNamaFileFoto('');
    setPreviewFotoBaru('');
    setIsModalTambahOpen(true);
  };

  const handlePilihFoto = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setNamaFileFoto('');
      setPreviewFotoBaru('');
      return;
    }
    setNamaFileFoto(file.name);
    setPreviewFotoBaru(URL.createObjectURL(file));
  };

  const handleSimpanTambah = (e) => {
    e.preventDefault();
    const angkaBersih = Number(String(formTambahHarga).replace(/\D/g, ''));
    if (
      !formTambahNama.trim() ||
      !formTambahKategori.trim() ||
      !angkaBersih
    ) {
      return;
    }

    const kategoriRapi =
      formTambahKategori.trim().charAt(0).toUpperCase() +
      formTambahKategori.trim().slice(1).toLowerCase();

    const itemBaru = {
      id: Date.now(),
      nama: formTambahNama.trim(),
      kategori: ['Plastik', 'Kertas', 'Logam', 'Kaca'].includes(kategoriRapi)
        ? kategoriRapi
        : 'Plastik',
      harga: angkaBersih,
      syarat: formTambahSyarat.trim() || 'Bersih, kering, dan sudah dipilah',
      gambar: previewFotoBaru || botolPet,
      tampilWarga: formTambahTampil,
    };

    setDaftarSampah((prev) => [...prev, itemBaru]);
    setIsModalTambahOpen(false);
    tampilkanNotif(
      'Item Sampah Berhasil Ditambahkan',
      `${itemBaru.nama} (${formatRupiah(
        itemBaru.harga
      )} / kg) telah ditambahkan ke katalog.`
    );
  };

  const isEditValid =
    Number(String(formEditHarga).replace(/\D/g, '')) > 0 &&
    formEditSyarat.trim().length > 0;

  const isTambahValid =
    formTambahNama.trim().length > 0 &&
    formTambahKategori.trim().length > 0 &&
    Number(String(formTambahHarga).replace(/\D/g, '')) > 0 &&
    formTambahSyarat.trim().length > 0;

  return (
    <AdminLayout>
      <div className="katalog-admin-page">
        <div className="katalog-admin-header">
          <div>
            <h1 className="katalog-admin-title">
              Manajemen Katalog Harga Sampah
            </h1>
            <p className="katalog-admin-subtitle">
              Kelola daftar patokan harga beli per kilogram sampah terpilah
              kering dan bersih yang tampil di beranda warga
            </p>
          </div>

          <button
            type="button"
            className="btn-tambah-item"
            onClick={handleBukaTambah}
          >
            <Plus size={16} />
            <span>Tambah Item Sampah</span>
          </button>
        </div>

        <section className="katalog-summary-grid">
          <div className="katalog-stat-card">
            <div className="kstat-top">
              <span className="kstat-label">TOTAL ITEM KATALOG</span>
              <span className="kstat-icon neutral">
                <Archive size={16} />
              </span>
            </div>
            <p className="kstat-big">
              {daftarSampah.length} Jenis Sampah
              <br />
              Aktif
            </p>
          </div>

          <div className="katalog-stat-card">
            <div className="kstat-top">
              <span className="kstat-label">HARGA TERTINGGI</span>
              <span className="kstat-icon neutral">
                <ArrowUpRight size={17} />
              </span>
            </div>
            <p className="kstat-big">{formatRupiah(itemTertinggi.harga)} / kg</p>
            <span className="kstat-sub">{itemTertinggi.nama}</span>
          </div>

          <div className="katalog-stat-card">
            <div className="kstat-top">
              <span className="kstat-label">STATUS PEMBARUAN</span>
              <span className="kstat-icon dark">
                <CheckCircle2 size={16} />
              </span>
            </div>
            <p className="kstat-status">Minggu Ini (Terpublikasi)</p>
          </div>
        </section>

        <div className="katalog-filter-row">
          {KATEGORI_LIST.map((kat) => (
            <button
              key={kat}
              type="button"
              className={`katalog-pill-btn ${
                kategoriAktif === kat ? 'active' : ''
              }`}
              onClick={() => setKategoriAktif(kat)}
            >
              {kat}
            </button>
          ))}
        </div>

        <section className="katalog-table-card">
          <div className="katalog-table-scroll">
            <table className="katalog-table">
              <thead>
                <tr>
                  <th>JENIS SAMPAH</th>
                  <th>KATEGORI</th>
                  <th>ESTIMASI HARGA / KG</th>
                  <th>DETAIL PERSYARATAN</th>
                  <th>AKSI</th>
                </tr>
              </thead>
              <tbody>
                {dataTerfilter.map((item) => (
                  <tr key={item.id}>
                    <td className="td-nama-sampah">
                      <div className="sampah-item-cell">
                        <img
                          src={item.gambar}
                          alt={item.nama}
                          className="sampah-thumb"
                        />
                        <span>{item.nama}</span>
                      </div>
                    </td>
                    <td>
                      <span
                        className={`badge-kat ${item.kategori.toLowerCase()}`}
                      >
                        {item.kategori}
                      </span>
                    </td>
                    <td className="td-harga-sampah">
                      {formatRupiah(item.harga)} / kg
                    </td>
                    <td className="td-syarat-sampah">{item.syarat}</td>
                    <td>
                      <div className="katalog-aksi-group">
                        <button
                          type="button"
                          className="btn-edit-harga"
                          onClick={() => handleBukaEdit(item)}
                        >
                          Edit Harga
                        </button>
                        <button
                          type="button"
                          className="btn-hapus-katalog"
                          onClick={() => setItemHapus(item)}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {Array.from({ length: jumlahBarisKosong }).map((_, idx) => (
                  <tr
                    key={`empty-${idx}`}
                    className="tr-empty-katalog"
                    aria-hidden="true"
                  >
                    <td>&nbsp;</td>
                    <td>
                      <span className="badge-kat empty-placeholder">
                        &nbsp;
                      </span>
                    </td>
                    <td>&nbsp;</td>
                    <td>&nbsp;</td>
                    <td>
                      <span className="btn-edit-harga empty-placeholder">
                        &nbsp;
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {itemEdit && (
          <div className="kmodal-overlay" onClick={() => setItemEdit(null)}>
            <div className="kmodal-box" onClick={(e) => e.stopPropagation()}>
              <div className="kmodal-header">
                <h3>Edit Harga &amp; Persyaratan Sampah</h3>
                <button
                  type="button"
                  className="kmodal-close"
                  onClick={() => setItemEdit(null)}
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSimpanEdit} className="kmodal-body">
                <div className="kmodal-item-preview">
                  <div className="sampah-item-cell">
                    <img
                      src={itemEdit.gambar}
                      alt={itemEdit.nama}
                      className="sampah-thumb"
                    />
                    <div>
                      <p className="preview-name">{itemEdit.nama}</p>
                      <span
                        className={`badge-kat ${itemEdit.kategori.toLowerCase()}`}
                      >
                        Kategori: {itemEdit.kategori}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="kform-group">
                  <label>Kategori Sampah</label>
                  <input
                    type="text"
                    value={itemEdit.kategori}
                    disabled
                    className="kinput disabled"
                  />
                </div>

                <div className="kform-group">
                  <label>Estimasi Harga Beli Baru (Rp / kg)</label>
                  <input
                    type="text"
                    value={
                      formEditHarga
                        ? `Rp ${Number(
                            String(formEditHarga).replace(/\D/g, '')
                          ).toLocaleString('id-ID')}`
                        : ''
                    }
                    placeholder={`Masukkan harga terbaru (Sebelumnya: ${formatRupiah(
                      itemEdit.harga
                    )} / kg)`}
                    onChange={(e) =>
                      setFormEditHarga(e.target.value.replace(/\D/g, ''))
                    }
                    className="kinput"
                  />
                  <span className="kform-hint">
                    Harga sebelumnya: {formatRupiah(itemEdit.harga)} / kg
                  </span>
                </div>

                <div className="kform-group">
                  <label>Detail Persyaratan Sampah</label>
                  <textarea
                    rows={3}
                    value={formEditSyarat}
                    placeholder="Masukkan detail persyaratan kondisi sampah terbaru (contoh: Bersih, kering, dan sudah dipilah)..."
                    onChange={(e) => setFormEditSyarat(e.target.value)}
                    className="ktextarea"
                  />
                </div>

                <label className="ktoggle-row">
                  <input
                    type="checkbox"
                    checked={formEditTampil}
                    onChange={(e) => setFormEditTampil(e.target.checked)}
                  />
                  <span>Tampilkan di Katalog Warga</span>
                </label>

                <div className="kmodal-footer">
                  <button
                    type="button"
                    className="kbtn-batal"
                    onClick={() => setItemEdit(null)}
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="kbtn-simpan"
                    disabled={!isEditValid}
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {itemHapus && (
          <div className="kmodal-overlay" onClick={() => setItemHapus(null)}>
            <div className="kmodal-box" onClick={(e) => e.stopPropagation()}>
              <div className="kmodal-header">
                <h3>Hapus Item Katalog</h3>
                <button
                  type="button"
                  className="kmodal-close"
                  onClick={() => setItemHapus(null)}
                >
                  <X size={18} />
                </button>
              </div>
              <div className="kmodal-body">
                <p style={{ fontSize: '12.5px', color: '#475569', lineHeight: 1.5 }}>
                  Apakah Anda yakin ingin menghapus{' '}
                  <strong style={{ color: '#111827' }}>{itemHapus.nama}</strong>{' '}
                  dari daftar katalog harga sampah?
                </p>
                <div className="kmodal-footer">
                  <button
                    type="button"
                    className="kbtn-batal"
                    onClick={() => setItemHapus(null)}
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    className="kbtn-hapus-confirm"
                    onClick={handleKonfirmasiHapusItem}
                  >
                    Ya, Hapus Item
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {isModalTambahOpen && (
          <div
            className="kmodal-overlay"
            onClick={() => setIsModalTambahOpen(false)}
          >
            <div className="kmodal-box" onClick={(e) => e.stopPropagation()}>
              <div className="kmodal-header">
                <h3>Tambah Item Sampah Baru</h3>
                <button
                  type="button"
                  className="kmodal-close"
                  onClick={() => setIsModalTambahOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSimpanTambah} className="kmodal-body">
                <label className="kupload-box">
                  <input
                    type="file"
                    accept="image/png, image/jpeg"
                    hidden
                    onChange={handlePilihFoto}
                  />
                  <Camera size={22} className="kupload-icon" />
                  <p className="kupload-title">
                    {namaFileFoto || 'Unggah Foto Jenis Sampah'}
                  </p>
                  <span className="kupload-sub">
                    Format JPG, PNG (Maks. 2 MB)
                  </span>
                </label>

                <div className="kform-group">
                  <label>Nama Jenis Sampah</label>
                  <input
                    type="text"
                    placeholder="Contoh: Botol Kaca Sirup / Kardus Tebal"
                    value={formTambahNama}
                    onChange={(e) => setFormTambahNama(e.target.value)}
                    className="kinput"
                  />
                </div>

                <div className="kform-group">
                  <label>Kategori Sampah</label>
                  <input
                    type="text"
                    placeholder="Contoh: Plastik / Kertas / Logam / Kaca"
                    value={formTambahKategori}
                    onChange={(e) => setFormTambahKategori(e.target.value)}
                    className="kinput"
                  />
                </div>

                <div className="kform-group">
                  <label>Estimasi Harga Beli (Rp / kg)</label>
                  <input
                    type="text"
                    placeholder="0"
                    value={formTambahHarga}
                    onChange={(e) =>
                      setFormTambahHarga(e.target.value.replace(/\D/g, ''))
                    }
                    className="kinput"
                  />
                </div>

                <div className="kform-group">
                  <label>Detail Persyaratan Sampah</label>
                  <textarea
                    rows={3}
                    placeholder="Tuliskan syarat kondisi sampah (misal: Kering, bersih, tanpa label)..."
                    value={formTambahSyarat}
                    onChange={(e) => setFormTambahSyarat(e.target.value)}
                    className="ktextarea"
                  />
                </div>

                <label className="ktoggle-row">
                  <input
                    type="checkbox"
                    checked={formTambahTampil}
                    onChange={(e) => setFormTambahTampil(e.target.checked)}
                  />
                  <span>Tampilkan di Katalog Warga</span>
                </label>

                <div className="kmodal-footer">
                  <button
                    type="button"
                    className="kbtn-batal"
                    onClick={() => setIsModalTambahOpen(false)}
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="kbtn-simpan"
                    disabled={!isTambahValid}
                  >
                    Simpan Item
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {notifikasi && (
          <div className="ktoast-banner">
            <div className="ktoast-icon">
              <CheckCircle2 size={18} />
            </div>
            <div className="ktoast-content">
              <p className="ktoast-title">{notifikasi.judul}</p>
              <p className="ktoast-desc">{notifikasi.pesan}</p>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default KatalogHarga;
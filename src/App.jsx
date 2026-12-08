import { useState } from 'react';

const PROJECTS = [
  {
    id: 1,
    title: 'Renovasi Rumah Minimalis 2 Lantai',
    category: 'Hunian',
    area: '110 m²',
    duration: '6 Minggu',
    summary: 'Penataan ulang ruang keluarga open-space, pencahayaan hangat, dan fasad modern tropis.',
  },
  {
    id: 2,
    title: 'Interior Kantor & Ruang Meeting Startup',
    category: 'Kantor',
    area: '85 m²',
    duration: '4 Minggu',
    summary: 'Partisi kaca akustik, meja kerja modular ergonomis, dan area kolaborasi tim.',
  },
  {
    id: 3,
    title: 'Fit-Out Kafe & Retail Komersial',
    category: 'Komersial',
    area: '65 m²',
    duration: '3 Minggu',
    summary: 'Bar counter custom HPL, rak display produk, serta instalasi kelistrikan & tata lampu.',
  },
  {
    id: 4,
    title: 'Kitchen Set & Pantry Apartemen',
    category: 'Hunian',
    area: '18 m²',
    duration: '2 Minggu',
    summary: 'Kabinet anti-lembap finishing matte dengan top table granit dan penyimpanan tersembunyi.',
  },
];

const PACKAGES = [
  {
    id: 'basic',
    name: 'Paket Desain & Layout 3D',
    ratePerSqm: 250000,
    desc: 'Cocok untuk perencanaan matang sebelum konstruksi dimulai.',
    features: ['Survei & pengukuran lokasi', 'Denah layout 2D & Render 3D realistis', 'Rencana Anggaran Biaya (RAB) detail'],
  },
  {
    id: 'standard',
    name: 'Paket Renovasi & Interior Standar',
    ratePerSqm: 3200000,
    desc: 'Pengerjaan lengkap material standar berkualitas dan garansi struktur.',
    features: ['Semua fitur Paket Desain 3D', 'Pekerjaan sipil, plafon, cat & lantai', 'Garansi pemeliharaan 6 bulan'],
  },
  {
    id: 'premium',
    name: 'Paket Custom Full Furnished',
    ratePerSqm: 4800000,
    desc: 'Terima beres lengkap dengan furnitur custom dan pencahayaan arsitektural.',
    features: ['Semua fitur Paket Standar', 'Custom furnitur HPL / Duco pilihan', 'Pendampingan penuh hingga serah terima'],
  },
];

export default function App() {
  const [activeFilter, setActiveFilter] = useState('Semua');
  const [selectedPkgId, setSelectedPkgId] = useState('standard');
  const [areaSize, setAreaSize] = useState(36);
  const [clientName, setClientName] = useState('');
  const [projectLocation, setProjectLocation] = useState('');

  const filteredProjects =
    activeFilter === 'Semua'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeFilter);

  const selectedPackage = PACKAGES.find((p) => p.id === selectedPkgId) || PACKAGES[1];
  const estimatedCost = areaSize * selectedPackage.ratePerSqm;

  const formatRupiah = (num) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(num);

  const handleConsultSubmit = (e) => {
    e.preventDefault();
    const text = `Halo RenovaStudio, saya ${clientName || 'Calon Klien'} (${
      projectLocation || 'Lokasi belum diisi'
    }).\nSaya tertarik konsultasi:\n• Paket: ${selectedPackage.name}\n• Estimasi Luas: ${areaSize} m²\n• Perkiraan Budget: ${formatRupiah(
      estimatedCost
    )}\nMohon info jadwal surveinya.`;
    window.open(`https://wa.me/6281200000000?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-teal-600 selection:text-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900">
            <span className="inline-block h-3 w-3 rounded-sm bg-teal-600" />
            <span>
              Renova<span className="text-teal-600">Studio</span>
            </span>
          </a>
          <nav className="hidden gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#layanan" className="hover:text-teal-600">Layanan</a>
            <a href="#portofolio" className="hover:text-teal-600">Hasil Kerja</a>
            <a href="#kalkulator" className="hover:text-teal-600">Simulasi Biaya</a>
          </nav>
          <a
            href="#kalkulator"
            className="rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-teal-700 sm:text-sm"
          >
            Hitung Estimasi
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center md:py-24">
          <div className="space-y-6">
            <span className="inline-block rounded-full bg-teal-50 px-3.5 py-1 text-xs font-semibold text-teal-700">
              Arsitektur, Interior & Kontraktor Bangunan
            </span>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Wujudkan Ruang Nyaman dengan{' '}
              <span className="text-teal-600">Anggaran Terukur.</span>
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-slate-600">
              Mulai dari desain 3D, renovasi hunian, hingga pengerjaan interior kantor dan tempat usaha dengan RAB transparan serta timeline kerja yang jelas.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#kalkulator"
                className="rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700"
              >
                Simulasi Biaya Sekarang
              </a>
              <a
                href="#portofolio"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-teal-600 hover:text-teal-700"
              >
                Lihat Proyek Selesai
              </a>
            </div>
          </div>

          {/* Highlight Metrics Card */}
          <div className="rounded-3xl border border-slate-200 bg-slate-900 p-8 text-white shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
              Standar Pengerjaan Kami
            </p>
            <h2 className="mt-2 text-2xl font-bold">
              Transparan Sejak Tahap Survei Pertama
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-slate-800/80 p-4">
                <p className="text-2xl font-extrabold text-teal-400">80+</p>
                <p className="mt-1 text-xs text-slate-300">Proyek Hunian & Komersial</p>
              </div>
              <div className="rounded-2xl bg-slate-800/80 p-4">
                <p className="text-2xl font-extrabold text-teal-400">6 Bln</p>
                <p className="mt-1 text-xs text-slate-300">Garansi Pemeliharaan</p>
              </div>
              <div className="rounded-2xl bg-slate-800/80 p-4">
                <p className="text-2xl font-extrabold text-teal-400">RAB</p>
                <p className="mt-1 text-xs text-slate-300">Rincian Material Terbuka</p>
              </div>
              <div className="rounded-2xl bg-slate-800/80 p-4">
                <p className="text-2xl font-extrabold text-teal-400">Weekly</p>
                <p className="mt-1 text-xs text-slate-300">Laporan Progres Lapangan</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Paket Layanan */}
      <section id="layanan" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-600">Pilihan Layanan</p>
          <h2 className="mt-1 text-3xl font-bold text-slate-900">Paket Desain & Konstruksi</h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-teal-500"
            >
              <div>
                <h3 className="text-lg font-bold text-slate-900">{pkg.name}</h3>
                <p className="mt-2 text-2xl font-extrabold text-teal-600">
                  {formatRupiah(pkg.ratePerSqm)}
                  <span className="text-xs font-normal text-slate-500"> / m²</span>
                </p>
                <p className="mt-3 text-sm text-slate-600">{pkg.desc}</p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {pkg.features.map((feat) => (
                    <li key={feat}>✓ {feat}</li>
                  ))}
                </ul>
              </div>
              <a
                href="#kalkulator"
                onClick={() => setSelectedPkgId(pkg.id)}
                className="mt-6 block rounded-xl border border-teal-600 py-2.5 text-center text-xs font-semibold text-teal-700 transition hover:bg-teal-600 hover:text-white"
              >
                Hitung dengan Paket Ini
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Portofolio Proyek */}
      <section id="portofolio" className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-600">Portofolio</p>
              <h2 className="mt-1 text-3xl font-bold text-slate-900">Studi Kasus Pengerjaan</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Semua', 'Hunian', 'Kantor', 'Komersial'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    activeFilter === cat
                      ? 'bg-teal-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {filteredProjects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-teal-500"
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="rounded-md bg-teal-100 px-2.5 py-1 text-teal-800">
                    {proj.category}
                  </span>
                  <span className="text-slate-500">
                    Luas {proj.area} • Durasi {proj.duration}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{proj.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{proj.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kalkulator Estimasi Biaya Interaktif */}
      <section id="kalkulator" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 md:grid-cols-2">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-teal-600">
                Kalkulator Interaktif
              </p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 sm:text-3xl">
                Estimasi Biaya Renovasi
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Geser luas area dan pilih paket pengerjaan untuk melihat perkiraan anggaran awal secara instan.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                1. Pilih Paket Layanan
              </label>
              <select
                value={selectedPkgId}
                onChange={(e) => setSelectedPkgId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-900 outline-none focus:border-teal-600"
              >
                {PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} ({formatRupiah(pkg.ratePerSqm)}/m²)
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-xs font-semibold">
                <span className="text-slate-700">2. Perkiraan Luas Area</span>
                <span className="text-teal-700">{areaSize} m²</span>
              </div>
              <input
                type="range"
                min="10"
                max="250"
                value={areaSize}
                onChange={(e) => setAreaSize(Number(e.target.value))}
                className="w-full accent-teal-600"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                <span>10 m² (Ruang Kecil)</span>
                <span>120 m² (Rumah)</span>
                <span>250 m² (Komersial)</span>
              </div>
            </div>

            <div className="rounded-2xl bg-teal-50 p-5">
              <p className="text-xs font-medium text-teal-800">Perkiraan Total Anggaran:</p>
              <p className="mt-1 text-3xl font-extrabold text-teal-900">
                {formatRupiah(estimatedCost)}
              </p>
              <p className="mt-1 text-xs text-teal-700">
                *Angka estimasi awal sebelum survei kondisi eksisting di lapangan.
              </p>
            </div>
          </div>

          {/* Form Kirim Hasil Estimasi */}
          <form
            onSubmit={handleConsultSubmit}
            className="flex flex-col justify-between space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6"
          >
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Ajukan Jadwal Survei Gratis</h3>
              <p className="text-xs leading-relaxed text-slate-600">
                Data simulasi di samping akan otomatis dilampirkan ke pesan WhatsApp tim estimator kami.
              </p>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Nama Lengkap</label>
                <input
                  type="text"
                  placeholder="Contoh: Dimas Pratama"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Kota / Lokasi Proyek</label>
                <input
                  type="text"
                  placeholder="Contoh: Karawang / Bekasi"
                  value={projectLocation}
                  onChange={(e) => setProjectLocation(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-600"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-teal-600 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              Kirim Estimasi ke WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500">
        © 2026 RenovaStudio Interior & Kontraktor • Demo Web Jasa oleh Muhammad Isman Dzaky Ramadhian
      </footer>
    </div>
  );
}

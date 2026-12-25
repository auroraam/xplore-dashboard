"use client";
import { useState, useEffect } from "react";

function Card({ title, children, className = "", action }) {
  return (
    <div className={`bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden ${className}`}>
      {title && (
        <div className="px-5 py-3 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-700">{title}</h3>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}

// Ikon-ikon kecil sebagai SVG inline (biar tidak perlu install icon library)
const Icons = {
  Utama: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="3 17 9 11 13 15 21 7" />
      <polyline points="14 7 21 7 21 14" />
    </svg>
  ),
  Sentimen: (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
),
  Aktor: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <circle cx="12" cy="18" r="2.5" />
      <line x1="8" y1="7.5" x2="11" y2="16" />
      <line x1="16" y1="7.5" x2="13" y2="16" />
      <line x1="8.5" y1="6" x2="15.5" y2="6" />
    </svg>
  ),
  Tren: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="4" y1="20" x2="4" y2="10" />
      <line x1="10" y1="20" x2="10" y2="4" />
      <line x1="16" y1="20" x2="16" y2="14" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  ),
  Media: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="8" y1="14" x2="16" y2="14" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  ),
};

const MiniBarChart = () => {
  const bars = [40, 55, 35, 70, 60, 85, 50, 65];
  return (
    <div className="flex items-end gap-1 h-16">
      {bars.map((h, i) => (
        <div
          key={i}
          className="w-2.5 rounded-sm bg-indigo-400"
          style={{ height: `${h}%`, opacity: 0.5 + (i / bars.length) * 0.5 }}
        />
      ))}
    </div>
  );
};

export default function LandingPage({ setActiveMenu }) {
  const [statTotal, setStatTotal] = useState(null);

  // Opsional: ambil total berita beneran dari API stat, fallback ke placeholder
  useEffect(() => {
    fetch(`/api/elasticsearch?type=stat&from=now-7d&to=now&topik=$__all&sentimen=$__all&lucene=*`)
      .then((r) => r.json())
      .then((d) => {
        const total = d?.hits?.total?.value;
        if (total) setStatTotal(total);
      })
      .catch(() => {});
  }, []);

  const formattedTotal = statTotal
    ? statTotal >= 1000
      ? `${(statTotal / 1000).toFixed(1)}K`
      : statTotal
    : "2.4K";

  const menuCards = [
    {
      key: "Utama",
      icon: Icons.Utama,
      title: "Utama",
      desc: "Ringkasan volume berita, jumlah sumber, dan tren harian.",
    },
    {
      key: "Sentimen",
      icon: Icons.Sentimen,
      title: "Sentimen",
      desc: "Analisis polaritas pemberitaan positif/negatif dan deteksi emosi.",
    },
    {
      key: "Aktor & Jaringan",
      icon: Icons.Aktor,
      title: "Aktor & Jaringan",
      desc: "Profil tokoh publik, organisasi berpengaruh, dan sebaran lokasi.",
    },
    {
      key: "Tren Isu",
      icon: Icons.Tren,
      title: "Tren Isu",
      desc: "Topik hangat, kata kunci dominan, dan pemetaan indikator SDG.",
    },
    {
      key: "Sumber Media",
      icon: Icons.Media,
      title: "Sumber Media",
      desc: "Analisis kontribusi outlet berita mainstream vs media lokal.",
    },
  ];

  return (
    <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
      <div className="max-w-6xl mx-auto flex flex-col gap-6">

        {/* ── BANNER UNGU ── */}
        <div className="relative overflow-hidden rounded-2xl px-8 py-10 text-white shadow-sm"
             style={{ background: "linear-gradient(135deg, #7C3AED, #A78BFA)" }}>
          {/* dekorasi pattern halus di background */}
          <div
            className="absolute inset-0 opacity-10 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle, white 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
          <div className="relative flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-2">
                Selamat Datang di xPlore
              </h1>
              <p className="text-violet-100 text-sm md:text-base max-w-xl">
                Panduan ringkas navigasi dashboard, filter data, dan analisis berbasis AI.
              </p>
            </div>
            <span className="flex items-center gap-1.5 bg-white/15 backdrop-blur px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="3 17 9 11 13 15 21 7" />
              </svg>
              Platform Status: Aktif
            </span>
          </div>
        </div>

        {/* ── PANDUAN PENGGUNAAN ── */}
        <Card title="Panduan Penggunaan Dashboard">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">

            {/* Langkah 1 — Filter Global */}
            <div className="flex flex-col h-full gap-3">
              <div className="flex flex-col gap-2">
                <div className="flex flex-wrap gap-2">
                  <span className="flex items-center gap-1.5 text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-600">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    Last 7 days
                  </span>
                  <span className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-600">
                    Semua Topik
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-600">
                    Semua SDG
                  </span>
                  <span className="text-xs bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-600">
                    Semua Sentimen
                  </span>
                </div>
              </div>
              <div className="mt-auto">
                <p className="text-sm font-semibold text-slate-700">
                  1. Gunakan Filter Global
                </p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Pilih rentang waktu, topik, SDG, atau sentimen di bagian atas untuk memperbarui seluruh data.
                </p>
              </div>
            </div>

            {/* Langkah 2 — Intisari Otomatis */}
            <div className="flex flex-col h-full gap-3">
              <div className="flex-1 flex items-center">
                <button className="flex items-center gap-1.5 bg-white border border-gray-200 hover:bg-violet-50 hover:text-violet-600 hover:border-violet-300 text-gray-700 text-xs font-medium px-3 py-2 rounded-lg">
                  ✨ Generate
                </button>
              </div>
              <div className="mt-auto">
                <p className="text-sm font-semibold text-slate-700">
                  2. Intisari Otomatis (AI Insight)
                </p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Klik tombol Generate pada modul Intisari untuk rangkuman narasi otomatis berbasis Gemini AI.
                </p>
              </div>
            </div>

            {/* Langkah 3 — Grafik Interaktif */}
            <div className="flex flex-col h-full gap-3">
              <div className="flex-1 flex items-center">
                <MiniBarChart />
              </div>
              <div className="mt-auto">
                <p className="text-sm font-semibold text-slate-700">
                  3. Grafik Interaktif
                </p>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Arahkan kursor atau klik elemen grafik untuk melihat rincian angka dan mem-filter data lebih dalam.
                </p>
              </div>
            </div>

          </div>
        </Card>

        {/* ── JELAJAHI HALAMAN DASHBOARD ── */}
        <Card title="Jelajahi Halaman Dashboard">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {menuCards.map((menu) => (
              <button
                key={menu.key}
                onClick={() => setActiveMenu(menu.key)}
                className="text-left bg-white border border-slate-200 hover:border-violet-300 hover:shadow-md group flex flex-col gap-3 p-4 rounded-xl transition-all"
              >
                <span className="w-9 h-9 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center group-hover:bg-violet-100 transition-colors">
                  {menu.icon}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 group-hover:text-violet-600 transition-colors">
                    {menu.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {menu.desc}
                  </p>
                </div>
                <span className="text-xs font-medium text-violet-500 flex items-center gap-1 mt-auto">
                  Buka
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </span>
              </button>
            ))}
          </div>
        </Card>

      </div>
    </main>
  );
}
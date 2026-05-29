import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════ */
const KOLEKSI_AWAL = [
  { id: "BK001", judul: "Pemrograman React Modern", penulis: "Ahmad Fauzi", tahun: 2023, stok: 3, tersedia: 3, kategori: "Teknologi" },
  { id: "BK002", judul: "Basis Data Relasional", penulis: "Siti Rahayu", tahun: 2022, stok: 2, tersedia: 2, kategori: "Teknologi" },
  { id: "BK003", judul: "Algoritma & Struktur Data", penulis: "Budi Santoso", tahun: 2021, stok: 4, tersedia: 4, kategori: "Ilmu Komputer" },
  { id: "BK004", judul: "Pengantar Kecerdasan Buatan", penulis: "Dewi Kusuma", tahun: 2023, stok: 1, tersedia: 0, kategori: "Ilmu Komputer" },
  { id: "BK005", judul: "Manajemen Proyek IT", penulis: "Rudi Hartono", tahun: 2022, stok: 3, tersedia: 3, kategori: "Manajemen" },
  { id: "BK006", judul: "Jaringan Komputer Dasar", penulis: "Linda Wijaya", tahun: 2020, stok: 2, tersedia: 1, kategori: "Teknologi" },
  { id: "BK007", judul: "Machine Learning Terapan", penulis: "Eko Prasetyo", tahun: 2023, stok: 2, tersedia: 2, kategori: "Ilmu Komputer" },
  { id: "BK008", judul: "UI/UX Design Principles", penulis: "Maya Sari", tahun: 2022, stok: 3, tersedia: 3, kategori: "Desain" },
];

const ANGGOTA_AWAL = [
  { ktm: "2021001", nama: "Andi Pratama", npm: "210101001", prodi: "Teknik Informatika", avatar: "AP" },
  { ktm: "2021002", nama: "Bella Saputri", npm: "210101002", prodi: "Sistem Informasi", avatar: "BS" },
  { ktm: "2021003", nama: "Cahyo Nugroho", npm: "210101003", prodi: "Teknik Komputer", avatar: "CN" },
];

const KAT_WARNA = {
  Teknologi: { bg: "rgba(56,189,248,0.12)", text: "#38bdf8", border: "rgba(56,189,248,0.25)" },
  "Ilmu Komputer": { bg: "rgba(167,139,250,0.12)", text: "#a78bfa", border: "rgba(167,139,250,0.25)" },
  Manajemen: { bg: "rgba(251,191,36,0.12)", text: "#fbbf24", border: "rgba(251,191,36,0.25)" },
  Desain: { bg: "rgba(249,115,22,0.12)", text: "#f97316", border: "rgba(249,115,22,0.25)" },
};

/* ═══════════════════════════════════════════════════════════
   GLOBAL CSS
═══════════════════════════════════════════════════════════ */
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #080d14;
    --surface: #0d1520;
    --surface2: #111d2e;
    --border: rgba(255,255,255,0.07);
    --border2: rgba(255,255,255,0.12);
    --gold: #c9a84c;
    --gold2: #e8c96d;
    --gold-dim: rgba(201,168,76,0.15);
    --text: #e8edf5;
    --text2: #7a8fa8;
    --text3: #4a5f75;
    --accent: #38bdf8;
    --green: #34d399;
    --red: #f87171;
    --amber: #fbbf24;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    line-height: 1.6;
    min-height: 100vh;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 4px; }

  input, button { font-family: 'DM Sans', sans-serif; }

  input:focus { outline: none; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }
  @keyframes pulse-gold {
    0%, 100% { box-shadow: 0 0 0 0 rgba(201,168,76,0.3); }
    50%       { box-shadow: 0 0 0 8px rgba(201,168,76,0); }
  }
  @keyframes slideRight {
    from { opacity: 0; transform: translateX(-12px); }
    to   { opacity: 1; transform: translateX(0); }
  }
  @keyframes modalDrop {
    from { opacity: 0; transform: scale(0.94) translateY(-12px); }
    to   { opacity: 1; transform: scale(1) translateY(0); }
  }
  @keyframes toastSlide {
    from { opacity: 0; transform: translateY(16px) scale(0.95); }
    to   { opacity: 1; transform: translateY(0) scale(1); }
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }

  .nav-btn {
    position: relative;
    padding: 10px 20px;
    border: none;
    background: none;
    cursor: pointer;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 0.04em;
    color: var(--text2);
    transition: color .25s;
    white-space: nowrap;
  }
  .nav-btn::after {
    content: '';
    position: absolute;
    bottom: 0; left: 50%; right: 50%;
    height: 2px;
    background: var(--gold);
    border-radius: 2px 2px 0 0;
    transition: left .25s, right .25s;
  }
  .nav-btn.active { color: var(--gold); }
  .nav-btn.active::after { left: 16px; right: 16px; }
  .nav-btn:hover { color: var(--text); }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    animation: fadeUp .4s ease both;
  }

  .btn-primary {
    background: linear-gradient(135deg, var(--gold) 0%, var(--gold2) 100%);
    color: #0d0a00;
    border: none;
    border-radius: 10px;
    padding: 12px 28px;
    font-weight: 600;
    font-size: 13px;
    letter-spacing: 0.03em;
    cursor: pointer;
    transition: opacity .2s, transform .15s;
  }
  .btn-primary:hover { opacity: .9; transform: translateY(-1px); }
  .btn-primary:active { transform: translateY(0); }

  .btn-ghost {
    background: var(--surface2);
    color: var(--text2);
    border: 1px solid var(--border2);
    border-radius: 10px;
    padding: 12px 24px;
    font-weight: 500;
    font-size: 13px;
    cursor: pointer;
    transition: background .2s, color .2s, border-color .2s;
  }
  .btn-ghost:hover { background: var(--border); color: var(--text); border-color: var(--border2); }

  .input-field {
    background: var(--surface2);
    border: 1px solid var(--border2);
    border-radius: 10px;
    padding: 12px 16px;
    color: var(--text);
    font-size: 13px;
    width: 100%;
    transition: border-color .2s, box-shadow .2s;
  }
  .input-field:focus {
    border-color: var(--gold);
    box-shadow: 0 0 0 3px rgba(201,168,76,0.1);
  }
  .input-field::placeholder { color: var(--text3); }

  .book-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 20px;
    cursor: pointer;
    transition: border-color .25s, transform .2s, box-shadow .25s;
    animation: fadeUp .4s ease both;
  }
  .book-card:hover {
    border-color: var(--gold);
    transform: translateY(-3px);
    box-shadow: 0 8px 32px rgba(201,168,76,0.08);
  }

  .step-line {
    flex: 1;
    height: 1px;
    background: var(--border);
    margin: 0 12px;
    transition: background .4s;
  }
  .step-line.done { background: var(--gold); }

  .overlay {
    position: fixed; inset: 0;
    background: rgba(4,8,16,0.85);
    backdrop-filter: blur(8px);
    display: flex; align-items: center; justify-content: center;
    z-index: 1000; padding: 20px;
    animation: fadeIn .2s ease;
  }
  .modal {
    background: var(--surface);
    border: 1px solid var(--border2);
    border-radius: 20px;
    padding: 32px;
    width: 100%; max-width: 460px;
    box-shadow: 0 40px 80px rgba(0,0,0,.6);
    animation: modalDrop .25s ease;
  }

  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 20px 24px;
    display: flex;
    align-items: center;
    gap: 16px;
    animation: fadeUp .4s ease both;
  }

  .member-avatar {
    width: 48px; height: 48px;
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-weight: 700; font-size: 15px;
    background: var(--gold-dim);
    color: var(--gold);
    border: 1px solid rgba(201,168,76,0.2);
    letter-spacing: 0.05em;
    flex-shrink: 0;
  }

  .tag {
    display: inline-flex; align-items: center;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.05em;
  }

  .avail-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    display: inline-block;
    margin-right: 6px;
  }

  .section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 28px;
    font-weight: 600;
    color: var(--text);
    letter-spacing: -0.01em;
    line-height: 1.2;
  }

  .gold-text {
    background: linear-gradient(135deg, var(--gold), var(--gold2));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

/* ═══════════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════════ */
const KatTag = ({ kat }) => {
  const c = KAT_WARNA[kat] || { bg: "rgba(255,255,255,.08)", text: "#aaa", border: "rgba(255,255,255,.12)" };
  return (
    <span className="tag" style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}>
      {kat}
    </span>
  );
};

const AvailBadge = ({ tersedia, stok }) => (
  <span style={{ fontSize: 12, fontWeight: 500, color: tersedia > 0 ? "var(--green)" : "var(--red)", display: "flex", alignItems: "center" }}>
    <span className="avail-dot" style={{ background: tersedia > 0 ? "var(--green)" : "var(--red)" }} />
    {tersedia > 0 ? `${tersedia}/${stok} tersedia` : "Tidak tersedia"}
  </span>
);

const StepDot = ({ n, label, active, done }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
    <div style={{
      width: 34, height: 34, borderRadius: "50%",
      display: "flex", alignItems: "center", justifyContent: "center",
      background: done ? "var(--gold)" : active ? "var(--gold-dim)" : "var(--surface2)",
      border: done ? "none" : `2px solid ${active ? "var(--gold)" : "var(--border2)"}`,
      color: done ? "#0d0a00" : active ? "var(--gold)" : "var(--text3)",
      fontWeight: 700, fontSize: 13,
      transition: "all .35s",
      animation: active ? "pulse-gold 2s infinite" : "none",
    }}>
      {done ? "✓" : n}
    </div>
    <span style={{ fontSize: 12, fontWeight: 500, color: active ? "var(--gold)" : done ? "var(--text2)" : "var(--text3)", transition: "color .3s" }}>
      {label}
    </span>
  </div>
);

const Divider = ({ style = {} }) => (
  <div style={{ height: 1, background: "var(--border)", ...style }} />
);

const IconBtn = ({ onClick, children, style = {} }) => (
  <button onClick={onClick} style={{
    background: "var(--surface2)", border: "1px solid var(--border2)",
    borderRadius: 8, width: 34, height: 34,
    display: "flex", alignItems: "center", justifyContent: "center",
    cursor: "pointer", color: "var(--text2)", transition: "all .2s", ...style
  }}
    onMouseEnter={e => { e.currentTarget.style.background = "var(--border)"; e.currentTarget.style.color = "var(--text)"; }}
    onMouseLeave={e => { e.currentTarget.style.background = "var(--surface2)"; e.currentTarget.style.color = "var(--text2)"; }}
  >
    {children}
  </button>
);

/* ═══════════════════════════════════════════════════════════
   MODAL
═══════════════════════════════════════════════════════════ */
const Modal = ({ title, icon, children, onClose }) => (
  <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
    <div className="modal">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {icon && <span style={{ fontSize: 22 }}>{icon}</span>}
          <span style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 20, fontWeight: 600, color: "var(--text)" }}>{title}</span>
        </div>
        <IconBtn onClick={onClose}>✕</IconBtn>
      </div>
      {children}
    </div>
  </div>
);

/* ═══════════════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════════════ */
const Toast = ({ msg, type }) => {
  const cfg = {
    success: { bg: "rgba(52,211,153,.12)", border: "rgba(52,211,153,.3)", icon: "✓", color: "var(--green)" },
    error:   { bg: "rgba(248,113,113,.12)", border: "rgba(248,113,113,.3)", icon: "✕", color: "var(--red)" },
    info:    { bg: "var(--gold-dim)", border: "rgba(201,168,76,.3)", icon: "!", color: "var(--gold)" },
  }[type] || {};
  return (
    <div style={{
      position: "fixed", bottom: 28, right: 28, zIndex: 9999,
      background: cfg.bg, border: `1px solid ${cfg.border}`,
      borderRadius: 12, padding: "14px 20px",
      display: "flex", alignItems: "center", gap: 12,
      backdropFilter: "blur(16px)",
      boxShadow: "0 8px 32px rgba(0,0,0,.4)",
      animation: "toastSlide .3s ease",
      maxWidth: 320,
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: "50%",
        background: `rgba(${type === "success" ? "52,211,153" : type === "error" ? "248,113,113" : "201,168,76"},.15)`,
        display: "flex", alignItems: "center", justifyContent: "center",
        color: cfg.color, fontWeight: 700, fontSize: 13, flexShrink: 0
      }}>{cfg.icon}</div>
      <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{msg}</span>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   HALAMAN: PEMINJAMAN
═══════════════════════════════════════════════════════════ */
function PagePeminjaman({ koleksi, setKoleksi, anggota, peminjaman, setPeminjaman, toast }) {
  const [step, setStep] = useState(1);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [buku, setBuku] = useState(null);
  const [ktm, setKtm] = useState("");
  const [member, setMember] = useState(null);
  const [modal, setModal] = useState(null); // "sop"|"pending"|"tolak"
  const inputRef = useRef();

  useEffect(() => { if (step === 1 && inputRef.current) inputRef.current.focus(); }, [step]);

  const reset = () => { setStep(1); setQuery(""); setResults(null); setBuku(null); setKtm(""); setMember(null); setModal(null); };

  const cari = () => {
    if (!query.trim()) return;
    const r = koleksi.filter(b =>
      b.judul.toLowerCase().includes(query.toLowerCase()) ||
      b.penulis.toLowerCase().includes(query.toLowerCase()) ||
      b.id.toLowerCase().includes(query.toLowerCase())
    );
    setResults(r);
  };

  const pilihBuku = (b) => {
    setBuku(b);
    if (b.tersedia === 0) { setModal("pending"); return; }
    setStep(2);
  };

  const verifikasiKTM = () => {
    const found = anggota.find(a => a.ktm === ktm.trim());
    if (!found) { toast("KTM tidak ditemukan dalam sistem", "error"); return; }
    setMember(found);
    setStep(3);
  };

  const proses = (bawa) => {
    if (!bawa) { setModal("tolak"); return; }
    const rec = {
      id: `PJM${Date.now()}`,
      buku, anggota: member,
      tanggal: new Date().toLocaleDateString("id-ID"),
      jatuhTempo: new Date(Date.now() + 7 * 86400000).toLocaleDateString("id-ID"),
      status: "Dipinjam"
    };
    setPeminjaman(p => [rec, ...p]);
    setKoleksi(k => k.map(b => b.id === buku.id ? { ...b, tersedia: b.tersedia - 1 } : b));
    setStep(4);
    toast("Peminjaman berhasil dicatat!", "success");
  };

  return (
    <div style={{ maxWidth: 680, margin: "0 auto" }}>
      {/* Step Indicator */}
      <div className="card" style={{ padding: "20px 28px", marginBottom: 24, display: "flex", alignItems: "center" }}>
        <StepDot n={1} label="Cari Koleksi" active={step === 1} done={step > 1} />
        <div className={`step-line ${step > 1 ? "done" : ""}`} />
        <StepDot n={2} label="Verifikasi KTM" active={step === 2} done={step > 2} />
        <div className={`step-line ${step > 2 ? "done" : ""}`} />
        <StepDot n={3} label="Konfirmasi" active={step === 3} done={step > 3} />
        <div className={`step-line ${step > 3 ? "done" : ""}`} />
        <StepDot n={4} label="Selesai" active={step === 4} done={false} />
      </div>

      {/* STEP 1 */}
      {step === 1 && (
        <div className="card" style={{ padding: 32, animationDelay: ".05s" }}>
          <div style={{ marginBottom: 28 }}>
            <div className="section-title" style={{ marginBottom: 6 }}>Pencarian <span className="gold-text">Koleksi</span></div>
            <p style={{ color: "var(--text2)", fontSize: 13 }}>Masukkan judul, penulis, atau kode buku untuk mencari koleksi</p>
          </div>
          <div style={{ display: "flex", gap: 10, marginBottom: 28 }}>
            <div style={{ flex: 1, position: "relative" }}>
              <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "var(--text3)", fontSize: 15 }}>⌕</span>
              <input ref={inputRef} className="input-field" style={{ paddingLeft: 40 }}
                value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === "Enter" && cari()}
                placeholder="Cari judul, penulis, atau kode buku..." />
            </div>
            <button className="btn-primary" onClick={cari} style={{ flexShrink: 0 }}>Cari</button>
          </div>

          {results !== null && (
            results.length === 0 ? (
              <div style={{
                background: "rgba(201,168,76,.06)", border: "1px solid rgba(201,168,76,.2)",
                borderRadius: 12, padding: 24
              }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>📭</div>
                <div style={{ fontWeight: 600, color: "var(--gold)", marginBottom: 6 }}>Koleksi Tidak Ditemukan</div>
                <p style={{ color: "var(--text2)", fontSize: 13, marginBottom: 16 }}>
                  Koleksi yang dicari tidak ada dalam katalog perpustakaan.
                </p>
                <button className="btn-ghost" onClick={() => setModal("sop")} style={{ fontSize: 12 }}>
                  📋 Lihat SOP Pengadaan Bahan Pustaka
                </button>
              </div>
            ) : (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span style={{ fontSize: 12, color: "var(--text3)" }}>{results.length} koleksi ditemukan</span>
                  <span style={{ fontSize: 11, color: "var(--text3)" }}>Klik untuk memilih</span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {results.map((b, i) => (
                    <div key={b.id} className="book-card" style={{ animationDelay: `${i * 0.06}s` }} onClick={() => pilihBuku(b)}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8, flexWrap: "wrap" }}>
                            <span style={{ fontSize: 10, color: "var(--text3)", fontWeight: 600, letterSpacing: "0.08em", background: "var(--surface2)", padding: "2px 8px", borderRadius: 6 }}>{b.id}</span>
                            <KatTag kat={b.kategori} />
                          </div>
                          <div style={{ fontWeight: 600, color: "var(--text)", fontSize: 15, marginBottom: 4, lineHeight: 1.3 }}>{b.judul}</div>
                          <div style={{ color: "var(--text2)", fontSize: 13 }}>{b.penulis} · {b.tahun}</div>
                        </div>
                        <div style={{ marginLeft: 16, flexShrink: 0, textAlign: "right" }}>
                          <AvailBadge tersedia={b.tersedia} stok={b.stok} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          )}
        </div>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <div className="card" style={{ padding: 32, animationDelay: ".05s" }}>
          <button className="btn-ghost" onClick={() => setStep(1)} style={{ marginBottom: 24, padding: "8px 16px", fontSize: 12 }}>
            ← Kembali
          </button>
          {/* Buku info */}
          <div style={{
            background: "var(--surface2)", border: "1px solid var(--border2)",
            borderRadius: 12, padding: 18, marginBottom: 28,
            display: "flex", gap: 14, alignItems: "center"
          }}>
            <div style={{
              width: 44, height: 56, background: "var(--gold-dim)", borderRadius: 6,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
              border: "1px solid rgba(201,168,76,.2)", flexShrink: 0
            }}>📖</div>
            <div>
              <div style={{ fontWeight: 600, color: "var(--text)", marginBottom: 2 }}>{buku?.judul}</div>
              <div style={{ fontSize: 12, color: "var(--text2)" }}>{buku?.penulis} · {buku?.tahun}</div>
              <div style={{ marginTop: 6 }}><KatTag kat={buku?.kategori} /></div>
            </div>
          </div>

          <div style={{ marginBottom: 24 }}>
            <div className="section-title" style={{ marginBottom: 6, fontSize: 22 }}>Verifikasi <span className="gold-text">KTM</span></div>
            <p style={{ color: "var(--text2)", fontSize: 13 }}>Masukkan nomor KTM anggota untuk memverifikasi identitas</p>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <input className="input-field" value={ktm} onChange={e => setKtm(e.target.value)}
              onKeyDown={e => e.key === "Enter" && verifikasiKTM()}
              placeholder="Nomor KTM (contoh: 2021001)" autoFocus />
            <button className="btn-primary" onClick={verifikasiKTM} style={{ flexShrink: 0 }}>Verifikasi</button>
          </div>
          <p style={{ marginTop: 10, fontSize: 11, color: "var(--text3)" }}>Contoh: 2021001 · 2021002 · 2021003</p>
        </div>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <div className="card" style={{ padding: 32, animationDelay: ".05s" }}>
          <div className="section-title" style={{ marginBottom: 24, fontSize: 22 }}>Konfirmasi <span className="gold-text">Peminjaman</span></div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
            <div style={{ background: "var(--surface2)", border: "1px solid var(--border2)", borderRadius: 12, padding: 18 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "var(--gold)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>Data Anggota</div>
              <div className="member-avatar" style={{ marginBottom: 12 }}>{member?.avatar}</div>
              <div style={{ fontWeight: 600, color: "var(--text)", marginBottom: 4 }}>{member?.nama}</div>
              <div style={{ fontSize: 12, color: "var(--text2)", marginBottom: 2 }}>KTM: {member?.ktm}</div>
              <div style={{ fontSize: 12, color: "var(--text2)" }}>NPM: {member?.npm}</div>
            </div>
            <div style={{ background: "var(--surface2)", border: "1px solid var(--border2)", borderRadius: 12, padding: 18 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>Buku Dipilih</div>
              <div style={{ width: 36, height: 46, background: "rgba(56,189,248,.1)", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, marginBottom: 12 }}>📖</div>
              <div style={{ fontWeight: 600, color: "var(--text)", marginBottom: 4, fontSize: 13, lineHeight: 1.4 }}>{buku?.judul}</div>
              <div style={{ fontSize: 12, color: "var(--text2)" }}>ID: {buku?.id}</div>
            </div>
          </div>

          <div style={{ background: "rgba(201,168,76,.07)", border: "1px solid rgba(201,168,76,.2)", borderRadius: 12, padding: 18, marginBottom: 24 }}>
            <div style={{ fontWeight: 600, color: "var(--gold)", marginBottom: 6, fontSize: 13 }}>⚠ Verifikasi KTM Fisik</div>
            <p style={{ color: "var(--text2)", fontSize: 12, lineHeight: 1.6 }}>
              Anggota wajib menyerahkan KTM fisik sebagai jaminan peminjaman. Apakah anggota membawa KTM?
            </p>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => proses(false)} style={{
              flex: 1, background: "rgba(248,113,113,.08)", color: "var(--red)",
              border: "1px solid rgba(248,113,113,.25)", borderRadius: 10, padding: "13px",
              cursor: "pointer", fontWeight: 600, fontSize: 13, transition: "background .2s"
            }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(248,113,113,.15)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(248,113,113,.08)"}
            >✕ Tidak Membawa KTM</button>
            <button className="btn-primary" onClick={() => proses(true)} style={{ flex: 1, padding: "13px" }}>
              ✓ Bawa KTM — Proses
            </button>
          </div>
        </div>
      )}

      {/* STEP 4 */}
      {step === 4 && (
        <div className="card" style={{ padding: "56px 32px", textAlign: "center" }}>
          <div style={{
            width: 80, height: 80, borderRadius: "50%", margin: "0 auto 24px",
            background: "rgba(52,211,153,.1)", border: "1px solid rgba(52,211,153,.25)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 34, animation: "pulse-gold 2s ease"
          }}>✓</div>
          <div className="section-title" style={{ marginBottom: 10 }}>
            Peminjaman <span className="gold-text">Berhasil</span>
          </div>
          <p style={{ color: "var(--text2)", fontSize: 14, marginBottom: 6 }}>
            <strong style={{ color: "var(--text)" }}>{member?.nama}</strong> meminjam
          </p>
          <p style={{ color: "var(--gold)", fontWeight: 600, marginBottom: 8 }}>{buku?.judul}</p>
          <p style={{ color: "var(--text3)", fontSize: 12, marginBottom: 36 }}>
            Jatuh tempo: {new Date(Date.now() + 7 * 86400000).toLocaleDateString("id-ID")}
          </p>
          <button className="btn-primary" onClick={reset} style={{ padding: "13px 40px" }}>
            Proses Peminjaman Baru
          </button>
        </div>
      )}

      {/* MODALS */}
      {modal === "sop" && (
        <Modal title="SOP Pengadaan Bahan Pustaka" icon="📋" onClose={() => { setModal(null); setResults(null); setQuery(""); }}>
          <div style={{ background: "var(--surface2)", borderRadius: 12, padding: 20, marginBottom: 20 }}>
            {[
              "Anggota mengisi formulir usulan pengadaan",
              "Pustakawan meneruskan usulan ke bagian pengadaan",
              "Seleksi dan evaluasi bahan pustaka",
              "Proses pembelian/pengadaan",
              "Registrasi dan katalogisasi koleksi baru",
              "Koleksi siap untuk dipinjamkan",
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: i < 5 ? 14 : 0 }}>
                <div style={{
                  width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
                  background: "var(--gold-dim)", color: "var(--gold)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, fontWeight: 700
                }}>{i + 1}</div>
                <span style={{ fontSize: 13, color: "var(--text2)", paddingTop: 3 }}>{s}</span>
              </div>
            ))}
          </div>
          <button className="btn-primary" onClick={() => { setModal(null); setResults(null); setQuery(""); }} style={{ width: "100%", padding: "12px" }}>Tutup</button>
        </Modal>
      )}
      {modal === "pending" && (
        <Modal title="Buku Tidak Tersedia" icon="⏳" onClose={() => { setModal(null); setBuku(null); }}>
          <div style={{ background: "rgba(201,168,76,.06)", border: "1px solid rgba(201,168,76,.2)", borderRadius: 12, padding: 20, marginBottom: 20 }}>
            <p style={{ color: "var(--text2)", fontSize: 13, lineHeight: 1.7 }}>
              Buku <strong style={{ color: "var(--gold)" }}>{buku?.judul}</strong> sedang dipinjam atau merupakan koleksi tandon. Peminjaman di-pending hingga buku tersedia kembali.
            </p>
          </div>
          <button className="btn-primary" onClick={() => { setModal(null); setBuku(null); }} style={{ width: "100%", padding: "12px" }}>
            Cari Koleksi Lain
          </button>
        </Modal>
      )}
      {modal === "tolak" && (
        <Modal title="Peminjaman Ditolak" icon="🚫" onClose={() => { setModal(null); }}>
          <div style={{ background: "rgba(248,113,113,.07)", border: "1px solid rgba(248,113,113,.2)", borderRadius: 12, padding: 20, marginBottom: 20 }}>
            <p style={{ color: "var(--text2)", fontSize: 13, lineHeight: 1.7 }}>
              Anggota tidak membawa KTM fisik. Peminjaman koleksi <strong style={{ color: "var(--red)" }}>ditolak</strong>. Anggota harus membawa KTM untuk meminjam buku.
            </p>
          </div>
          <button onClick={() => { setModal(null); reset(); }} style={{
            width: "100%", padding: "12px", background: "rgba(248,113,113,.1)",
            color: "var(--red)", border: "1px solid rgba(248,113,113,.25)", borderRadius: 10, cursor: "pointer", fontWeight: 600, fontSize: 13
          }}>Selesai</button>
        </Modal>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   HALAMAN: KOLEKSI
═══════════════════════════════════════════════════════════ */
function PageKoleksi({ koleksi }) {
  const [q, setQ] = useState("");
  const [kat, setKat] = useState("Semua");
  const cats = ["Semua", ...new Set(koleksi.map(b => b.kategori))];
  const filtered = koleksi.filter(b =>
    (kat === "Semua" || b.kategori === kat) &&
    (b.judul.toLowerCase().includes(q.toLowerCase()) || b.penulis.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div>
      {/* Filter Bar */}
      <div className="card" style={{ padding: "18px 24px", marginBottom: 24, display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ flex: 1, minWidth: 200, position: "relative" }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text3)" }}>⌕</span>
          <input className="input-field" style={{ paddingLeft: 34, paddingTop: 10, paddingBottom: 10 }}
            value={q} onChange={e => setQ(e.target.value)} placeholder="Cari koleksi..." />
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {cats.map(c => (
            <button key={c} onClick={() => setKat(c)} style={{
              padding: "8px 16px", borderRadius: 20, border: "1px solid",
              cursor: "pointer", fontSize: 12, fontWeight: 500, transition: "all .2s",
              background: kat === c ? "var(--gold)" : "var(--surface2)",
              color: kat === c ? "#0d0a00" : "var(--text2)",
              borderColor: kat === c ? "var(--gold)" : "var(--border2)",
            }}>{c}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
        {filtered.map((b, i) => (
          <div key={b.id} className="book-card" style={{ cursor: "default", animationDelay: `${i * 0.04}s` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div style={{
                width: 44, height: 56, background: "var(--gold-dim)", borderRadius: 6,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
                border: "1px solid rgba(201,168,76,.15)"
              }}>📖</div>
              <AvailBadge tersedia={b.tersedia} stok={b.stok} />
            </div>
            <div style={{ fontWeight: 600, color: "var(--text)", fontSize: 14, marginBottom: 4, lineHeight: 1.3 }}>{b.judul}</div>
            <div style={{ color: "var(--text2)", fontSize: 12, marginBottom: 14 }}>{b.penulis} · {b.tahun}</div>
            <Divider style={{ marginBottom: 12 }} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <KatTag kat={b.kategori} />
              <span style={{ fontSize: 10, color: "var(--text3)", fontWeight: 600, letterSpacing: "0.06em" }}>{b.id}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   HALAMAN: RIWAYAT
═══════════════════════════════════════════════════════════ */
function PageRiwayat({ peminjaman }) {
  if (peminjaman.length === 0) return (
    <div className="card" style={{ padding: "60px 32px", textAlign: "center" }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>📋</div>
      <div style={{ fontWeight: 600, color: "var(--text2)", marginBottom: 8 }}>Belum Ada Riwayat</div>
      <p style={{ color: "var(--text3)", fontSize: 13 }}>Transaksi peminjaman akan tercatat di sini</p>
    </div>
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {peminjaman.map((p, i) => (
        <div key={p.id} className="card" style={{ padding: "20px 24px", animationDelay: `${i * 0.05}s` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: 10, color: "var(--text3)", fontWeight: 700, letterSpacing: "0.08em" }}>{p.id}</span>
                <span className="tag" style={{ background: "rgba(56,189,248,.1)", color: "var(--accent)", border: "1px solid rgba(56,189,248,.2)" }}>
                  {p.status}
                </span>
              </div>
              <div style={{ fontWeight: 600, color: "var(--text)", fontSize: 15, marginBottom: 4 }}>{p.buku.judul}</div>
              <div style={{ fontSize: 13, color: "var(--text2)", marginBottom: 4 }}>
                Peminjam: <strong style={{ color: "var(--text)" }}>{p.anggota.nama}</strong> · {p.anggota.npm}
              </div>
              <div style={{ fontSize: 12, color: "var(--text3)" }}>
                {p.tanggal} → Jatuh tempo: <span style={{ color: "var(--amber)" }}>{p.jatuhTempo}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   HALAMAN: ANGGOTA
═══════════════════════════════════════════════════════════ */
function PageAnggota({ anggota, peminjaman }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
      {anggota.map((a, i) => {
        const jml = peminjaman.filter(p => p.anggota.ktm === a.ktm).length;
        return (
          <div key={a.ktm} className="card" style={{ padding: 24, animationDelay: `${i * 0.08}s` }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 20 }}>
              <div className="member-avatar">{a.avatar}</div>
              <div>
                <div style={{ fontWeight: 600, color: "var(--text)", marginBottom: 2 }}>{a.nama}</div>
                <div style={{ fontSize: 12, color: "var(--text2)" }}>{a.prodi}</div>
              </div>
            </div>
            <Divider style={{ marginBottom: 16 }} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[["KTM", a.ktm, "var(--gold)"], ["NPM", a.npm, "var(--accent)"], ["Pinjaman", `${jml}x`, "var(--green)"]].map(([label, val, color]) => (
                <div key={label} style={{ background: "var(--surface2)", borderRadius: 8, padding: "10px 12px" }}>
                  <div style={{ fontSize: 10, color: "var(--text3)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>{label}</div>
                  <div style={{ fontWeight: 700, color, fontSize: 13 }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   APP ROOT
═══════════════════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("peminjaman");
  const [koleksi, setKoleksi] = useState(KOLEKSI_AWAL);
  const [anggota] = useState(ANGGOTA_AWAL);
  const [peminjaman, setPeminjaman] = useState([]);
  const [toastState, setToastState] = useState(null);

  const toast = (msg, type = "success") => {
    setToastState({ msg, type });
    setTimeout(() => setToastState(null), 3000);
  };

  const navItems = [
    { id: "peminjaman", label: "Peminjaman", icon: "📚" },
    { id: "koleksi",    label: "Koleksi",    icon: "🗂" },
    { id: "riwayat",    label: "Riwayat",    icon: "📋" },
    { id: "anggota",    label: "Anggota",    icon: "👥" },
  ];

  const totalTersedia = koleksi.reduce((s, b) => s + b.tersedia, 0);
  const totalDipinjam = koleksi.reduce((s, b) => s + (b.stok - b.tersedia), 0);

  return (
    <>
      <style>{GLOBAL_CSS}</style>

      {/* HEADER */}
      <header style={{
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
        position: "sticky", top: 0, zIndex: 100,
      }}>
        {/* Top Bar */}
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: "linear-gradient(135deg, #c9a84c 0%, #e8c96d 100%)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 20, boxShadow: "0 4px 16px rgba(201,168,76,.3)"
              }}>📚</div>
              <div>
                <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 18, fontWeight: 700, color: "var(--text)", letterSpacing: "0.01em", lineHeight: 1 }}>
                  Perpustakaan
                </div>
                <div style={{ fontSize: 10, color: "var(--text3)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  Library Management System
                </div>
              </div>
            </div>

            {/* Stats */}
            <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
              {[
                { label: "Total Koleksi", val: koleksi.length, color: "var(--text)" },
                { label: "Tersedia", val: totalTersedia, color: "var(--green)" },
                { label: "Dipinjam", val: totalDipinjam, color: "var(--amber)" },
                { label: "Transaksi", val: peminjaman.length, color: "var(--accent)" },
              ].map(({ label, val, color }) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 22, fontWeight: 700, color, lineHeight: 1 }}>{val}</div>
                  <div style={{ fontSize: 10, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 3 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* NAV */}
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 28px", display: "flex", borderTop: "1px solid var(--border)" }}>
          {navItems.map(n => (
            <button key={n.id} className={`nav-btn ${page === n.id ? "active" : ""}`}
              onClick={() => setPage(n.id)}>
              <span style={{ marginRight: 6 }}>{n.icon}</span>{n.label}
            </button>
          ))}
        </div>
      </header>

      {/* MAIN */}
      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 28px", minHeight: "calc(100vh - 120px)" }}>
        {/* Page title */}
        <div style={{ marginBottom: 28, animation: "slideRight .35s ease" }}>
          <div className="section-title">
            {navItems.find(n => n.id === page)?.icon}{" "}
            <span className="gold-text">{navItems.find(n => n.id === page)?.label}</span>
          </div>
          <div style={{ color: "var(--text3)", fontSize: 13, marginTop: 4 }}>
            {page === "peminjaman" && "Proses peminjaman koleksi sesuai SOP perpustakaan"}
            {page === "koleksi"    && "Katalog seluruh koleksi bahan pustaka"}
            {page === "riwayat"   && "Riwayat transaksi peminjaman buku"}
            {page === "anggota"   && "Daftar anggota terdaftar perpustakaan"}
          </div>
        </div>

        {page === "peminjaman" && <PagePeminjaman koleksi={koleksi} setKoleksi={setKoleksi} anggota={anggota} peminjaman={peminjaman} setPeminjaman={setPeminjaman} toast={toast} />}
        {page === "koleksi"    && <PageKoleksi koleksi={koleksi} />}
        {page === "riwayat"   && <PageRiwayat peminjaman={peminjaman} />}
        {page === "anggota"   && <PageAnggota anggota={anggota} peminjaman={peminjaman} />}
      </main>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid var(--border)", padding: "20px 28px", textAlign: "center" }}>
        <span style={{ fontSize: 12, color: "var(--text3)" }}>
          © 2024 Library Management System · <span style={{ color: "var(--gold)" }}>Sistem Perpustakaan</span>
        </span>
      </footer>

      {toastState && <Toast msg={toastState.msg} type={toastState.type} />}
    </>
  );
}

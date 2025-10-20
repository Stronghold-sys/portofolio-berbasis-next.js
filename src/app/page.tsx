'use client';

import React, { useEffect, useMemo, useState } from 'react';

const PROFILE_PHOTO =
  'https://i.imghippo.com/files/Sfe3596rZ.jpg'; 


type Feedback = {
  id: string;
  name: string;
  rating: number; // 1..5
  message: string;
  createdAt: number; // epoch ms
};

export default function Page() {

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);


  const [feedbacks, setFeedbacks] = useState<Feedback[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = localStorage.getItem('feedbacks');
      return raw ? (JSON.parse(raw) as Feedback[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);


  const [fbName, setFbName] = useState('');
  const [fbMessage, setFbMessage] = useState('');
  const [fbRating, setFbRating] = useState(5);
  const [toast, setToast] = useState<string | null>(null);

  const submitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = fbMessage.trim();
    if (!trimmed) {
      showToast('Pesan feedback tidak boleh kosong.');
      return;
    }
    const item: Feedback = {
      id: crypto.randomUUID(),
      name: fbName.trim() || 'Anonim',
      message: trimmed,
      rating: fbRating,
      createdAt: Date.now(),
    };
    setFeedbacks((prev) => [item, ...prev].slice(0, 20));
    setFbName('');
    setFbMessage('');
    setFbRating(5);
    showToast('Terima kasih! Feedback kamu tersimpan.');
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };


  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  const email = 'you@example.com';
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email disalin ke clipboard.');
    } catch {
      showToast('Gagal menyalin email.');
    }
  };

  const avgRating = useMemo(() => {
    if (feedbacks.length === 0) return 0;
    const sum = feedbacks.reduce((a, b) => a + b.rating, 0);
    return +(sum / feedbacks.length).toFixed(1);
  }, [feedbacks]);

  return (
    <main>

      <header className="nav">
        <div className="container nav-inner">
          <a href="#home" className="brand">RAHMAT AKBAR</a>
          <nav className="nav-links">
            <a href="#about">Tentang</a>
            <a href="#skills">Keahlian</a>
            <a href="#projects">Proyek</a>
            <a href="#contact">Kontak</a>
            <button aria-label="Toggle Dark Mode" className="btn ghost" onClick={toggleTheme}>
              {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
            </button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="section hero">
        <div className="container hero-grid">
          <div>
            <div className="badge">👋 Hallo! Saya</div>
            <h1 className="title">Rahmat Akbar — Frontend & UI Engineer</h1>
            <p className="muted">
              Saya membangun antarmuka web yang cepat, aksesibel, dan estetis.
              Fokus pada Next.js, TypeScript, dan desain modern.
            </p>
            <div className="row gap">
              <a className="btn primary" href="#projects">Lihat Proyek</a>
              <a className="btn outline" href="/cv.pdf" download>Unduh CV</a>
            </div>
            <div className="kpi">
              <div className="card kpi-item">
                <div className="kpi-num">{avgRating || '—'}</div>
                <div className="kpi-label">Rating rata-rata</div>
              </div>
              <div className="card kpi-item">
                <div className="kpi-num">{feedbacks.length}</div>
                <div className="kpi-label">Feedback masuk</div>
              </div>
            </div>
          </div>

          {/* Foto Profil dinamis  */}
          <div className="card hero-card">
            <img
              src={PROFILE_PHOTO}
              alt="Foto Profil Rahmat Akbar"
              className="profile-photo"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).src =
                  'https://avatars.githubusercontent.com/u/9919?s=200&v=4';
              }}
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <div className="container grid-2">
          <div>
            <h2>Tentang Saya</h2>
            <p className="muted">
              Berpengalaman membangun aplikasi web interaktif, optimasi performa Core Web Vitals,
              dan kolaborasi dengan tim lintas fungsi. Senang mengubah ide menjadi produk nyata.
            </p>
            <ul className="list">
              <li>⚡ Next.js, React, TypeScript</li>
              <li>🎨 Desain sistem & aksesibilitas (a11y)</li>
              <li>🚀 CI/CD & praktik DevEx</li>
            </ul>
          </div>
          <div className="card blur">
            <h3 className="card-title">Ringkas Profil</h3>
            <div className="stack">
              <div><span className="tag">Lokasi :</span> Jl. Kanoman No.1A, Kanoman, Banyuraden, Kec. Gamping, Kabupaten Sleman, Daerah Istimewa Yogyakarta 55293, ID</div>
              <div><span className="tag">Email  :</span> rahmatakbar2088@gmail.com <button className="btn xsm ghost" onClick={copyEmail}>Salin</button></div>
              <div><span className="tag">Status :</span> Tersedia freelance/part-time</div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <div className="container">
          <h2>Keahlian Utama</h2>
          <div className="grid-3">
            {[
              { title: 'Frontend', items: ['React', 'Next.js', 'TS', 'Zustand'] },
              { title: 'UI/UX', items: ['Design System', 'Figma', 'A11y', 'Motion'] },
              { title: 'Tools', items: ['Vite', 'Vitest', 'ESLint', 'CI/CD'] },
            ].map((c) => (
              <div className="card" key={c.title}>
                <h3 className="card-title">{c.title}</h3>
                <div className="chips">
                  {c.items.map((i) => <span className="chip" key={i}>{i}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <div className="container">
          <h2>Proyek Terpilih</h2>
          <div className="grid-3">
            {[
              {
                title: 'Dashboard Analytics',
                desc: 'Laporan interaktif dengan chart dinamis dan filter kustom.',
                link: '#',
                img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'E-Commerce UI',
                desc: 'Komponen headless untuk katalog, cart, dan checkout.',
                link: '#',
                img: 'https://i.imghippo.com/files/cu6957Pes.png',
              },
              {
                title: 'Design System',
                desc: 'Token, komponen, dan dokumentasi yang konsisten.',
                link: '#',
                img: 'https://images.unsplash.com/photo-1526378722484-bd91ca387e72?q=80&w=1200&auto=format&fit=crop',
              },
            ].map((p) => (
              <a key={p.title} className="card project" href={p.link}>
                <img src={p.img} alt={p.title} />
                <div className="project-body">
                  <h3 className="card-title">{p.title}</h3>
                  <p className="muted">{p.desc}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Feedback */}
      <section id="feedback" className="section">
        <div className="container grid-2">
          <div>
            <h2>Kirim Feedback</h2>
            <p className="muted">Beri penilaian dan masukan agar portofolio ini makin baik 🙌</p>
            <form className="card form" onSubmit={submitFeedback}>
              <label>
                Nama (opsional)
                <input
                  className="input"
                  value={fbName}
                  onChange={(e) => setFbName(e.target.value)}
                  placeholder="Nama kamu"
                />
              </label>

              <label>
                Rating
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={n <= fbRating ? 'star active' : 'star'}
                      onClick={() => setFbRating(n)}
                      aria-label={`Pilih rating ${n}`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </label>

              <label>
                Pesan
                <textarea
                  className="input"
                  rows={4}
                  value={fbMessage}
                  onChange={(e) => setFbMessage(e.target.value)}
                  placeholder="Tulis saran, kritik, atau apresiasi kamu di sini..."
                  required
                />
              </label>

              <div className="row gap">
                <button className="btn primary" type="submit">Kirim</button>
                <button
                  className="btn ghost"
                  type="button"
                  onClick={() => {
                    setFbName('');
                    setFbMessage('');
                    setFbRating(5);
                  }}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          <div>
            <h2>Ulasan Terbaru</h2>
            <div className="stack">
              {feedbacks.length === 0 && <p className="muted">Belum ada ulasan. Jadilah yang pertama!</p>}
              {feedbacks.map((f) => (
                <article key={f.id} className="card review">
                  <div className="row between">
                    <strong>{f.name}</strong>
                    <span className="stars readonly" aria-label={`Rating ${f.rating}`}>
                      {'★'.repeat(f.rating)}{'☆'.repeat(5 - f.rating)}
                    </span>
                  </div>
                  <p>{f.message}</p>
                  <time className="muted">{new Date(f.createdAt).toLocaleString()}</time>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <div className="container">
          <div className="card contact">
            <h2 className="card-title">Mari Kolaborasi</h2>
            <p className="muted">Tertarik bekerja sama? Kirim email atau DM saya.</p>
            <div className="row gap">
              <a className="btn outline" href={`mailto:${email}`}>Email</a>
              <a className="btn outline" href="https://wa.me/6285383876822" target="_blank">WhatsApp</a>
              <a className="btn outline" href="https://github.com/Stronghold-sys" target="_blank">GitHub</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container row between">
          <span className="muted">© {new Date().getFullYear()} Rahmat Akbar. Dibuat dengan Next.js.</span>
          <a href="#home" className="btn xsm ghost">↑ Kembali ke atas</a>
        </div>
      </footer>

      {/* Toast */}
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
